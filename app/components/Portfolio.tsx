export default function Portfolio() {
  const projects = [
    {
      title: "Corporate Website",
      category: "Web Development",
    },
    {
      title: "Digital Marketing Campaign",
      category: "Marketing",
    },
    {
      title: "Brand Identity Design",
      category: "Branding",
    },
    {
      title: "Mobile App Solution",
      category: "App Development",
    },
    {
      title: "SEO Optimization",
      category: "SEO",
    },
    {
      title: "Social Media Growth",
      category: "Social Media",
    },
  ];

  return (
    <section className="py-32 bg-[#070B1A]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">
          <p className="text-cyan-400 uppercase tracking-[6px] text-sm font-semibold">
            OUR WORK
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-bold text-white">
            Creative Work.
            <span className="block text-purple-400">
              Real Impact.
            </span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-3xl mx-auto">
            Explore some of our recent projects that helped businesses
            achieve remarkable growth and digital success.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-[#0B1120]
                rounded-3xl
                overflow-hidden
                border
                border-purple-500/20
                hover:border-cyan-400/50
                transition-all
                duration-500
                hover:-translate-y-2
              "
            >
              {/* Placeholder Image */}
              <div className="h-56 bg-gradient-to-br from-cyan-500/20 to-purple-500/20"></div>

              <div className="p-6">
                <p className="text-cyan-400 text-sm mb-2">
                  {project.category}
                </p>

                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <button className="mt-4 text-purple-400 hover:text-cyan-400 transition">
                  View Project →
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}