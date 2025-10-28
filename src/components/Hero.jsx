import React from "react";
import {
  ComputersCanvas,
  CoffeeTableCanvas,
  OfficeChairCanvas,
  TvTrolleyCanvas,
} from "./canvas";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden px-4 sm:px-8 py-10 sm:py-16">
      
      {/* 🏬 Title / Branding */}
      <div className="text-center mb-10 sm:mb-16">
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-wide">
          Explore Our 3D Furniture Collection
        </h1>
        <p className="text-gray-400 text-sm sm:text-base md:text-lg mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
          View realistic 3D models of furniture — rotate, zoom, and experience the future of e-commerce visualization.
        </p>
      </div>

      {/* 🪑 Product Display Area */}
      <div className="w-full flex flex-col md:flex-row flex-wrap justify-center items-center gap-10">
        
        {/* 🖥️ Product 1: PC Setup */}
        <div className="w-full md:w-[30%] flex flex-col bg-[#111] rounded-2xl shadow-lg border border-gray-800 overflow-hidden">
          <div className="h-[35vh] sm:h-[45vh] md:h-[60vh]">
            <ComputersCanvas />
          </div>
          <div className="bg-[#141414] p-4 sm:p-6 text-center border-t border-gray-800">
            <h2 className="text-white text-lg sm:text-xl font-semibold mb-1">
              Colliseum Giorgio Setup
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              ₹59,999 | Modern Workspace
            </p>
          </div>
        </div>

        {/* ☕ Product 2: Coffee Table */}
        <div className="w-full md:w-[30%] flex flex-col bg-[#111] rounded-2xl shadow-lg border border-gray-800 overflow-hidden">
          <div className="h-[35vh] sm:h-[45vh] md:h-[60vh]">
            <CoffeeTableCanvas />
          </div>
          <div className="bg-[#141414] p-4 sm:p-6 text-center border-t border-gray-800">
            <h2 className="text-white text-lg sm:text-xl font-semibold mb-1">
              Wayfair Coffee Table
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              ₹9,499 | Wooden Finish
            </p>
          </div>
        </div>

        {/* 🪑 Product 3: Office Chair */}
        <div className="w-full md:w-[30%] flex flex-col bg-[#111] rounded-2xl shadow-lg border border-gray-800 overflow-hidden">
          <div className="h-[35vh] sm:h-[45vh] md:h-[60vh]">
            <OfficeChairCanvas />
          </div>
          <div className="bg-[#141414] p-4 sm:p-6 text-center border-t border-gray-800">
            <h2 className="text-white text-lg sm:text-xl font-semibold mb-1">
              Ergonomic Office Chair
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              ₹14,999 | Comfort & Style
            </p>
          </div>
        </div>

        {/* 📺 Product 4: TV Trolley */}
        <div className="w-full md:w-[30%] flex flex-col bg-[#111] rounded-2xl shadow-lg border border-gray-800 overflow-hidden">
          <div className="h-[35vh] sm:h-[45vh] md:h-[60vh]">
            <TvTrolleyCanvas />
          </div>
          <div className="bg-[#141414] p-4 sm:p-6 text-center border-t border-gray-800">
            <h2 className="text-white text-lg sm:text-xl font-semibold mb-1">
              Modern TV Trolley
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              ₹12,499 | Stylish & Compact
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
