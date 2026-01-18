"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
// 👇 Indha path correct-a irukkanum. Neenga firebase.ts-a 'app' folder la potrukkeenga.
import { db } from "../app/firebase"; 
import { collection, getDocs } from "firebase/firestore";

export default function Flavors() {
  // 1. State for storing flavors from DB
  const [flavors, setFlavors] = useState<any[]>([]);
  // 2. State for loading status
  const [loading, setLoading] = useState(true);

  // 3. Fetch Data from Firebase on Component Load
  useEffect(() => {
    const fetchFlavors = async () => {
      try {
        console.log("Fetching flavors...");
        const querySnapshot = await getDocs(collection(db, "flavors"));
        
        // Convert Firebase documents to our array format
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        
        console.log("Flavors fetched:", data);
        setFlavors(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching flavors:", error);
        setLoading(false);
      }
    };

    fetchFlavors();
  }, []);

  // 4. Loading UI (Data varra varaikum idhu theriyum)
  if (loading) {
    return (
      <section className="py-20 bg-white min-h-[50vh] flex items-center justify-center">
        <div className="text-center animate-pulse">
          <h2 className="text-3xl font-black text-gray-300">Loading Chocolates... 🍫</h2>
        </div>
      </section>
    );
  }

  // 5. Main UI (Data vandhadhum idhu theriyum)
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-kitkat-red font-bold tracking-widest uppercase text-sm">
            The Collection
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-kitkat-dark mt-2">
            Explore the Series.
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* Mapping through Database Data */}
          {flavors.map((flavor) => (
            <div 
              key={flavor.id} 
              className={`relative group rounded-[2.5rem] p-8 ${flavor.color || "bg-gray-100"} overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer h-[400px] flex flex-col justify-between`}
            >
              {/* Text Content */}
              <div className="relative z-10">
                <h3 className="text-3xl font-black text-gray-800 mb-2 leading-tight">
                  {flavor.name}
                </h3>
                <p className="text-gray-700 font-medium opacity-80 group-hover:opacity-100 transition-opacity text-sm leading-relaxed max-w-[80%]">
                  {flavor.desc}
                </p>
              </div>
              
              {/* Button */}
              <div className="relative z-10">
                <button className={`px-6 py-3 rounded-full text-white font-bold shadow-md ${flavor.btnColor || "bg-kitkat-red"} transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500`}>
                  Taste It
                </button>
              </div>

              {/* Floating 3D Image */}
              <div className="absolute top-1/2 right-[-20%] transform -translate-y-1/2 w-64 h-64 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700 z-0">
                <Image 
                  src={flavor.img} 
                  alt={flavor.name} 
                  width={300} 
                  height={300}
                  className="object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.3)]"
                />
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}