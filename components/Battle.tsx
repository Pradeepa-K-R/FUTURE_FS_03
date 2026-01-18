"use client";
import { useState } from "react";

export default function Battle() {
  const [voted, setVoted] = useState<string | null>(null);
  const [stats, setStats] = useState({ left: 45, right: 55 });

  const handleVote = (side: "left" | "right") => {
    if (voted) return; // Prevent double voting
    setVoted(side);
    
    // Simulate live update
    if (side === "left") {
      setStats({ left: 46, right: 54 });
    } else {
      setStats({ left: 45, right: 55 }); // Just a small shift for effect
    }
  };

  return (
    <section className="py-24 bg-white text-kitkat-dark">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest text-gray-400 uppercase">Community Choice</span>
          <h2 className="text-5xl font-black text-kitkat-red mt-2">Clash of Flavors.</h2>
          <p className="text-lg text-gray-600 mt-4">Which Limited Edition should we launch next? You decide.</p>
        </div>

        {/* The Battle Arena */}
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center max-w-5xl mx-auto relative">
          
          {/* VS Badge (Center) */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center w-20 h-20 bg-white rounded-full border-4 border-black shadow-xl">
            <span className="text-2xl font-black italic">VS</span>
          </div>

          {/* LEFT FIGHTER: Sakura Strawberry */}
          <div className={`relative w-full md:w-1/2 h-96 rounded-3xl overflow-hidden cursor-pointer group transition-all duration-500 ${voted === 'right' ? 'opacity-50 grayscale' : ''}`}
               onClick={() => handleVote("left")}>
            
            {/* Background */}
            <div className="absolute inset-0 bg-pink-500 transition-transform duration-700 group-hover:scale-105"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-8 w-full z-10">
              <h3 className="text-4xl font-black text-white italic uppercase mb-2">Sakura Pink</h3>
              <p className="text-pink-100 font-medium mb-6">Floral notes with sweet cream.</p>
              
              {/* Vote Button / Stats */}
              {!voted ? (
                <button className="bg-white text-pink-600 px-8 py-3 rounded-full font-bold uppercase tracking-wide hover:bg-gray-100 transition-colors shadow-lg">
                  Vote for Pink
                </button>
              ) : (
                <div className="w-full">
                  <div className="flex justify-between text-white font-bold mb-1">
                    <span>{stats.left}%</span>
                    <span>{voted === 'left' ? 'YOU VOTED' : ''}</span>
                  </div>
                  <div className="w-full bg-white/30 h-4 rounded-full overflow-hidden">
                    <div className="bg-white h-full transition-all duration-1000 ease-out" style={{ width: `${stats.left}%` }}></div>
                  </div>
                </div>
              )}
            </div>

            {/* Visual (CSS Circle) */}
            <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-pink-400 blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* RIGHT FIGHTER: Matcha Green */}
          <div className={`relative w-full md:w-1/2 h-96 rounded-3xl overflow-hidden cursor-pointer group transition-all duration-500 ${voted === 'left' ? 'opacity-50 grayscale' : ''}`}
               onClick={() => handleVote("right")}>
            
            {/* Background */}
            <div className="absolute inset-0 bg-green-600 transition-transform duration-700 group-hover:scale-105"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-8 w-full z-10">
              <h3 className="text-4xl font-black text-white italic uppercase mb-2">Kyoto Matcha</h3>
              <p className="text-green-100 font-medium mb-6">Earthy, rich, authentic tea taste.</p>
              
              {/* Vote Button / Stats */}
              {!voted ? (
                <button className="bg-white text-green-700 px-8 py-3 rounded-full font-bold uppercase tracking-wide hover:bg-gray-100 transition-colors shadow-lg">
                  Vote for Matcha
                </button>
              ) : (
                <div className="w-full">
                  <div className="flex justify-between text-white font-bold mb-1">
                    <span>{stats.right}%</span>
                    <span>{voted === 'right' ? 'YOU VOTED' : ''}</span>
                  </div>
                  <div className="w-full bg-white/30 h-4 rounded-full overflow-hidden">
                    <div className="bg-white h-full transition-all duration-1000 ease-out" style={{ width: `${stats.right}%` }}></div>
                  </div>
                </div>
              )}
            </div>

            {/* Visual (CSS Circle) */}
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-green-400 blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
          </div>

        </div>
      </div>
    </section>
  );
}