import Image from "next/image";
import Flavors from "../components/Flavors";
import Footer from "../components/Footer";
import Marquee from "../components/Marquee";
import SlotMachine from "../components/SlotMachine";
import BackgroundHearts from "../components/BackgroundHearts";

export default function Home() {
  return (
    <main className="min-h-screen bg-kitkat-bg text-kitkat-dark overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-10 py-6">
        <h1 className="text-3xl font-black tracking-tighter text-kitkat-red">KitKat.</h1>
        <button className="px-6 py-2 bg-kitkat-red text-white rounded-full font-bold hover:bg-red-700 transition">
          Buy Now
        </button>
      </nav>

      {/* Hero Section */}
      {/* 👇 Inga "relative" add pannirukken, note pannunga! */}
      <section className="relative overflow-hidden container mx-auto px-6 py-12 flex flex-col-reverse md:flex-row items-center gap-10 min-h-[80vh]">
        
        {/* Background Hearts Component */}
        <BackgroundHearts />
        
        {/* Left Side: Text */}
        <div className="flex-1 space-y-6 text-center md:text-left z-10 relative">
          <span className="inline-block px-4 py-1 bg-kitkat-wafer text-kitkat-dark font-semibold rounded-full text-sm">
            The New Era of Break
          </span>
          <h2 className="text-5xl md:text-7xl font-extrabold leading-tight text-kitkat-red">
            Have a Break, <br />
            <span className="text-kitkat-dark">Have a Future.</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-lg mx-auto md:mx-0">
            Experience the classic crunch reimagined. 
            Smoother chocolate, crispier wafer, smarter break.
          </p>
          <div className="flex gap-4 justify-center md:justify-start pt-4">
             <button className="px-8 py-4 bg-kitkat-red text-white text-lg font-bold rounded-full shadow-lg hover:scale-105 transition-transform">
               Taste the Future
             </button>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="flex-1 relative w-full h-[400px] md:h-[600px] z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-red-200 blur-3xl rounded-full opacity-50"></div>
          
          <Image 
            src="/hero-kitkat.png" 
            alt="Floating 3D KitKat"
            fill
            className="object-contain drop-shadow-2xl animate-float" 
            priority
          />
        </div>
      </section>

      <Marquee />
      
      {/* New Flavors Section */}
      <Flavors /> 
      
      {/* Slot Machine Game */}
      <SlotMachine />
      
      <Footer />
    </main>
  );
}