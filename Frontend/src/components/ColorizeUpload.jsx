import React, { useState } from 'react';

const ColorizeUpload = () => {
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
    <div className="flex flex-col items-center">
      <input type="file" onChange={handleFileChange} />
      {previewImage && (
        <div className="mt-4">
          <h3>Original Image:</h3>
          <img src={previewImage} alt="Original" className="max-w-sm" />
        </div>
      )}
      <button onClick={handleUpload} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
        Upload and Colorize
      </button>

      {colorizedImage && (
        <div className="mt-4">
          <h3>Colorized Image:</h3>
          <img src={`data:image/jpeg;base64,${colorizedImage}`} alt="Colorized" className="max-w-sm" />
        </div>
      )}
    </div>
    // <div>
    //   <p className='text-4xl font-bold underline bg-black text-white'>Colorize container</p>
    // </div>

  );
};

export default ColorizeUpload;
