"use client";
import { useEffect, useState } from "react";

export default function BackgroundHearts() {
  const [hearts, setHearts] = useState<any[]>([]);

  useEffect(() => {
    // Generate 15 hearts
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // 0% to 100% width
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
    }));
    setHearts(newHearts);
  }, []);

  return (
    // z-0 ensures it sits behind text (provided text has z-10)
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      
      {/* Internal Style Tag for Animation */}
      <style jsx>{`
        @keyframes floatHigh {
          0% {
            transform: translateY(0) scale(0.5);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            transform: translateY(-800px) scale(1.5); /* Moves WAY up */
            opacity: 0;
          }
        }
      `}</style>

      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute text-red-600 font-bold" // Direct Tailwind Red
          style={{
            left: `${h.left}%`,
            bottom: "-50px", // Starts slightly below the section
            fontSize: "30px", // Big size to see clearly
            animation: `floatHigh ${h.duration}s linear infinite`,
            animationDelay: `${h.delay}s`,
            opacity: 0.8, 
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}