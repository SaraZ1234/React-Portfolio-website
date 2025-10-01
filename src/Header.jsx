import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#2C2A34]/90 via-[#37353E]/90 to-[#2C2A34]/90 backdrop-blur-md shadow-lg">
      <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full bg-amber-400 text-[#2C2A34] flex items-center justify-center font-extrabold text-lg shadow-md group-hover:scale-105 transition">
            SJ
          </div>
          <span className="font-semibold text-lg text-gray-100 group-hover:text-amber-300 transition">
            Sarah Javaid
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium text-gray-200">
          <a href="#about" className="hover:text-amber-300 transition">About</a>
          <a href="#projects" className="hover:text-amber-300 transition">Projects</a>
          <a href="#services" className="hover:text-amber-300 transition">Services</a>
          <a href="#skills" className="hover:text-amber-300 transition">Skills</a>
        
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-200 hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-amber-300"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-15 pb-6 bg-[#2C2A34]/95 text-gray-100 backdrop-blur-md animate-fadeIn">
          <a href="#about" className="block py-2 hover:text-amber-300 transition">About</a>
          <a href="#projects" className="block py-2 hover:text-amber-300 transition">Projects</a>
          <a href="#skills" className="block py-2 hover:text-amber-300 transition">Skills</a>
          
        </div>
      )}
    </header>
  );
}
