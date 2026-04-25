// import React from 'react';
// import { Link, Route, Routes } from 'react-router-dom';
// import FoodClassifier from './components/FileUpload'; // Adjust the path according to your folder structure
// import ImageColorizer from './components/ColorizeUpload'; // Adjust the path accordingly
// import Enhance from './components/Enhance';
// const App = () => {
//   return (
//     <div>
//       {/* Navigation */}
//       <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
//         <h1 className="text-3xl font-bold mb-8">Welcome to the App</h1>
//         <div className="space-x-4">
//           <Link to="/classify">
//             <button className="bg-blue-500 text-white px-4 py-2 rounded">
//               Food Classifier
//             </button>
//           </Link>

//           <a href='/Enhance'>
//             <button className="bg-red-500 text-white px-4 py-2 rounded">
//               Image Enhancer
//             </button>
//           </a>

//           <Link to="/colorize">
//             <button className="bg-green-500 text-white px-4 py-2 rounded">
//               Image Colorizer
//             </button>
//           </Link>
//         </div>
//       </div>

//       {/* Route Definitions */}
//       <Routes>
//         <Route path="/classify" element={<FoodClassifier />} />
//         <Route path="/colorize" element={<ImageColorizer />} />
//         <Route path="/enhance" element={<Enhance />} />
//       </Routes>
//     </div>
//   );
// };

// export default App;






// import React from 'react';
// import { useState } from 'react';
// import FoodClassifier from './components/FileUpload'; // Adjust the path according to your folder structure
// import ImageColorizer from './components/ColorizeUpload'; // Adjust the path accordingly
// import Enhance from './components/Enhance';
// const App = () => {

//   const [activeComponent, setActiveComponent] = useState('App');

//   // Function to render the selected component
//   const renderComponent = () => {
//     switch (activeComponent) {
//       case 'FoodClassifier':
//         return <FoodClassifier goBack={() => setActiveComponent('App')} />;
//       case 'ImageUpscaler':
//         return <Enhance goBack={() => setActiveComponent('App')} />;
//       case 'ImageColorizer':
//         return <ImageColorizer goBack={() => setActiveComponent('App')} />;
//       default:
//         return (
//           <div className='flex flex-col items-start'>
//             <p className='text-4xl font-semibold'>This is Home page</p>
//             <button onClick={() => setActiveComponent('FoodClassifier')}>Food Classifier</button>
//             <button onClick={() => setActiveComponent('ImageUpscaler')}>Enhance Image</button>
//             <button onClick={() => setActiveComponent('ImageColorizer')}>Image Colorizer</button>
//           </div>
//         );
//     }
//   };
//   return (
//     <div>
//       {/* Navigation */}
//       {/* <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
//         <h1 className="text-3xl font-bold mb-8">Welcome to the App</h1>
//         <div className="space-x-4">
//           <Link to="/classify">
//             <button className="bg-blue-500 text-white px-4 py-2 rounded">
//               Food Classifier
//             </button>
//           </Link>

//           <a href='/Enhance'>
//             <button className="bg-red-500 text-white px-4 py-2 rounded">
//               Image Enhancer
//             </button>
//           </a>

//           <Link to="/colorize">
//             <button className="bg-green-500 text-white px-4 py-2 rounded">
//               Image Colorizer
//             </button>
//           </Link>
//         </div>
//       </div> */}
//       {renderComponent()}
//     </div>
//   );
// };

// export default App;






import React, { useState } from 'react';
import Header from './components/Header';
import FoodClassifier from './components/FileUpload'; // Adjust the path according to your folder structure
import ImageColorizer from './components/ColorizeUpload'; // Adjust the path accordingly
import Enhance from './components/Enhance';
import FoodComparision from './assets/foodComparision.webp'
import Resolution from './assets/low_high_resolution.webp'
import ColorizeLogo from './assets/BW_To_Color.webp'

// Placeholder image URL for the cards
const placeholderImage = 'https://placehold.co/450x300?text=Project-Image'; // Replace with actual images later
const foodComparision = 'https://www.freepik.com/free-photos-vectors/healthy-unhealthy-food'
const App = () => {
  const [activeComponent, setActiveComponent] = useState('App');

  const renderComponent = () => {
    switch (activeComponent) {
      case 'FoodClassifier':
        return <FoodClassifier goBack={() => setActiveComponent('App')} />;
      case 'ImageUpscaler':
        return <Enhance goBack={() => setActiveComponent('App')} />;
      case 'ImageColorizer':
        return <ImageColorizer goBack={() => setActiveComponent('App')} />;
      default:
        return (
          <div className="min-h-screen bg-black text-yellow-700 flex items-center justify-center flex-col  ">

            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-10">

              {/* Card 1: Food Classifier */}
              <div className="bg-gray-950  shadow-[0_2px_20px_0_rgba(255,215,0,0.7)] rounded-lg p-6 transform transition duration-500 hover:scale-105">
                <img className="rounded-t-lg mb-4" src={FoodComparision} alt="Food Classifier" />
                <h2 className="text-xl font-bold mb-2">Food Classifier - Classifies Image into Binary Categories</h2>
                <p className="text-gray-400 mb-4">
                  This project uses machine learning to classify images of food as either healthy or unhealthy. Explore its functionality by uploading your own images!
                </p>
                <button
                  className="bg-green-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                  onClick={() => setActiveComponent('FoodClassifier')}>
                  Check Out
                </button>
              </div>

              {/* Card 2: Image Upscaler */}
              <div className="bg-gray-950  shadow-[0_2px_20px_0_rgba(255,215,0,0.7)] rounded-lg p-6 transform transition duration-500 hover:scale-105">
                <img className="rounded-t-lg mb-4" src={Resolution} alt="Image Upscaler" />
                <h2 className="text-xl font-bold mb-2">Image Enhancer - Upscales Low-Resolution Images</h2>
                <p className="text-gray-400 mb-4">
                  Enhance and upscale your low-resolution images with this tool, which uses a pre-trained ESRGAN model to provide crisp, high-quality results.
                </p>
                <button
                  className="bg-red-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                  onClick={() => setActiveComponent('ImageUpscaler')}>
                  Check Out
                </button>
              </div>

              {/* Card 3: Image Colorizer */}
              <div className="bg-gray-950  shadow-[0_2px_20px_0_rgba(255,215,0,0.7)] rounded-lg p-6 transform transition duration-500 hover:scale-105">
                <img className="rounded-t-lg mb-4" src={ColorizeLogo} alt="Image Colorizer" />
                <h2 className="text-xl font-bold mb-2">Image Colorizer - Adds Color to Black & White Images</h2>
                <p className="text-gray-400 mb-4">
                  Add vibrant colors to your grayscale images using this model. Upload your black and white images and watch them come to life with color.
                </p>
                <button
                  className="bg-blue-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                  onClick={() => setActiveComponent('ImageColorizer')}>
                  Check Out
                </button>
              </div>

            </div>
          </div>
        );
    }
  };

  return (
    <div>
      <Header title="Imagify - Classify. Enhance. Colorize " className="sticky top-0 z-50 bg-white shadow-md" /> {/* Add the Header here */}
      <div className="mt-16"> {/* Add margin to prevent content overlap */}
        {renderComponent()}
      </div>
    </div>
  );
};

export default App;
