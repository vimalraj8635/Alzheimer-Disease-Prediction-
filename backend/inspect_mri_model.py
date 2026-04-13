import tensorflow as tf
import os

model_path = os.path.join('..', 'models', 'al_model.h5')
if not os.path.exists(model_path):
    print(f"Error: Model not found at {model_path}")
    exit(1)

try:
    model = tf.keras.models.load_model(model_path)
    print("\n--- Model Summary ---")
    model.summary()
    
    print("\n--- Input Info ---")
    print(f"Input shape: {model.input_shape}")
    
    print("\n--- Output Info ---")
    print(f"Output shape: {model.output_shape}")
    
    # Try to find class names if they were saved in the model (rare for H5 but possible)
    if hasattr(model, 'class_names'):
        print(f"Class names found: {model.class_names}")
    
except Exception as e:
    print(f"Error inspecting model: {str(e)}")
