// src/pages/Leaderboard.jsx
import React from "react";

const leaderboardData = [
  { username: "Climber01", points: 1500, avatar: "/avatars/1.png" },
  { username: "Mountaineer99", points: 1400, avatar: "/avatars/2.png" },
  { username: "SummitSeeker", points: 1300, avatar: "/avatars/3.png" },
  { username: "AlpineAce", points: 1200, avatar: "/avatars/4.png" },
];

const Leaderboard = () => {
  return (
    <div className="min-h-screen p-6 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <h1 className="text-4xl font-bold mb-6">🏔 Mt. Taal Leaderboard</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-800">
              <th className="p-3 text-left">Rank</th>
              <th className="p-3 text-left">Player</th>
              <th className="p-3 text-left">Points</th>
            </tr>
          </thead>
          <tbody>
            {leaderboardData.map((player, index) => (
              <tr key={index} className="border-b border-gray-300 dark:border-gray-700">
                <td className="p-3">{index + 1}</td>
                <td className="p-3 flex items-center gap-3">
                  <img src={player.avatar} alt="" className="w-8 h-8 rounded-full" />
                  {player.username}
                </td>
                <td className="p-3 font-bold">{player.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
