export default function ServiceStrip() {
  const stats = [
    { label: "Projects", value: "250+" },
    { label: "Clients", value: "100+" },
    { label: "Years", value: "10+" },
    { label: "Rating", value: "4.9/5" }
  ];

  return (
    <div className="bg-gray-900 py-16 px-6 md:px-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {stats.map((item, i) => (
          <div key={i} className="text-center border-r border-gray-800 last:border-0">
            <h3 className="text-4xl font-bold text-white mb-2">{item.value}</h3>
            <p className="text-gray-500 font-medium uppercase text-sm tracking-widest">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}