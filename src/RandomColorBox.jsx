// import React, { use, useState } from 'react'

// function RandomColorBox() {
// const [color, setColor] = useState("#3498db");

//   function getRandomColor() {
//     let letters = "0123456789ABCDEF";
//     let color = "#"
//      for (let i = 0; i < 6; i++) {
//         color += letters[Math.floor(Math.random() * 16)];
//      }

//   return color;
     
// }

// function changeColor() {
//   setColor(getRandomColor())  
// }

// return (

//     <div className="flex flex-col items-center gap-4 p-6">
//       {/* Түсті көрсететін блок */}
//       <div
//         style={{ backgroundColor: color }}
//         className="w-64 h-64 rounded-2xl shadow-lg transition-all duration-500"
//       ></div>

//       {/* Батырма */}
//       <button
//         onClick={changeColor}
//         className="px-6 py-2 rounded-xl bg-gray-800 text-white shadow-md hover:bg-gray-600 transition-all"
//       >
//         Change Color
//       </button>
//     </div>
//   );
// }

// export default RandomColorBox;

import { useState } from "react";
import { ChevronRight } from "lucide-react"; // стрелка иконкасы (lucide-react кітапханасынан)

function RandomColorBox() {
  const [color, setColor] = useState("#3498db");

  // Кездейсоқ HEX түс генераторы
  function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Түсті ауыстыру
  function changeColor() {
    setColor(getRandomColor());
  }

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      {/* Түсті көрсететін блок */}
      <div
        style={{ backgroundColor: color }}
        className="w-64 h-64 rounded-xl shadow-md transition-colors duration-700 flex items-center justify-center"
      >
        <span className="text-white font-bold text-lg drop-shadow">
          {color}
        </span>
      </div>

      {/* Стрелка батырмасы */}
      <button
        onClick={changeColor}
        className="p-3 rounded-full bg-white border border-gray-300 shadow-md hover:bg-gray-100 transition"
      >
        <ChevronRight className="w-6 h-6 text-gray-700" />
      </button>
    </div>
  );
}

export default RandomColorBox;

