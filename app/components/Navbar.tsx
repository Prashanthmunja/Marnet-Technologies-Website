"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-[#050816]/80 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-24">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 flex items-center justify-center font-bold text-xl">
              M
            </div>

            <div>
              <h1 className="text-white text-2xl font-bold">
                MARNET
              </h1>

              <p className="text-xs text-gray-400 tracking-[4px]">
                TECHNOLOGIES
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8 text-white">
            <Link
              href="/"
              className="text-cyan-400 border-b-2 border-cyan-400 pb-1"
            >
              Home
            </Link>

            <Link href="#">Services</Link>

            <Link href="#">Portfolio</Link>

            <Link href="#">About Us</Link>

            <Link href="#">Industries</Link>

            <Link href="#">Blog</Link>

            <Link href="#">Contact</Link>
          </nav>

          {/* Right Button */}
          <div className="hidden lg:block">
            <button
              className="
              px-6
              py-3
              rounded-xl
              bg-gradient-to-r
              from-cyan-500
              to-purple-600
              text-white
              font-semibold
              hover:scale-105
              transition-all
              duration-300
              shadow-lg
              shadow-cyan-500/20
              "
            >
              Let's Talk →
            </button>
          </div>

          {/* Mobile Menu */}
          <button className="lg:hidden text-white">
            <Menu size={28} />
          </button>

        </div>
      </div>
    </motion.header>
  );
}