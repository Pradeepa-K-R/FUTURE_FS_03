export default function Footer() {
  return (
    <footer className="bg-kitkat-dark text-white py-12 border-t-4 border-kitkat-red">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        
        {/* Brand Info */}
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="text-3xl font-black text-kitkat-red">KitKat.</h2>
          <p className="text-gray-400 mt-2 text-sm">
            Reimagined for the future. <br /> Made with ❤️ by Pradee.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex gap-8 text-gray-300 text-sm font-medium">
          <a href="#" className="hover:text-kitkat-red transition">Our Story</a>
          <a href="#" className="hover:text-kitkat-red transition">Flavors</a>
          <a href="#" className="hover:text-kitkat-red transition">Sustainability</a>
          <a href="#" className="hover:text-kitkat-red transition">Contact</a>
        </div>

        {/* Social Icons (Just visual circles for now) */}
        <div className="flex gap-4 mt-6 md:mt-0">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-kitkat-red cursor-pointer transition">
            <span>🐦</span>
          </div>
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-kitkat-red cursor-pointer transition">
            <span>📷</span>
          </div>
        </div>
      </div>
      
      <div className="text-center text-gray-600 text-xs mt-10">
        © 2026 KitKat Rebrand Concept. Not an official site.
      </div>
    </footer>
  );
}