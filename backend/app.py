from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from pymongo import MongoClient
import tensorflow as tf
from PIL import Image
import numpy as np
import os
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from io import BytesIO
from datetime import datetime
from werkzeug.utils import secure_filename
import logging
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
import jwt
from functools import wraps
from datetime import datetime, timedelta
import google.generativeai as genai
from dotenv import load_dotenv
import traceback
import fitz # PyMuPDF for PDF parsing

load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Ensure uploads directory exists
if not os.path.exists('uploads'):
    os.makedirs('uploads')

import os
# MongoDB connection (local or Dockerized)
mongo_uri = os.environ.get('MONGO_URI', 'mongodb://127.0.0.1:27017/')
try:
    client = MongoClient(mongo_uri, serverSelectionTimeoutMS=2000)
    # Check connection
    client.server_info()
    db = client['alzheimers_db']
    predictions_collection = db['predictions']
    users_collection = db['users']
    logger.info("Connected to MongoDB successfully")
except Exception as e:
    logger.error(f"Failed to connect to MongoDB: {str(e)}")
    db = None
    predictions_collection = None
    users_collection = None

GOOGLE_CLIENT_ID = "856823092934-74thm2sajkipkia0ei8jfmt1ppgjoeg5.apps.googleusercontent.com"
JWT_SECRET = "super-secret-key-change-in-production"
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY', 'AIzaSyBNCq1WyO_H5ULQtdbN1yscba_XfJX_ZpQ')

# Configure Gemini
genai.configure(api_key=GEMINI_API_KEY)

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            if auth_header.startswith('Bearer '):
                token = auth_header.split(" ")[1]
        
        if not token:
            return jsonify({'error': 'Token is missing!'}), 401
            
        try:
            current_user = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        except Exception as e:
            return jsonify({'error': 'Token is invalid!', 'details': str(e)}), 401
            
        return f(current_user, *args, **kwargs)
    return decorated

@app.route('/api/auth/google', methods=['POST'])
def google_auth():
    data = request.json
    token = data.get('token')
    if not token:
        return jsonify({'error': 'No token provided'}), 400
    try:
        # Verify the Google token
        idinfo = id_token.verify_oauth2_token(token, google_requests.Request(), GOOGLE_CLIENT_ID)
        
        email = idinfo['email']
        name = idinfo.get('name', '')
        picture = idinfo.get('picture', '')
        
        user = users_collection.find_one({'email': email})
        if not user:
            user_id = str(users_collection.insert_one({
                'email': email,
                'name': name,
                'picture': picture,
                'created_at': datetime.utcnow()
            }).inserted_id)
        else:
            user_id = str(user['_id'])
            
        session_token = jwt.encode({
            'user_id': user_id,
            'email': email,
            'exp': datetime.utcnow() + timedelta(days=7)
        }, JWT_SECRET, algorithm="HS256")
        
        return jsonify({
            'token': session_token,
            'user': {
                'id': user_id,
                'name': name,
                'email': email,
                'picture': picture
            }
        })
    except ValueError as e:
        return jsonify({'error': 'Invalid token', 'details': str(e)}), 401
    except Exception as e:
        logger.error(f"Auth error: {str(e)}")
        return jsonify({'error': 'Authentication failed', 'details': str(e)}), 500


# Load the model
try:
    model_path = os.path.join(os.getcwd(), 'models', 'al_model.h5')
    if not os.path.exists(model_path):
        # Try checking relative to the script
        model_path = os.path.join(os.path.dirname(__file__), '..', 'models', 'al_model.h5')
    
    if os.path.exists(model_path):
        model = tf.keras.models.load_model(model_path)
        logger.info(f"Successfully loaded model from {model_path}")
    else:
        logger.warning(f"Model file not found at {model_path}")
        model = None
except Exception as e:
    logger.error(f"Error loading model: {str(e)}")
    model = None

