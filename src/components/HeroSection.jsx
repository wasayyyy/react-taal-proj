import React from "react";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-b from-gray-900 to-black text-white h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
        Conquer <span className="text-amber-400">Mt. Mika</span>
      </h2>
      <p className="text-gray-300 max-w-xl mb-8">
        Begin your ascent to the fiery summit — survive eruptions, climb with
        friends, and earn rewards in this epic Roblox mountaineering challenge.
      </p>
      <button className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-6 py-3 rounded-md shadow-md">
        Start Climbing
      </button>
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black"></div>
    </section>
  );
};

export default HeroSection;
