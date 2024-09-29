// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   const [cnt, setCnt] = useState(0);

//   const inc = () => {
//     setCnt(cnt => cnt + 1)
//   }

//   const dec = () => {
//     setCnt(cnt => cnt - 1);
//   }
//   return (
//     <div className='font-bold underline text-4xl'>
//       <button onClick={inc}>+</button>
//       <p>{cnt}</p>
//       <button onClick={dec}>-</button>
//     </div>
//   )
// }

// export default App

import React from 'react';
import FileUpload from './components/FileUpload.jsx';

function App() {
  return <FileUpload />;
}

export default App;
