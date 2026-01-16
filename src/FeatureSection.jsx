export default function FeatureSection() {
  return (
    <section className="px-6 md:px-20 py-24 flex flex-col lg:flex-row-reverse items-center gap-16">
      {/* Right Content */}
      <div className="flex-1 space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Advanced Analytics <br /> <span className="text-blue-600">for your business.</span>
        </h2>
        <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
          We provide real-time data tracking and performance measuring tools that help you scale without the guesswork.
        </p>
        <button className="flex items-center gap-2 font-bold text-blue-600 hover:gap-4 transition-all">
          Explore Features <span>→</span>
        </button>
      </div>

      {/* Left Visual Box (Responsive Container) */}
      <div className="flex-1 w-full max-w-[611px] aspect-video bg-blue-50 rounded-[40px] border-2 border-dashed border-blue-200 flex items-center justify-center relative overflow-hidden shadow-figma">
         <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/50 to-transparent"></div>
         <span className="text-blue-400 font-mono text-sm uppercase tracking-[0.3em]">Feature Visual</span>
      </div>
    </section>
  );
}