export default function About() {
  return (
    <section className="py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* Left Side */}
          <div className="relative">

            <div className="absolute -top-8 -left-8 w-full h-full rounded-[40px] bg-gradient-to-r from-blue-600 to-purple-600"></div>

            <div className="relative overflow-hidden rounded-[40px] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
                alt="Marnet Technologies"
                className="w-full h-[650px] object-cover hover:scale-105 transition duration-700"
              />
            </div>

          </div>

          {/* Right Side */}
          <div>

            <span className="text-blue-600 uppercase tracking-[5px] font-bold">
              About Marnet
            </span>

            <h2 className="mt-4 text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Driving Digital
              <br />
              Innovation For
              <br />
              Modern Businesses
            </h2>

            <p className="mt-8 text-xl text-slate-600 leading-relaxed">
              Marnet Technologies delivers cutting-edge software
              solutions, enterprise applications, branding,
              digital marketing, cloud transformation and
              technology consulting services.
            </p>

            <p className="mt-6 text-lg text-slate-500 leading-relaxed">
              We help businesses accelerate growth through
              innovation, automation and digital transformation.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-12">

              <div className="bg-white shadow-xl rounded-3xl p-6 text-center">
                <h3 className="text-4xl font-extrabold text-blue-600">
                  150+
                </h3>
                <p className="text-slate-600 mt-2">
                  Projects Delivered
                </p>
              </div>

              <div className="bg-white shadow-xl rounded-3xl p-6 text-center">
                <h3 className="text-4xl font-extrabold text-purple-600">
                  50+
                </h3>
                <p className="text-slate-600 mt-2">
                  Happy Clients
                </p>
              </div>

              <div className="bg-white shadow-xl rounded-3xl p-6 text-center">
                <h3 className="text-4xl font-extrabold text-cyan-600">
                  20+
                </h3>
                <p className="text-slate-600 mt-2">
                  Experts
                </p>
              </div>

              <div className="bg-white shadow-xl rounded-3xl p-6 text-center">
                <h3 className="text-4xl font-extrabold text-green-600">
                  99%
                </h3>
                <p className="text-slate-600 mt-2">
                  Client Satisfaction
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}