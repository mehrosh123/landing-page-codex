export default function Newsletter() {
  return (
    <section className="px-6 md:px-20 py-20">
      <div className="bg-gray-900 rounded-[50px] p-10 md:p-24 text-center text-white relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20"></div>
        
        <h2 className="text-4xl md:text-6xl font-bold mb-8 italic tracking-tight">
          Stay in the <span className="text-blue-500 underline">loop</span>.
        </h2>
        <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
          <input 
            type="email" 
            placeholder="Email address" 
            className="flex-1 px-8 py-5 rounded-3xl bg-white/10 border border-white/10 focus:bg-white/20 outline-none transition-all text-lg" 
          />
          <button className="bg-white text-black px-10 py-5 rounded-3xl font-black hover:bg-blue-500 hover:text-white transition-all shadow-xl">
            SUBSCRIBE
          </button>
        </div>
      </div>
    </section>
  );
}