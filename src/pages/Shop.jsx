// src/pages/Shop.jsx
import React from "react";

const items = [
  { name: "Climbing Gear", price: 100, desc: "High-quality gear for your climb.", img: "/items/gear.png" },
  { name: "Energy Boost", price: 50, desc: "Increase your stamina temporarily.", img: "/items/energy.png" },
  { name: "Exclusive Outfit", price: 200, desc: "Look awesome on the summit!", img: "/items/outfit.png" },
];

const Shop = () => {
  return (
    <div className="min-h-screen p-6 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <h1 className="text-4xl font-bold mb-6">🛒 Mt. Taal Shop</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <div key={idx} className="p-4 bg-gray-100 dark:bg-gray-800 rounded shadow flex flex-col items-center">
            <img src={item.img} alt={item.name} className="w-24 h-24 mb-4" />
            <h2 className="font-bold text-xl">{item.name}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-2">{item.desc}</p>
            <p className="font-bold mb-2">{item.price} Coins</p>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition">
              Buy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
