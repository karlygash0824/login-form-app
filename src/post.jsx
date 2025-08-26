// import { useState } from "react";

// function Post() {
//   // 1) Бастапқы деректер
//   const initialPosts = [
//     { id: 1, title: "Алматының таулары", likes: 0, liked: false },
//     { id: 2, title: "Бурабай көлінің әсемдігі", likes: 0, liked: false },
//     { id: 3, title: "Хан Шатыр кешені", likes: 0, liked: false },
//   ];

//   // 2) state
//   const [posts, setPosts] = useState(initialPosts);

//   // 3) лайк басу функциясы
//   const toggleLike = (id) => {
//     setPosts((prevPosts) =>
//       prevPosts.map((post) =>
//         post.id === id
//           ? {
//               ...post,
//               likes: post.liked ? post.likes - 1 : post.likes + 1,
//               liked: !post.liked,
//             }
//           : post
//       )
//     );
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4">Посттар тізімі</h2>

//       {posts.map((post) => (
//         <div
//           key={post.id}
//           className="p-4 bg-white shadow-md rounded-lg mb-3 flex justify-between items-center"
//         >
//           <div>
//             <h3 className="text-lg font-semibold">{post.title}</h3>
//             <p className="text-gray-600">Лайктар: {post.likes}</p>
//           </div>

//           <button
//             onClick={() => toggleLike(post.id)}
//             className={`text-2xl transition-transform transform ${
//               post.liked ? "text-red-500 scale-125" : "text-gray-400"
//             }`}
//           >
//             {post.liked ? "❤️" : "🤍"}
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Post;


import { useState } from "react";
import LikeButton from "./LikeButton";

function Post() {
  const initialPosts = [
    { id: 1, title: "Алматының таулары", likes: 0, liked: false },
    { id: 2, title: "Бурабай көлінің әсемдігі", likes: 0, liked: false },
    { id: 3, title: "Хан Шатыр кешені", likes: 0, liked: false },
  ];

  const [posts, setPosts] = useState(initialPosts);

  const toggleLike = (id) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === id
          ? {
              ...post,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
              liked: !post.liked,
            }
          : post
      )
    );
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Посттар тізімі</h2>

      {posts.map((post) => (
        <div
          key={post.id}
          className="p-4 bg-white shadow-md rounded-lg mb-3 flex justify-between items-center"
        >
          <div>
            <h3 className="text-lg font-semibold">{post.title}</h3>
          </div>

          {/* LikeButton компоненті */}
          <LikeButton
            liked={post.liked}
            likes={post.likes}
            onToggle={() => toggleLike(post.id)}
          />
        </div>
      ))}
    </div>
  );
}

export default Post;



