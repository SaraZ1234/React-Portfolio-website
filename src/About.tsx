import React from "react";

export default function About() {
  return (
    <section id="about" className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-[#3A3A44] via-[#44444E] to-[#3A3A44] px-8 md:px-16 py-20 gap-2 relative overflow-hidden">
      
      {/* Text Content */}
      <div className="text-center md:text-left max-w-2xl z-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight bg-gradient-to-r from-amber-300 via-white to-amber-400 text-transparent bg-clip-text drop-shadow-lg">
          Web & App Developer
        </h2>
        <p className="mt-6 text-lg text-gray-300 leading-relaxed">
          I specialize in designing and developing <span className="text-amber-300 font-semibold">modern, scalable</span> 
          web and mobile applications. My focus is on performance, clean design, 
          and delivering seamless user experiences that make an impact.
        </p>
      </div>

      {/* Image Section */}
      <div className="relative flex-shrink-0">
        <div className="absolute inset-0 bg-amber-400/20 rounded-3xl blur-2xl animate-pulse"></div>
        <img
          className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl object-cover shadow-2xl border-4 border-gray-700 hover:scale-105 transition-transform duration-500"
          src="https://plus.unsplash.com/premium_photo-1664888035613-a6c75aa15b01?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2VsZiUyMGxvdmV8ZW58MHx8MHx8fDA%3D"
          alt="About"
        />
      </div>
    </section>
  );
}
