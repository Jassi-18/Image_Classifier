import os
import base64
import numpy as np
from flask import Flask, request, jsonify, render_template, redirect, url_for, send_file
from tensorflow.keras.models import load_model
from werkzeug.utils import secure_filename
import cv2
import torch
import tensorflow as tf
import RRDBNet_arch as arch
from flask_cors import CORS

# Initialize the Flask app
app = Flask(__name__)
CORS(app)

# Define folder paths
UPLOAD_FOLDER = 'uploads'
COLORIZE_FOLDER = 'colorize/images'
ENHANCE_FOLDER = 'LR'
RESULT_FOLDER = 'results'

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['COLORIZE_FOLDER'] = COLORIZE_FOLDER
app.config['ENHANCE_FOLDER'] = ENHANCE_FOLDER
app.config['RESULT_FOLDER'] = RESULT_FOLDER

# Ensure folders exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(COLORIZE_FOLDER, exist_ok=True)
os.makedirs(ENHANCE_FOLDER, exist_ok=True)
os.makedirs(RESULT_FOLDER, exist_ok=True)

# Load the food classification model
food_model = load_model('foodClassifier.keras')

# Load the image colorization model
colorize_model_dir = "colorize"
PROTOTXT = os.path.join(colorize_model_dir, "model", "colorization_deploy_v2.prototxt")
POINTS = os.path.join(colorize_model_dir, "model", "pts_in_hull.npy")
MODEL = os.path.join(colorize_model_dir, "model", "colorization_release_v2.caffemodel")
color_net = cv2.dnn.readNetFromCaffe(PROTOTXT, MODEL)
pts = np.load(POINTS)
class8 = color_net.getLayerId("class8_ab")
conv8 = color_net.getLayerId("conv8_313_rh")
pts = pts.transpose().reshape(2, 313, 1, 1)
color_net.getLayer(class8).blobs = [pts.astype("float32")]
color_net.getLayer(conv8).blobs = [np.full([1, 313], 2.606, dtype="float32")]

# Load the image enhancement model
device = torch.device('cpu')
enhance_model = arch.RRDBNet(3, 3, 64, 23, gc=32)
MODEL_PATH = 'models/RRDB_ESRGAN_x4.pth'
enhance_model.load_state_dict(torch.load(MODEL_PATH), strict=True)
enhance_model.eval()
enhance_model = enhance_model.to(device)


# Function to classify food images
def predict_image(file_path):
    img = cv2.imread(file_path)
    img = tf.image.resize(img, (256, 256))
    img_array = np.expand_dims(img / 255.0, axis=0)  # Ensure shape is (1, 256, 256, 3)
    prediction = food_model.predict(img_array)[0][0]
    return 'Healthy Food' if prediction < 0.5 else 'Unhealthy Food'


# Function to run the colorizer
def run_colorizer(image_path):
    image = cv2.imread(image_path)
    scaled = image.astype("float32") / 255.0
    lab = cv2.cvtColor(scaled, cv2.COLOR_BGR2LAB)
    resized = cv2.resize(lab, (224, 224))
    L = cv2.split(resized)[0]
    L -= 50

    color_net.setInput(cv2.dnn.blobFromImage(L))
    ab = color_net.forward()[0, :, :, :].transpose((1, 2, 0))
    ab = cv2.resize(ab, (image.shape[1], image.shape[0]))
    L = cv2.split(lab)[0]
    colorized = np.concatenate((L[:, :, np.newaxis], ab), axis=2)
    colorized = cv2.cvtColor(colorized, cv2.COLOR_LAB2BGR)
    colorized = np.clip(colorized, 0, 1)
    colorized = (255 * colorized).astype("uint8")
    return colorized


# Function to enhance image quality
def enhance_image(image_path):
    img = cv2.imread(image_path, cv2.IMREAD_COLOR)
    img = img * 1.0 / 255
    img = torch.from_numpy(np.transpose(img[:, :, [2, 1, 0]], (2, 0, 1))).float()
    img_LR = img.unsqueeze(0)
    img_LR = img_LR.to(device)

    with torch.no_grad():
        output = enhance_model(img_LR).data.squeeze().float().cpu().clamp_(0, 1).numpy()

    output = np.transpose(output[[2, 1, 0], :, :], (1, 2, 0))
    output = (output * 255.0).round()

    base = os.path.splitext(os.path.basename(image_path))[0]
    result_path = os.path.join(app.config['RESULT_FOLDER'], f'{base}_enhanced.png')
    cv2.imwrite(result_path, output)

    return result_path


# Routes
@app.route('/')
def home():
    return render_template('index.html')  # Main page with options


# Route for food classification
@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return redirect(url_for('home'))

    file = request.files['file']

    if file.filename == '':
        return redirect(url_for('home'))

    if file:
        filename = secure_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)

        classification = predict_image(file_path)
        return classification


# Route for image colorization
@app.route('/colorize', methods=['POST'])
def colorize_image():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    filename = secure_filename(file.filename)
    file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(file_path)

    colorized_image = run_colorizer(file_path)

    _, buffer = cv2.imencode('.jpg', colorized_image)
    colorized_image_b64 = base64.b64encode(buffer).decode('utf-8')

    return jsonify({'colorizedImage': colorized_image_b64})


# Route for image enhancement
@app.route('/enhance', methods=['POST'])
def upload_image():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"})

    file = request.files['file']

    if file.filename == '':
        return jsonify({"error": "No selected file"})

    if file:
        filepath = os.path.join(app.config['ENHANCE_FOLDER'], file.filename)
        file.save(filepath)

        enhanced_image_path = enhance_image(filepath)

        return send_file(enhanced_image_path, mimetype='image/png')


if __name__ == '__main__':
    app.run(debug=True)
