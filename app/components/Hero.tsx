"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-video1.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050816] via-[#050816]/80 to-transparent"></div>

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[180px] rounded-full" />

      {/* Content */}
      <div className="relative z-10 max-w-[1700px] mx-auto px-8 lg:px-16">

        <div className="flex items-center min-h-[85vh]">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >

            <span className="inline-block px-4 py-2 rounded-full border border-cyan-400 text-cyan-400 text-sm tracking-[3px] mb-6">
              CREATE • PROMOTE • GROW
            </span>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black leading-[1.05] text-white">
              Transforming
              <br />
              Brands Into
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Digital Success
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Stories
              </span>
            </h1>

            <p className="mt-8 text-lg text-slate-300 max-w-xl leading-8">
              Marnet Technologies helps businesses build powerful brands,
              modern websites, digital marketing campaigns and innovative
              technology solutions that drive measurable growth.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">
              <button className="group px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold flex items-center gap-2 hover:scale-105 transition-all duration-300">
                Start Your Project
                <ArrowRight size={18} />
              </button>

              <button className="px-8 py-4 rounded-xl border border-white/20 hover:border-cyan-400 text-white flex items-center gap-2 transition-all duration-300">
                <Play size={18} />
                View Portfolio
              </button>
            </div>

          
          </motion.div>

        </div>

      </div>

    </section>
  );
}