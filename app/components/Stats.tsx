export default function Stats() {
  const stats = [
    { number: "100+", label: "Projects Completed", color: "text-cyan-400" },
    { number: "50+", label: "Happy Clients", color: "text-purple-400" },
    { number: "10+", label: "Awards", color: "text-cyan-400" },
    { number: "5+", label: "Years Experience", color: "text-purple-400" },
  ];

  return (
    <section className="py-16 bg-[#050816]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="
                text-center
                bg-[#0B1120]
                border border-purple-500/20
                rounded-2xl
                p-8
                hover:border-cyan-400/40
                transition-all duration-300
              "
            >
              <h3 className={`text-4xl font-bold ${stat.color}`}>
                {stat.number}
              </h3>

              <p className="text-gray-300 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}