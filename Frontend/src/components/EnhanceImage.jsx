import React, { useState } from 'react';
import axios from 'axios';
import PropTypes from 'prop-types'; // Import PropTypes
import './EnhanceImage.css';

const EnhanceImage = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFile(event.target.files[0]);
    console.log("File selected for upload");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('file', file);

    setLoading(true); // Show loading indicator

    try {
      const response = await axios.post('http://localhost:5000/enhance', formData, {
        responseType: 'blob',
      });

      // Create URL for the original and enhanced images
      const originalURL = URL.createObjectURL(file);
      const enhancedURL = URL.createObjectURL(response.data);
      onUpload(originalURL, enhancedURL);
      console.log("Image upload and enhancement complete");
    } catch (error) {
      console.error("Error uploading file", error);
    } finally {
      setLoading(false); // Hide loading indicator
    }
  };

  return (
    <div className="p-6 rounded-lg shadow-md text-center">
      <form onSubmit={handleSubmit}>
        <div className="file-input">
          <label>
            <input
              type="file"
              onChange={handleChange}
              className="file-upload"
              accept="image/*"
            />
          </label>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            type="submit"
            className={`bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-md shadow-lg transition duration-300 ${!file ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={!file || loading}
          >
            {loading ? 'Enhancing...' : 'Upload & Enhance'}
          </button>
        </div>
      </form>
    </div>
  );
};

EnhanceImage.PropTypes = {
  onUpload: PropTypes.func.isRequired,
};

export default EnhanceImage;
