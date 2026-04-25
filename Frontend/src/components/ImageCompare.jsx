import React, { useState } from 'react';

const ImageCompare = ({ original, enhanced }) => {
  const [originalDimensions, setOriginalDimensions] = useState({ width: 0, height: 0 });
  const [enhancedDimensions, setEnhancedDimensions] = useState({ width: 0, height: 0 });

  // Function to handle the load of the original image
  const handleOriginalLoad = (e) => {
    setOriginalDimensions({
      width: e.target.naturalWidth,
      height: e.target.naturalHeight,
    });
  };

  // Function to handle the load of the enhanced image
  const handleEnhancedLoad = (e) => {
    setEnhancedDimensions({
      width: e.target.naturalWidth,
      height: e.target.naturalHeight,
    });
  };

  // Calculate the max width and height of the two images
  const maxWidth = Math.max(originalDimensions.width, enhancedDimensions.width);
  const maxHeight = Math.max(originalDimensions.height, enhancedDimensions.height);

  return (
    <div className="mt-8 text-center">
      <h2 className="text-2xl font-bold mb-6">Before and After Comparison</h2>
      <div className="flex flex-col lg:flex-row justify-center items-center gap-8">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Original</h3>
          <img
            src={original}
            alt="Original"
            style={{ width: `${maxWidth}px`, height: `${maxHeight}px` }}
            className="border border-gray-700 rounded-lg"
            onLoad={handleOriginalLoad} // This will trigger when the original image is loaded
          />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Enhanced</h3>
          <img
            src={enhanced}
            alt="Enhanced"
            style={{ width: `${maxWidth}px`, height: `${maxHeight}px` }}
            className="border border-gray-700 rounded-lg"
            onLoad={handleEnhancedLoad} // This will trigger when the enhanced image is loaded
          />
        </div>
      </div>
    </div>
  );
};

export default ImageCompare;
