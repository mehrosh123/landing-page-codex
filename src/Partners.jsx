export default function Partner() {
  const partners = ["Google", "Amazon", "Meta", "Microsoft", "Netflix"];
  return (
    <section className="py-20 border-y border-gray-100">
      <p className="text-center text-gray-400 font-bold text-xs uppercase tracking-[0.5em] mb-12">
        Trusted by Global Brands
      </p>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 px-6 opacity-40 hover:opacity-100 transition-opacity duration-700 grayscale">
        {partners.map((p, i) => (
          <span key={i} className="text-3xl font-black tracking-tighter text-gray-900">{p}</span>
        ))}
      </div>
    </section>
  );
}