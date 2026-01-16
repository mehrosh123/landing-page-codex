export default function Hero() {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-20 py-20 gap-12 bg-white min-h-[700px]">
      {/* Left side: Text Content */}
      <div className="flex-1 space-y-8">
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] tracking-tight">
          Experienced <span className="text-blue-600">mobile and web</span> applications.
        </h1>
        <p className="text-gray-500 text-xl max-w-lg leading-relaxed">
          Building high-performance websites with precision. Every pixel is crafted according to your Figma vision.
        </p>
        <div className="flex flex-wrap gap-5">
          <button className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 hover:-translate-y-1 transition-all active:scale-95 shadow-lg">
            Get Started
          </button>
          <button className="border-2 border-gray-200 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all active:scale-95 text-gray-700">
            Learn More
          </button>
        </div>
      </div>

      {/* Right side: The 611px Responsive Container (Replacing PNG) */}
      <div className="flex-1 w-full flex justify-center lg:justify-end">
        <div className="w-full max-w-[611px] aspect-[4/3] bg-gradient-to-br from-blue-50 to-gray-100 rounded-[32px] shadow-figma flex items-center justify-center border border-gray-100">
          <div className="text-blue-300 font-bold text-2xl uppercase tracking-tighter opacity-50">
            Figma Layout (611px)
          </div>
        </div>
      </div>
    </section>
  );
}