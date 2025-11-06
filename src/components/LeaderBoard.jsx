import React from "react";

const players = [
  { name: "ClimberKing", score: 12500 },
  { name: "LavaSurvivor", score: 9800 },
  { name: "SummitQueen", score: 8650 },
];

const Leaderboard = () => {
  return (
    <section className="py-12 bg-gray-900 text-white">
      <h2 className="text-3xl font-bold text-center mb-8">
        🏔️ Top <span className="text-amber-400">Mountaineers</span>
      </h2>
      <div className="max-w-md mx-auto bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        {players.map((player, index) => (
          <div
            key={player.name}
            className="flex justify-between items-center px-6 py-4 border-b border-gray-700 last:border-none"
          >
            <div className="flex items-center gap-3">
              <span className="text-amber-400 font-bold">{index + 1}.</span>
              <span>{player.name}</span>
            </div>
            <span className="text-gray-300 font-semibold">{player.score} pts</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Leaderboard;
