export default function Marquee() {
  return (
    <div className="relative flex overflow-x-hidden bg-kitkat-red text-white py-6 border-y-4 border-kitkat-dark">
      <div className="animate-marquee whitespace-nowrap flex gap-10 min-w-full">
        <span className="text-4xl font-black tracking-widest uppercase mx-4">Have a Break ⚡</span>
        <span className="text-4xl font-black tracking-widest uppercase mx-4">Have a KitKat ⚡</span>
        <span className="text-4xl font-black tracking-widest uppercase mx-4">Taste the Future ⚡</span>
        <span className="text-4xl font-black tracking-widest uppercase mx-4">Crispy Wafer ⚡</span>
        
        {/* Repeat content for seamless loop */}
        <span className="text-4xl font-black tracking-widest uppercase mx-4">Have a Break ⚡</span>
        <span className="text-4xl font-black tracking-widest uppercase mx-4">Have a KitKat ⚡</span>
        <span className="text-4xl font-black tracking-widest uppercase mx-4">Taste the Future ⚡</span>
        <span className="text-4xl font-black tracking-widest uppercase mx-4">Crispy Wafer ⚡</span>
      </div>
      
      {/* Absolute duplicate for covering gaps (Optional but safer) */}
      <div className="absolute top-6 animate-marquee2 whitespace-nowrap flex gap-10 min-w-full hidden md:flex">
         {/* Simple version is enough for now */}
      </div>
    </div>
  );
}