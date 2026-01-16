export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-6 md:px-20 py-5 flex items-center justify-between border-b border-gray-100">
      <div className="text-2xl font-black tracking-tighter text-gray-900">
        BRAND<span className="text-blue-600">.</span>
      </div>
      
      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-10 text-gray-600 font-semibold text-sm uppercase tracking-widest">
        <li className="hover:text-blue-600 cursor-pointer transition">Services</li>
        <li className="hover:text-blue-600 cursor-pointer transition">Work</li>
        <li className="hover:text-blue-600 cursor-pointer transition">About</li>
      </ul>

      <button className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-md">
        Contact
      </button>
    </nav>
  );
}