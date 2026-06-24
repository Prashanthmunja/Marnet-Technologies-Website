import {
  ShieldCheck,
  Rocket,
  Lightbulb,
  Headphones,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Rocket size={40} />,
      title: "Innovative Solutions",
      desc: "Modern technology solutions designed to accelerate business growth.",
    },
    {
      icon: <ShieldCheck size={40} />,
      title: "Trusted Expertise",
      desc: "Experienced professionals delivering high-quality digital services.",
    },
    {
      icon: <Lightbulb size={40} />,
      title: "Creative Strategy",
      desc: "Creative thinking combined with data-driven decision making.",
    },
    {
      icon: <Headphones size={40} />,
      title: "Dedicated Support",
      desc: "Continuous support and maintenance for long-term success.",
    },
  ];

  return (
    <section className="py-32 bg-[#050816]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-24">
          <p className="text-cyan-400 uppercase tracking-[6px] text-sm font-semibold">
            WHY CHOOSE US
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-bold text-white">
            Why Businesses Trust
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Marnet Technologies
            </span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-3xl mx-auto">
            We combine creativity, technology, and strategy to deliver
            outstanding results that help businesses succeed.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="
                bg-[#0B1120]
                border border-purple-500/20
                rounded-3xl
                p-8
                text-center
                hover:border-cyan-400/50
                hover:-translate-y-2
                transition-all
                duration-500
              "
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-400 mb-6">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}