import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout
from tensorflow.keras.preprocessing.image import ImageDataGenerator
import os

# Paths to data
train_dir = 'backend/data/train'  # Path to training data
test_dir = 'backend/data/test'    # Path to testing data

# Preprocess images
datagen = ImageDataGenerator(rescale=1.0 / 255)  # Normalize pixel values

train_generator = datagen.flow_from_directory(
    train_dir,
    target_size=(150, 150),
    batch_size=32,  # Adjust batch size as needed
    class_mode='categorical'  # Multiclass classification
)

test_generator = datagen.flow_from_directory(
    test_dir,
    target_size=(150, 150),
    batch_size=32,  # Adjust batch size as needed
    class_mode='categorical'  # Multiclass classification
)

# Build the CNN model
model = Sequential([
    Conv2D(32, (3, 3), activation='relu', input_shape=(150, 150, 3)),
    MaxPooling2D(2, 2),
    Conv2D(64, (3, 3), activation='relu'),
    MaxPooling2D(2, 2),
    Conv2D(128, (3, 3), activation='relu'),
    MaxPooling2D(2, 2),
    Flatten(),
    Dense(256, activation='relu'),
    Dropout(0.5),
    Dense(train_generator.num_classes, activation='softmax')  # Output neurons match the number of classes
])

model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',  # For multiclass classification
    metrics=['accuracy']
)

# Train the model
history = model.fit(
    train_generator,
    validation_data=test_generator,
    epochs=10  # Adjust the number of epochs as needed
)

# Save the model
os.makedirs('models', exist_ok=True)
model.save('models/alzheimers_multiclass_model.h5')
print("Model saved at models/alzheimers_multiclass_model.h5")
