import React from "react";
import HeroSection from "../components/HeroSection";
import GameCard from "../components/GameCard";
import Leaderboard from "../components/LeaderBoard";

const Home = () => {
  const cards = [
    {
      title: "The Fiery Ascent",
      description: "Climb through lava trails and reach the crater before the eruption.",
      image: "/images/ascent.jpg",
    },
    {
      title: "Survival Mode",
      description: "Can you stay alive when the volcano explodes?",
      image: "/images/survival.jpg",
    },
    {
      title: "Team Challenge",
      description: "Work together with friends to reach the summit faster.",
      image: "/images/team.jpg",
    },
  ];

  return (
    <>
      <HeroSection />
      <section className="py-16 bg-black text-white">
        <h2 className="text-center text-3xl font-bold mb-10">
          Choose Your <span className="text-amber-400">Adventure</span>
        </h2>
        <div className="grid gap-8 max-w-6xl mx-auto px-6 md:grid-cols-3">
          {cards.map((c) => (
            <GameCard key={c.title} {...c} />
          ))}
        </div>
      </section>
      <Leaderboard />
    </>
  );
};

export default Home;
