export default function CtaContainer() {
  return (
    <section className="px-6 md:px-20 py-24 bg-white text-center">
      <div className="max-w-4xl mx-auto space-y-10">
        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 italic">
          Ready to scale your business?
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full sm:w-96 px-6 py-5 rounded-2xl bg-gray-100 border-none outline-none focus:ring-4 ring-blue-100 transition-all text-lg"
          />
          <button className="w-full sm:w-auto bg-black text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-gray-800 transition active:scale-95">
            Join Now
          </button>
        </div>
      </div>
    </section>
  );
}