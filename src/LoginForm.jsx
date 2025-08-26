// import React, { useState } from "react";

// function LoginForm() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [isRegistering, setIsRegistering] = useState(false);

//   // input үшін state
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // Кіру батырмасы
//   const handleLogin = () => {
//     setIsLoggedIn(true);
//     setIsRegistering(false);
//   };

//   // Шығу батырмасы
//   const handleLogout = () => {
//     setIsLoggedIn(false);
//   };

//   // Тіркелуді бастау
//   const handleStartRegister = () => {
//     setIsRegistering(true);
//   };

//   // Тіркелу батырмасын басқанда
//   const handleRegister = (e) => {
//     e.preventDefault();
//     console.log("Жаңа қолданушы:", email, password);
//     setIsRegistering(false); // тіркелу терезесін жабамыз
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen gap-6 bg-gray-100">
//       {isLoggedIn ? (
//         // Егер жүйеге кірген болса
//         <div className="text-center">
//           <h2 className="text-xl font-bold mb-4">Бастапқы бетке қош келдіңіз</h2>
//           <button
//             onClick={handleLogout}
//             className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
//           >
//             Log out
//           </button>
//         </div>
//       ) : isRegistering ? (
//         // Егер тіркелу формасы ашылса
//         <form
//           onSubmit={handleRegister}
//           className="bg-white p-6 rounded-lg shadow-md w-80 flex flex-col gap-3"
//         >
//           <h2 className="text-lg font-bold mb-2">Тіркелу</h2>
//           <input
//             type="text"
//             placeholder="Email немесе телефон"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border border-gray-300 p-2 rounded"
//             required
//           />
//           <input
//             type="password"
//             placeholder="Құпия сөз"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="border border-gray-300 p-2 rounded"
//             required
//           />
//           <button
//             type="submit"
//             className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
//           >
//             Register
//           </button>
//         </form>
//       ) : (
//         // Егер қолданушы кірмеген болса
//         <div className="text-center">
//           <h2 className="text-xl font-bold mb-4">Жүйеге кіру қажет</h2>
//           <div className="flex gap-4 justify-center">
//             <button
//               onClick={handleLogin}
//               className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
//             >
//               Login
//             </button>
//             <button
//               onClick={handleStartRegister}
//               className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 transition"
//             >
//               Register
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default LoginForm;


import React, { useState } from "react";

function LoginForm() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Кіру батырмасы
  const handleLogin = () => {
    setIsLoggedIn(true);
    setIsRegistering(false);
  };

  // Шығу батырмасы
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Тіркелу батырмасы
  const handleRegister = (e) => {
    e.preventDefault();
    alert(`Тіркелдіңіз: ${email}`);
    setIsRegistering(false);
  };

  return (
    <div className="p-6 max-w-sm mx-auto bg-white shadow-md rounded-lg">
      {/* Егер кірген болса */}
      {isLoggedIn ? (
        <div>
          <h2 className="text-xl font-bold mb-4">Бастапқы бетке қош келдіңіз!</h2>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Log out
          </button>
        </div>
      ) : isRegistering ? (
        // Егер тіркелу формасын ашса
        <form onSubmit={handleRegister}>
          <h2 className="text-xl font-bold mb-4">Register</h2>
          <input
            type="text"
            placeholder="Email немесе Телефон"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border px-2 py-1 mb-2 rounded"
          />
          <input
            type="password"
            placeholder="Құпия сөз"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border px-2 py-1 mb-2 rounded"
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Register
          </button>
        </form>
      ) : (
        // Егер кірмеген болса
        <div>
          <h2 className="text-xl font-bold mb-4">Жүйеге кіру қажет</h2>
          <button
            onClick={handleLogin}
            className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
          >
            Login
          </button>
          <button
            onClick={() => setIsRegistering(true)}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Register
          </button>
        </div>
      )}
    </div>
  );
}

export default LoginForm;
