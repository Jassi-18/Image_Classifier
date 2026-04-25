// import React, { useState } from 'react';

// const ColorizeUpload = ({ goBack }) => {
//   const [file, setFile] = useState(null);
//   const [previewImage, setPreviewImage] = useState('');
//   const [colorizedImage, setColorizedImage] = useState(null);

//   const handleFileChange = (e) => {
//     const uploadedFile = e.target.files[0];
//     setFile(uploadedFile);

//     // Display the uploaded image
//     const reader = new FileReader();
//     reader.onloadend = () => setPreviewImage(reader.result);
//     reader.readAsDataURL(uploadedFile);
//   };

//   const handleUpload = async () => {
//     const formData = new FormData();
//     formData.append('file', file);

//     try {
//       const res = await fetch('http://localhost:5000/colorize', {
//         method: 'POST',
//         body: formData,
//       });
//       const data = await res.json();
//       setColorizedImage(data.colorizedImage);  // Server response
//     } catch (err) {
//       console.error('Error uploading image:', err);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center">
//       <input type="file" onChange={handleFileChange} />
//       {previewImage && (
//         <div className="mt-4">
//           <h3>Original Image:</h3>
//           <img src={previewImage} alt="Original" className="max-w-sm" />
//         </div>
//       )}
//       <button onClick={handleUpload} >
//         Upload and Colorize
//       </button>

//       {colorizedImage && (
//         <div className="mt-4">
//           <h3>Colorized Image:</h3>
//           <img src={`data:image/jpeg;base64,${colorizedImage}`} alt="Colorized" className="max-w-sm" />
//         </div>
//       )}
//       <button onClick={goBack}>Back Home</button>
//     </div>


//   );
// };

// export default ColorizeUpload;

import React, { useState } from 'react';
import './ColorizeUpload.css';

const ColorizeUpload = ({ goBack }) => {
  const [file, setFile] = useState(null);
  const [previewImage, setPreviewImage] = useState('');
  const [colorizedImage, setColorizedImage] = useState(null);

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);

    // Display the uploaded image
    const reader = new FileReader();
    reader.onloadend = () => setPreviewImage(reader.result);
    reader.readAsDataURL(uploadedFile);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://localhost:5000/colorize', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setColorizedImage(data.colorizedImage);  // Server response
    } catch (err) {
      console.error('Error uploading image:', err);
    }
  };

  return (
    <div className='full-height-wrapper'>
      <div className="container">

        <section className="model-info">
          <h2 className="model-info-title">About the Image Colorizer</h2>
          <p className="model-info-text">
          Transform your black-and-white photos into vibrant, full-color images with our intuitive image colorization tool! Simply upload your grayscale image, and our advanced AI technology will analyze and intelligently colorize it, bringing your memories back to life in stunning detail. Whether it’s an old family photograph or an artistic monochrome shot, our tool enhances your images effortlessly, allowing you to relive those moments in a new way.          </p>
        </section>

        <div className="upload-card">
          <h1 className="title">Colorize Your Image</h1>

          <label className="file-input">
            <input
              type="file"
              onChange={handleFileChange}
              className="file-upload"
            />
          </label>


          {previewImage && (
            <div className="">
              <h3 className="">Original Image:</h3>
              <img src={previewImage} alt="Original" className="uploaded-image" />
            </div>
          )}
          <button
            onClick={handleUpload}
            className="classify-button"
          >
            Upload and Colorize
          </button>

          {colorizedImage && (
            <div className="mt-[60px]">
              <h3 className="font-semibold text-black">Colorized Image:</h3>
              <img
                src={`data:image/jpeg;base64,${colorizedImage}`}
                alt="Colorized"
                className="max-w-sm rounded-lg shadow-md"
              />
            </div>
          )}

        </div>
        <button
          onClick={goBack}
          className="back-button"
        >
          Back Home
        </button>
      </div>
    </div>
  );
};

export default ColorizeUpload;
