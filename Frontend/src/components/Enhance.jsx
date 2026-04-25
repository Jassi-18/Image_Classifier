import React, { useState } from 'react';
import EnhanceImage from './EnhanceImage';
import ImageCompare from './ImageCompare';
import './Enhance.css';

function Enhance({ goBack }) {
  const [images, setImages] = useState({ original: null, enhanced: null });

  const handleImages = (original, enhanced) => {
    setImages({ original, enhanced });
  };

  return (
    <div className='container'>

      <section className="model-info">
        <h2 className="model-info-title">About the Image Enhancer
        </h2>
        <p className="model-info-text">
          Our advanced image enhancement tool takes your
          pictures to the next level! With a single upload,
          our model improves the quality of your images by
          sharpening details, boosting colors, and reducing
          noise, making them look crisp and vibrant.
          Whether you're enhancing photos for personal
          use or professional purposes, our tool makes
          the process effortless. Just upload your image,
          and let our technology handle the rest, giving
          you stunning visuals in no time. Perfect for
          anyone looking to enhance their memories or create
          high-quality content with ease!


        </p>
      </section>

      <div className="upload-card">
        <h1 className="title">Upload and Enhance any Image</h1>

        <EnhanceImage onUpload={handleImages} />

        {images.original && images.enhanced ? (
          <ImageCompare original={images.original} enhanced={images.enhanced} />
        ) : (
          images.original && (
            <div className="image-display">
              <h3 className="image-title">Original Image</h3>
              <img src={images.original} alt="Original" className="uploaded-image" />
            </div>
          )
        )}
      </div>

      <div className="button-container">
        <button onClick={goBack} className="back-button">
          Back Home
        </button>
      </div>
    </div>
  );
}

export default Enhance;
