import { useState } from 'react';
import axios from 'axios';
import PropTypes from 'prop-types';
import './FileUpload.css';

const FileUpload = ({ goBack }) => {
  const [file, setFile] = useState(null);
  const [imageSrc, setImageSrc] = useState('');
  const [classification, setClassification] = useState('');
  const [resultKey, setResultKey] = useState(0); // New state to trigger re-render


  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    const reader = new FileReader();
    reader.onloadend = () => setImageSrc(reader.result);
    reader.readAsDataURL(e.target.files[0]);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://localhost:5000/predict', formData);
      console.log(res.data);
      setClassification(res.data);
      setResultKey((prevKey) => prevKey+1)
    } catch (err) {
      console.error('Error uploading file:', err);
    }
  };

  return (
    <div className="full-height-wrapper">
      <div className="container">
        <section className="model-info">
          <h2 className="model-info-title">About the Classifier</h2>
          <p className="model-info-text">
            With our easy-to-use binary classification model, 
            you can simply upload a picture of your food, and we’ll
            tell you if it’s healthy or unhealthy! Using smart 
            technology, our model analyzes your food image and 
            gives you quick feedback, making it easier for you to 
            make better eating choices. Whether you’re trying to eat 
            healthier or just curious about what’s on your plate, 
            our tool is here to help you understand your food better. 
            Let’s make healthy eating a breeze!        
          </p>
        </section>

        <div className="upload-card">
          <h1 className="title">Upload and Classify Food Image</h1>

          <label className="file-input">
            <input
              type="file"
              onChange={handleFileChange}
              className="file-upload"
            />
          </label>

          {imageSrc && (
            <img src={imageSrc} alt="Uploaded" className="uploaded-image"/>
          )}
        

          <button onClick={handleUpload} className="classify-button">
            Classify
          </button>

          {classification && (
            <div key={resultKey} className="classification-result">
              <strong>Classification: </strong>{classification}
            </div>
          )}
        </div>

        <button onClick={goBack} className="back-button">
          Back Home
        </button>
      </div>
    </div>
  );
};

FileUpload.propTypes = {
  goBack: PropTypes.func.isRequired,
};

export default FileUpload;
