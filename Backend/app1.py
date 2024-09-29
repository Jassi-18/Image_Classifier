import os
import numpy as np
from flask import Flask, request, render_template, redirect, url_for
from tensorflow.keras.models import load_model
from werkzeug.utils import secure_filename
import cv2
import tensorflow as tf
from flask_cors import CORS


# Load the trained model
model = load_model('foodClassifier.keras')

# Initialize the Flask app and allow CORS
app = Flask(__name__)
CORS(app)

# Path to upload folder
UPLOAD_FOLDER = 'static/uploads'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Ensure the upload folder exists
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# Function to preprocess and predict the image
def predict_image(file_path):
    # Read the image
    img = cv2.imread(file_path)
    
    # Resize the image to (256, 256)
    img = tf.image.resize(img, (256, 256))
    
    # Normalize and expand dimensions
    img_array = np.expand_dims(img / 255.0, axis=0)  # Ensure shape is (1, 256, 256, 3)
    
    # Predict
    prediction = model.predict(img_array)[0][0]
    
    # Return 'Healthy' or 'Unhealthy' based on the prediction
    if prediction < 0.5:
        return 'Healthy Food'
    else:
        return 'Unhealthy Food'

# Route for the home page
@app.route('/')
def home():
    return render_template('index.html')

# Route to handle image upload and classification
@app.route('/predict', methods=['POST'])
def predict():
   if 'file' not in request.files:
        return redirect(url_for('home'))

   file = request.files['file']

   if file.filename == '':
       return redirect(url_for('home'))

   if file:
        # Secure and save the uploaded file
        filename = secure_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)

        # Get the classification result
        classification = predict_image(file_path)
        print(classification);

        # Pass the image path and classification to the template for rendering
        return classification

if __name__ == '__main__':
    app.run(debug=True)
