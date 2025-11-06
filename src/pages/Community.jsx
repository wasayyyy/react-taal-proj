// src/pages/Community.jsx
import React from "react";

const posts = [
  { title: "Best climbing tips?", author: "Climber01", date: "2025-10-01", likes: 12, comments: 4 },
  { title: "Mt. Taal weather updates", author: "SummitSeeker", date: "2025-10-03", likes: 8, comments: 2 },
  { title: "Favorite gear?", author: "AlpineAce", date: "2025-10-05", likes: 20, comments: 10 },
];

const Community = () => {
  return (
    <div className="min-h-screen p-6 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <h1 className="text-4xl font-bold mb-6">🌄 Mt. Taal Community</h1>
      <button className="mb-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
        + New Post
      </button>
      <div className="space-y-4">
        {posts.map((post, idx) => (
          <div key={idx} className="p-4 bg-gray-100 dark:bg-gray-800 rounded shadow">
            <h2 className="font-bold text-xl mb-2">{post.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {post.author} • {post.date} • {post.likes} 👍 {post.comments} 💬
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
