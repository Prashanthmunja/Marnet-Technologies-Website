import Image from "next/image";

export default function Services() {
  const services = [
    {
      image: "/digital-marketing.png",
      title: "Digital Marketing",
      desc: "Boost your online presence with SEO, social media campaigns and growth-driven marketing strategies.",
    },
    {
      image: "/web-development.png",
      title: "Web Development",
      desc: "Modern, responsive websites built to drive engagement and business growth.",
    },
    {
      image: "/email-marketing.png",
      title: "Email Marketing",
      desc: "Targeted campaigns and automation that generate leads and customer engagement.",
    },
    {
      image: "/brand-promotion.png",
      title: "Brand & Event Promotion",
      desc: "Creative branding campaigns and event promotions that build awareness.",
    },
  ];

  return (
    <section className="relative py-28 bg-[#050816] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 blur-[180px] rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 blur-[180px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-20">
          <p className="text-cyan-400 uppercase tracking-[6px] text-sm font-semibold">
            WHAT WE DO
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-bold text-white">
            End-to-End Solutions for
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Your Brand Growth
            </span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-3xl mx-auto">
            We provide a complete range of creative and digital services
            to build your brand, engage your audience and grow your business.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mx-auto mt-8"></div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-[#0B1120]
                border border-purple-500/20
                rounded-3xl
                overflow-hidden
                transition-all
                duration-500
                hover:-translate-y-3
                hover:border-cyan-400/50
                hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]
                group
              "
            >
              {/* Image Section */}
              <div className="relative h-72 bg-[#070d1a] p-4">

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="
                    object-contain
                    p-4
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                />

              </div>

              {/* Content */}
              <div className="p-6">

                <h3 className="text-white text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-7 min-h-[110px]">
                  {service.desc}
                </p>

                <button className="mt-4 text-cyan-400 font-medium hover:text-purple-400 transition">
                  Learn More →
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}