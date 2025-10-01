import React from "react";

export default function Footer({ companyName = "Sarah Javaid", year = new Date().getFullYear() }) {
  return (
    <footer className="bg-[#222222] text-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand + short intro */}
          <div className="flex-1 min-w-0">
            <a href="#home" className="inline-flex items-center gap-3" aria-label={`${companyName} home`}>
              <svg className="w-10 h-10 rounded-md bg-indigo-600 p-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M3 12h18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 3v18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xl font-bold tracking-tight">{companyName}</span>
            </a>

            <p className="mt-4 text-gray-400 text-sm max-w-md">
              A BSCS student passionate about Web Development, React, SEO & Content Writing. I create impactful digital experiences and write optimized content that ranks.
            </p>

            {/* Social links */}
            {/* <div className="mt-6 flex space-x-3" aria-hidden>
              <a href="#" className="flex items-center justify-center w-9 h-9 rounded-md bg-gray-800 hover:bg-gray-700 transition" aria-label="GitHub">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="#" className="flex items-center justify-center w-9 h-9 rounded-md bg-gray-800 hover:bg-gray-700 transition" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" className="flex items-center justify-center w-9 h-9 rounded-md bg-gray-800 hover:bg-gray-700 transition" aria-label="Twitter">
                <i className="fa-brands fa-twitter"></i>
              </a>
            </div> */}
          </div>

          {/* Quick links + contact */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold tracking-wide uppercase text-gray-300">Quick links</h3>
              <ul className="mt-4 space-y-2 text-gray-400 text-sm">
                <li><a href="#about" className="hover:underline">About</a></li>
                <li><a href="#projects" className="hover:underline">Portfolio</a></li>
                <li><a href="#services" className="hover:underline">Services</a></li>
                <li><a href="#contact" className="hover:underline">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-wide uppercase text-gray-300">Let’s Connect</h3>
              <p className="mt-3 text-gray-400 text-sm">Open to collaborations, internships, and freelance opportunities. Drop a message anytime!</p>
              <a href="#contact" className="inline-block mt-4 px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 transition font-medium text-sm">
                Contact Me
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-gray-800 pt-6 text-sm text-gray-500 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p>© {year} {companyName}. Built with ❤️ using React & Tailwind CSS.</p>
          <p>
            <a href="#privacy" className="hover:underline">Privacy</a> · <a href="#terms" className="hover:underline">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
