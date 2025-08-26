
// import { useState } from "react";
// import Post from "./post";   // ✅ Бас әріптен

// import "./App.css";

// function App() {
//   return (
//     <div className="App">
//       <Post />   {/* ✅ Қолдану */}
//     </div>
//   );
// }

// export default App;


// import RandomColorBox from "./RandomColorBox";
// import LoginForm from "./LoginForm";

// function App() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <RandomColorBox />
//          <LoginForm />
//     </div>
//   );
// }

// export default App;


import React from "react";
import LoginForm from "./LoginForm";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <LoginForm />
    </div>
  );
}

export default App;
