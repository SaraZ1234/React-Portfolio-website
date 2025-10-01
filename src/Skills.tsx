import React from "react";

export default function Skills() {
  return (
    <section id="skills" className="flex flex-col items-center justify-around bg-gradient-to-r from-[#2C2A34] via-[#37353E] to-[#2C2A34] px-8 md:px-16 py-20 gap-12 relative overflow-hidden">

      {/* Heading */}
      <div className="text-center max-w-2xl z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight bg-gradient-to-r from-amber-300 via-white to-amber-400 text-transparent bg-clip-text drop-shadow-lg">
          Skills
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-4 w-full max-w-6xl">

        {/* NodeJS */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-gray-200 mb-5">NodeJS</h3>
          <img
            className="w-full h-35 object-contain rounded-xl"
            src="https://nodejs.org/static/images/logo.svg"
            alt="NodeJS"
          />
        </div>

        {/* ReactJS */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-gray-200 mb-5">ReactJS</h3>
          <img
            className="w-full h-35 object-contain rounded-xl"
            src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
            alt="ReactJS"
          />
        </div>

        {/* TailwindCSS */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-gray-200 mb-4">TailwindCSS</h3>
          <img
            className="w-full h-40 object-contain rounded-xl"
            src="https://raw.githubusercontent.com/tailwindlabs/tailwindcss/master/.github/logo-light.svg"
            alt="TailwindCSS"
          />

        </div>

        {/* ExpressJS */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-gray-200 mb-5">ExpressJS</h3>
          <img
            className="w-full h-35 object-contain rounded-xl bg-white p-4"
            src="https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png"
            alt="ExpressJS"
          />
        </div>

        {/* MongoDB */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-gray-200 mb-4">MongoDB</h3>
          <img
            className="w-full h-40 object-contain rounded-xl"
            src="https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg"
            alt="MongoDB"
          />
        </div>

        {/* Flutter */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-gray-200 mb-5">Flutter</h3>
          <img
            className="w-full h-35 object-contain rounded-xl"
            src="https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png"
            alt="Flutter"
          />
        </div>

        {/* Q&A Testing */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-2xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">
          <h3 className="text-xl font-bold text-gray-200 mb-4">Q&A Testing</h3>
          <img
            className="w-full h-40 object-contain rounded-xl"
            src="https://cdn-icons-png.flaticon.com/512/2906/2906274.png"
            alt="QA Testing"
          />
        </div>
      </div>
    </section>
  );
}
