// function LikeButton({ liked, likes, onToggle }) {
//   return (
//     <button
//       onClick={onToggle}
//       className={`text-2xl transition-transform transform ${
//         liked ? "text-red-500 scale-125" : "text-gray-400"
//       }`}
//     >
//       {liked ? "❤️" : "🤍"} {likes}
//     </button>
//   );
// }

// export default LikeButton;



import { useState } from "react";

export default function LikeButton({ liked, likes, onToggle }) {
  const [message, setMessage] = useState("");

  const handleClick = () => {
    onToggle(); // негізгі функция жұмыс істейді

    if (!liked) {
      setMessage("Сіз лайк бастңыз! ❤️");
    } else {
      setMessage("Сіз лайкты алып тастадыңыз. 🤍");
    }

    // Хабарлама 2 секундтан соң өшеді
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="flex flex-col items-center space-y-1">
      <button
        onClick={handleClick}
        className="text-2xl hover:scale-110 transition-transform"
      >
        {liked ? "❤️" : "🤍"} {likes}
      </button>

      {message && <p className="text-sm text-gray-600">{message}</p>}
    </div>
  );
}
