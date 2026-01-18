"use client";
import { useState, useEffect } from "react";
import Image from "next/image"; // <-- IMPORT ADDED

export default function SlotMachine() {
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState("Spin to win a Rare Break!");
  const [win, setWin] = useState(false);

  // 1. Flavor Images Array (Paths to your public folder)
  const flavors = [
    { id: "classic", src: "/flavor-classic.png", name: "Classic Milk" },
    { id: "matcha",  src: "/flavor-matcha1.png",  name: "Kyoto Matcha" },
    { id: "dark",    src: "/flavor-dark1.png",    name: "Midnight Dark" },
    { id: "berry",   src: "/flavor-berry1.png",   name: "Berry Bliss" },
    { id: "orange",  src: "/flavor-orange.png",  name: "Zesty Orange" },
  ];

  // Initial state with random images
  const [slots, setSlots] = useState([flavors[0], flavors[1], flavors[2]]);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setWin(false);
    setMessage("Spinning for flavors...");

    // Simulate spinning animation loop
    let interval = setInterval(() => {
      setSlots([
        flavors[Math.floor(Math.random() * flavors.length)],
        flavors[Math.floor(Math.random() * flavors.length)],
        flavors[Math.floor(Math.random() * flavors.length)],
      ]);
    }, 100); // Fast switching

    // Stop after 2 seconds and check result
    setTimeout(() => {
      clearInterval(interval);
      checkWin();
    }, 2000);
  };

  const checkWin = () => {
    // Final random selection
    const finalSlots = [
        flavors[Math.floor(Math.random() * flavors.length)],
        flavors[Math.floor(Math.random() * flavors.length)],
        flavors[Math.floor(Math.random() * flavors.length)],
    ];
    
    // --- DEMO HACK FOR YOU ---
    // To make sure you win easily during demo, uncomment next line:
    // const finalSlots = [flavors[1], flavors[1], flavors[1]]; // Forces Matcha Win
    // -------------------------
    
    setSlots(finalSlots);
    setSpinning(false);

    // Check if all three IDs match
    if (finalSlots[0].id === finalSlots[1].id && finalSlots[1].id === finalSlots[2].id) {
      setWin(true);
      setMessage(`JACKPOT! You unlocked: ${finalSlots[0].name}! 🎉`);
    } else {
      setMessage("So close! Have another break & spin again.");
    }
  };

  return (
    <section className="py-24 bg-kitkat-red text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-300 via-red-600 to-red-900 animate-pulse"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        
        <div className="mb-10">
          <h2 className="text-5xl font-black uppercase tracking-tighter drop-shadow-md">
            The Flavor Slots 🎰
          </h2>
          <p className="text-xl opacity-90 mt-2">Match 3 KitKats to unlock a rare break.</p>
        </div>

        {/* Slot Machine Box */}
        <div className="bg-kitkat-dark p-6 md:p-10 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] max-w-3xl mx-auto border-8 border-white-500 relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
          
          {/* Screen Area */}
          <div className="bg-white rounded-[2rem] h-56 flex items-center justify-around gap-2 overflow-hidden shadow-inner border-4 border-black/30 p-4 relative">
            
            {/* Glass Reflection Overlay */}
            

            {/* 2. The Image Slots */}
            {slots.map((flavor, i) => (
              <div key={i} className={`w-1/3 h-full flex items-center justify-center bg-gray-50 rounded-xl border-2 border-gray-200 transition-all duration-100 ${spinning ? 'blur-[2px] scale-95 opacity-80' : 'scale-100 opacity-100'}`}>
                <Image
                  src={flavor.src}
                  alt={flavor.name}
                  width={140}
                  height={140}
                  className="object-contain drop-shadow-lg filter"
                />
              </div>
            ))}
          </div>

          {/* Controls & Message */}
          <div className="mt-10 flex flex-col items-center">
             <div className="min-h-[3rem] px-6 py-2 bg-black/40 rounded-full mb-6 flex items-center justify-center border border-yellow-500/30">
                <p className={`text-xl font-bold ${win ? 'text-yellow-300 animate-bounce' : 'text-yellow-400'}`}>
                  {message}
                </p>
             </div>

             <button 
               onClick={spin}
               disabled={spinning}
               className={`relative group px-14 py-5 rounded-full font-black text-3xl uppercase tracking-widest transition-all transform shadow-[0_12px_0_rgb(180,83,9)] active:shadow-[0_4px_0_rgb(180,83,9)] active:translate-y-[8px] ${
                 spinning 
                 ? "bg-gray-600 cursor-not-allowed text-gray-400 shadow-none translate-y-[8px]" 
                 : "bg-gradient-to-b from-yellow-400 to-yellow-600 hover:from-yellow-300 hover:to-yellow-500 text-kitkat-dark hover:scale-105"
               }`}
             >
               {spinning ? "Spinning..." : "SPIN NOW"}
               
               {/* Button Shine Effect 
               <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-500 ease-in-out rounded-full"></div>*/}
             </button>
          </div>

          {/* Decor Lights */}
          <div className="absolute top-5 left-5 w-5 h-5 rounded-full bg-red-500 animate-ping shadow-[0_0_20px_red]"></div>
          <div className="absolute top-5 right-5 w-5 h-5 rounded-full bg-red-500 animate-ping delay-75 shadow-[0_0_20px_red]"></div>

        </div>
        
        {/* Win Celebration Overlay */}
        {win && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            {/*<div className="text-7xl animate-bounce drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">🎉 🍫 JACKPOT 🍫 🎉</div>*/}
            
          </div>
        )}

      </div>
    </section>
  );
}