def generate_pdf(prediction_data, image_path=None):
    from reportlab.platypus import Image as RLImage
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter)
    styles = getSampleStyleSheet()
    elements = []

    # Title
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        spaceAfter=30,
        alignment=1
    )
    elements.append(Paragraph("Alzheimer's Disease Assessment Report", title_style))
    elements.append(Paragraph(f"Generated on: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}", styles['Normal']))
    elements.append(Spacer(1, 20))

    # Results Table
    data = [
        ['Assessment Results', ''],
        ['Diagnosis:', prediction_data['positivity']],
        ['Classification:', prediction_data['classification']],
        ['Prediction Score:', f"{prediction_data['prediction_score']:.2%}"],
        ['Description:', prediction_data['description']]
    ]

    table = Table(data, colWidths=[200, 300])
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 14),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
        ('TEXTCOLOR', (0, 1), (-1, -1), colors.black),
        ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 1), (-1, -1), 12),
        ('GRID', (0, 0), (-1, -1), 1, colors.black),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('PADDING', (0, 0), (-1, -1), 6),
    ]))
    elements.append(table)
    elements.append(Spacer(1, 20))

    if image_path and os.path.exists(image_path):
        try:
            img = RLImage(image_path, width=300, height=300)
            elements.append(img)
        except Exception as e:
            logger.error(f"Error adding image to PDF: {str(e)}")

    doc.build(elements)
    buffer.seek(0)
    return buffer

def predict_image(image_path):
    try:
        img = Image.open(image_path).convert('RGB')
        img = img.resize((150, 150), Image.Resampling.BICUBIC)
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        # Classes in alphabetical order from ImageDataGenerator flow_from_directory
        classes = ['Mild Impairment', 'Moderate Impairment', 'No Impairment', 'Very Mild Impairment']
        
        if model:
            preds = model.predict(img_array)[0]
            logger.info(f"Raw prediction values: {preds.tolist()}")
            predicted_class_idx = np.argmax(preds)
            classification = classes[predicted_class_idx]
            # OLD: Prediction score is the probability of being positive (not 'No Impairment')
            # NEW: Prediction score is the confidence of the SPECIFIC predicted class
            prediction_score = float(preds[predicted_class_idx])
            logger.info(f"Final classification: {classification}, Confidence: {prediction_score}")
        else:
            classification = "Moderate Impairment"
            prediction_score = 0.7

        if classification == "Moderate Impairment":
            description = "Signs of significant cognitive decline detected."
        elif classification == "Mild Impairment":
            description = "Indicators of mild cognitive impairment present."
        elif classification == "Very Mild Impairment":
            description = "Subtle signs of cognitive impairment detected."
        else:
            description = "No significant signs of cognitive impairment."

        return {
            "positivity": "Positive" if classification != "No Impairment" else "Negative",
            "classification": classification,
            "description": description,
            "prediction_score": prediction_score
        }

    except Exception as e:
        return {"error": str(e)}

@app.route('/predict', methods=['POST'])
@token_required
def predict(current_user):
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    # Use secure_filename to clean up the filename
    filename = secure_filename(file.filename)
    file_path = os.path.join(app.root_path, 'uploads', filename)
    
    # Ensure uploads directory exists relative to app.root_path
    os.makedirs(os.path.dirname(file_path), exist_ok=True)

    try:
        file.save(file_path)
        
        # Check if file is empty
        file_size = os.path.getsize(file_path)
        logger.info(f"Received file: {filename}, size: {file_size} bytes")
        
        if file_size == 0:
            return jsonify({'error': 'Uploaded file is empty'}), 400

        result = predict_image(file_path)
        
        if 'error' in result:
             return jsonify(result), 400

        # Save to MongoDB only if prediction was successful
        record = {
            "user_id": current_user['user_id'],
            "file_name": file.filename,
            "positivity": result.get("positivity"),
            "classification": result.get("classification"),
            "description": result.get("description"),
            "prediction_score": result.get("prediction_score"),
            "timestamp": datetime.utcnow()
        }
        logger.info(f"DEBUG: Attempting to save record for user {current_user['user_id']}")
        try:
            ins_result = predictions_collection.insert_one(record)
            logger.info(f"DEBUG: Successfully saved record with ID: {ins_result.inserted_id}")
        except Exception as e:
            logger.error(f"DEBUG: Failed to save to MongoDB: {str(e)}")
            raise e

        if request.args.get('format') == 'pdf':
            pdf_buffer = generate_pdf(result, file_path)
            return send_file(
                pdf_buffer,
                mimetype='application/pdf',
                as_attachment=True,
                download_name='alzheimers_report.pdf'
            )

        return jsonify(result)

    except Exception as e:
        logger.error(f"Prediction route error: {str(e)}")
        return jsonify({'error': str(e)}), 500

    finally:
        if os.path.exists(file_path):
            try:
                os.remove(file_path)
            except Exception as e:
                logger.error(f"Error removing temporary file: {str(e)}")

