import React from "react";

export default function Projects() {
  return (
    <section id="projects" className="flex flex-col items-center justify-between bg-gradient-to-r from-[#2C2A34] via-[#37353E] to-[#2C2A34] px-8 md:px-16 py-20 gap-12 relative overflow-hidden">
      
      {/* Heading */}
      <div className="text-center max-w-2xl z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight bg-gradient-to-r from-amber-300 via-white to-amber-400 text-transparent bg-clip-text drop-shadow-lg">
          My Projects
        </h2>
        <p className="mt-4 text-gray-300 text-lg">
          A showcase of my work — blending creativity, clean code, and responsive design.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-4 w-full max-w-6xl">
        
        {/* Project Card */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-white mb-4">AirBnB Website</h3>
          <img
            className="w-full h-56 object-cover rounded-xl shadow-md border border-gray-600"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRLsK__XZ3m720ocwKwCOddPv0VDoSveq_Uw&s"
            alt="AirBnB Website"
          />
        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-white mb-4">Fitness Tracker Website</h3>
          <img
            className="w-full h-56 object-cover rounded-xl shadow-md border border-gray-600"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbCZiLqShbj-Yt6Y2WPRmOK9Jdb-r4mzpKNw&s"
            alt="Fitness Tracker Website"
          />
        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-white mb-4">Portfolio Website</h3>
          <img
            className="w-full h-56 object-cover rounded-xl shadow-md border border-gray-600"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyET4mUqIp0LlL9lg1IlYq67Eun7UxhwLBPw&s"
            alt="Portfolio Website"
          />
        </div>

      </div>
    </section>
  );
}
