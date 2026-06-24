export default function Trusted() {
  const industries = [
    "Technology",
    "Healthcare",
    "Education",
    "Finance",
    "Retail",
    "Manufacturing",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-bold tracking-[4px] uppercase">
            Industries We Serve
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Empowering Businesses Across Industries
          </h2>

          <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
            Delivering innovative technology solutions that help
            organizations grow, transform, and succeed in the digital age.
          </p>
        </div>

        {/* Industry Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {industries.map((industry) => (
            <div
              key={industry}
              className="
                bg-gradient-to-br
                from-blue-50
                to-purple-50
                rounded-3xl
                p-8
                text-center
                shadow-lg
                hover:shadow-2xl
                hover:-translate-y-3
                transition
                duration-300
              "
            >
              <h3 className="text-lg font-bold text-slate-800">
                {industry}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}