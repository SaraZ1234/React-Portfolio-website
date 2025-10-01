import React from "react";

export default function Hero() {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-[#2C2A34] via-[#37353E] to-[#2C2A34] px-8 md:px-16 py-32 gap-2 relative overflow-hidden">

      {/* Text content */}
      <div className="text-center md:text-left max-w-2xl z-10">
        <h2 className="text-5xl sm:text-6xl font-extrabold leading-tight bg-gradient-to-r from-amber-300 via-white to-amber-400 text-transparent bg-clip-text drop-shadow-lg">
          Passionate Web Developer        </h2>
        <p className="mt-6 text-lg text-gray-300 leading-relaxed">
          I’m <span className="font-semibold text-amber-300">Sarah Javaid</span> —
          a BSCS student and passionate web developer dedicated to building
          responsive, user-friendly, and visually stunning digital experiences.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start">
          <button className="px-7 py-3 bg-amber-400 text-gray-900 font-semibold rounded-2xl shadow-lg hover:scale-105 hover:shadow-amber-500/40 transition-all duration-300">
            Get in Touch
          </button>
          <button className="px-7 py-3 border border-gray-400 text-gray-200 font-semibold rounded-2xl hover:bg-gray-800/70 transition-all duration-300">
            View Portfolio
          </button>
        </div>
      </div>

      {/* Profile Image */}
      <div className="relative flex-shrink-0">
        <div className="absolute inset-0 bg-amber-400/20 rounded-3xl blur-2xl animate-pulse"></div>
        <img
          className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl object-cover shadow-2xl border-4 border-gray-700 hover:scale-105 transition-transform duration-500"
          src="https://images.unsplash.com/photo-1551024739-78e9d60c45ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdpcmxzfGVufDB8fDB8fHww"
          alt="Profile"
        />
      </div>
    </section>
  );
}
