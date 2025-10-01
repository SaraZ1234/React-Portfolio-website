import React from "react";

export default function Services() {
  return (
    <section id="services" className="flex flex-col items-center justify-between bg-[#44444E] px-8 md:px-16 py-20 gap-12 relative overflow-hidden">

      <div className="text-center max-w-2xl z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight bg-gradient-to-r from-amber-300 via-white to-amber-400 text-transparent bg-clip-text drop-shadow-lg">
          Services
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-4 w-full max-w-6xl">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">

          <h3 className="text-xl font-bold text-[#F3F2EC] mb-4">Backend Development</h3>
          <img className="w-full h-56 object-cover rounded-xl shadow-xl hover:scale-105 transition-all duration-500 mt-6" src="https://plus.unsplash.com/premium_photo-1663040543387-cb7c78c4f012?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFja2VuZHxlbnwwfHwwfHx8MA%3D%3D" alt="" />

        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">

          <h3 className="text-xl font-bold text-[#D3DAD9] mb-4">Frontend Development</h3>
          <img className="w-full h-56 object-cover rounded-xl shadow-xl hover:scale-105 transition-all duration-500 mt-6" src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmFja2VuZHxlbnwwfHwwfHx8MA%3D%3D" alt="" />

        </div>

        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl hover:shadow-amber-400/40 hover:scale-105 transition-all duration-500">

          <h3 className="text-xl font-bold text-[#F3F2EC] mb-4">App Development</h3>
          <img className="w-full h-56 object-cover rounded-xl shadow-xl hover:scale-105 transition-all duration-500 mt-6" src="https://images.unsplash.com/photo-1614020661498-fef5b2293108?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzZ8fEFwcCUyMERldmVsb3BlcnxlbnwwfHwwfHx8MA%3D%3D" alt="" />

        </div>
      </div>



    </section>
  );
}