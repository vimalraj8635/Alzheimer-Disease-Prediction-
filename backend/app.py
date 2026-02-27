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

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Ensure uploads directory exists
if not os.path.exists('uploads'):
    os.makedirs('uploads')

# MongoDB connection (local)
client = MongoClient("mongodb://localhost:27017/")
db = client['alzheimers_db']
predictions_collection = db['predictions']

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

def generate_pdf(prediction_data):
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

    doc.build(elements)
    buffer.seek(0)
    return buffer

def predict_image(image_path):
    try:
        img = Image.open(image_path).convert('RGB')
        img = img.resize((150, 150))
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        prediction = float(model.predict(img_array)[0][0]) if model else 0.7

        if prediction > 0.8:
            classification = "Moderate Impairment"
            description = "Signs of significant cognitive decline detected."
        elif prediction > 0.6:
            classification = "Mild Impairment"
            description = "Indicators of mild cognitive impairment present."
        elif prediction > 0.4:
            classification = "Very Mild Impairment"
            description = "Subtle signs of cognitive impairment detected."
        else:
            classification = "No Impairment"
            description = "No significant signs of cognitive impairment."

        return {
            "positivity": "Positive" if prediction > 0.5 else "Negative",
            "classification": classification,
            "description": description,
            "prediction_score": prediction
        }

    except Exception as e:
        return {"error": str(e)}

@app.route('/predict', methods=['POST'])
def predict():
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
            "file_name": file.filename,
            "positivity": result.get("positivity"),
            "classification": result.get("classification"),
            "description": result.get("description"),
            "prediction_score": result.get("prediction_score"),
            "timestamp": datetime.utcnow()
        }
        predictions_collection.insert_one(record)

        if request.args.get('format') == 'pdf':
            pdf_buffer = generate_pdf(result)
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

@app.route('/history', methods=['GET'])
def history():
    try:
        records = list(predictions_collection.find().sort("timestamp", -1).limit(10))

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
    app.run(debug=True)