@app.route('/api/analyze-report', methods=['POST', 'OPTIONS'])
def analyze_report():
    if request.method == 'OPTIONS':
        return '', 200
        
    if 'file' not in request.files and 'message' not in request.form:
        return jsonify({'error': 'Missing file or message'}), 400

    user_message = request.form.get('message', 'Please analyze this report.')
    file = request.files.get('file')
    
    contents = [
        "You are a medical assistant specializing in Alzheimer's disease. "
        "Analyze the attached report/message and provide a SHORT, CLEAR, and CONCISE summary. "
        "Use bullet points. Avoid long paragraphs. Use simple language. "
        "Keep the total response under 100 words.",
        user_message
    ]
    if file:
        try:
            if file.content_type.startswith('image/'):
                img = Image.open(file.stream).convert('RGB')
                contents.append(img)
            elif file.content_type == 'application/pdf':
                pdf_data = file.read()
                pdf_doc = fitz.open(stream=pdf_data, filetype="pdf")
                pdf_text = ""
                for page in pdf_doc:
                    pdf_text += page.get_text()
                contents.append(f"\n[Extracted Text from PDF: {file.filename}]\n{pdf_text}")
            else:
                contents.append(f"[Attached File: {file.filename} (Type: {file.content_type})]")
        except Exception as e:
            logger.error(f"File processing error: {str(e)}")
            return jsonify({'error': f"Could not process file: {str(e)}"}), 400

    # Try multiple models in order of preference to bypass quota limits
    models_to_try = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-flash-latest", "gemini-pro"]
    
    response_text = None
    last_error = ""
    
    try:
        for mName in models_to_try:
            try:
                model = genai.GenerativeModel(mName)
                response = model.generate_content(contents)
                response_text = response.text
                logger.info(f"Successfully used model: {mName}")
                break
            except Exception as e:
                last_error = str(e)
                logger.warning(f"Model {mName} failed: {last_error[:100]}")
                if "404" in last_error or "429" in last_error:
                    continue 
                else:
                    break 
        
        if response_text:
            return jsonify({'text': response_text})
        
        if "429" in last_error:
            return jsonify({'text': "I'm currently receiving too many requests. Please wait a minute while my 'brain' resets, and I'll be ready to help you again! In the meantime, feel free to check your MRI scan above."})
            
        return jsonify({'error': f"AI Error: {last_error}"}), 500

    except Exception as e:
        logger.error(f"Gemini route crash: {str(e)}")
        logger.error(traceback.format_exc())
        return jsonify({'error': "An internal error occurred during analysis."}), 500

@app.route('/history', methods=['GET'])
@token_required
def history(current_user):
    try:
        records = list(predictions_collection.find({"user_id": current_user['user_id']}).sort("timestamp", -1).limit(10))

        history_data = []
        for record in records:
            history_data.append({
                "file_name": record.get("file_name"),
                "positivity": record.get("positivity"),
                "classification": record.get("classification"),
                "description": record.get("description"),
                "prediction_score": record.get("prediction_score"),
                "timestamp": record.get("timestamp").strftime('%Y-%m-%d %H:%M:%S')
            })

        return jsonify(history_data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Use 127.0.0.1 explicitly to avoid issues on Windows
    app.run(host='127.0.0.1', port=5000, debug=True, use_reloader=False)
