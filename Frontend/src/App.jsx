import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import FoodClassifier from './components/FileUpload'; // Adjust the path according to your folder structure
import ImageColorizer from './components/ColorizeUpload'; // Adjust the path accordingly

const App = () => {
  return (
    <div>
      {/* Navigation */}
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-3xl font-bold mb-8">Welcome to the App</h1>
        <div className="space-x-4">
          <Link to="/classify">
            <button className="bg-blue-500 text-white px-4 py-2 rounded">
              Food Classifier
            </button>
          </Link>
          <Link to="/colorize">
            <button className="bg-green-500 text-white px-4 py-2 rounded">
              Image Colorizer
            </button>
          </Link>
        </div>
      </div>

      {/* Route Definitions */}
      <Routes>
        <Route path="/classify" element={<FoodClassifier />} />
        <Route path="/colorize" element={<ImageColorizer />} />
      </Routes>
    </div>
  );
};

export default App;
