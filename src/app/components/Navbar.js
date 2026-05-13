"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const Navbar = () => {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-500 ease-in-out pointer-events-none ${scrolled ? "pt-6" : "pt-0"}`}>
      <nav
        className={`flex items-center justify-between transition-all duration-500 ease-in-out w-full pointer-events-auto
        ${scrolled
            ? "max-w-5xl px-6 py-2.5 bg-white/95 backdrop-blur-md shadow-lg rounded-full border border-gray-200"
            : "px-6 py-4 bg-white border-b border-gray-100"
          }`}
      >

        {/* LEFT */}
        <div className="flex items-center gap-2 cursor-pointer group shrink-0">
          <img
            src="/icons/logo.webp"
            alt="logo"
            className="w-10 h-10 object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <span className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            tasneem
          </span>
        </div>

        {/* CENTER WRAPPER */}
        <div className="hidden md:flex items-center transition-all duration-500">
          
          {/* Left Travel Image */}
          <div className={`transition-all duration-500 overflow-hidden flex items-center justify-center ${scrolled ? 'w-0 opacity-0' : 'w-12 opacity-100'}`}>
            <img src="/icons/travel.png" alt="travel left" className="w-8 h-8 object-contain shrink-0" />
          </div>

          {/* Center Links (Capsule) */}
          <div className={`flex items-center transition-all duration-500
            ${scrolled 
              ? "bg-white border border-gray-200 shadow-2xl px-6 py-2.5 rounded-full scale-110" 
              : "bg-transparent border-transparent shadow-none px-2 py-1.5"}`}>
            
            <Link href="/" className="group flex items-center gap-2 px-3 py-1 text-black hover:text-blue-600 transition-colors font-medium text-[15px]">
              <img src="/icons/house.png" alt="home" className="w-6 h-6 object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
              <span className="relative pb-1">
                Home
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-blue-600 scale-x-0 origin-center transition-transform duration-300 ease-out group-hover:scale-x-100 rounded-full"></span>
              </span>
            </Link>

            <div className={`w-[1px] h-5 transition-colors duration-300 mx-1 ${scrolled ? "bg-gray-400" : "bg-gray-300/50"}`}></div>

            <Link href="/experiences" className="group flex items-center gap-2 px-3 py-1 text-black hover:text-blue-600 transition-colors font-medium text-[15px]">
              <img src="https://cdn-icons-png.flaticon.com/128/1803/1803494.png" alt="experiences" className="w-6 h-6 object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
              <span className="relative pb-1">
                Experiences
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-blue-600 scale-x-0 origin-center transition-transform duration-300 ease-out group-hover:scale-x-100 rounded-full"></span>
              </span>
            </Link>

            <div className={`w-[1px] h-5 transition-colors duration-300 mx-1 ${scrolled ? "bg-gray-400" : "bg-gray-300/50"}`}></div>

            <Link href="/services" className="group flex items-center gap-2 px-3 py-1 text-black hover:text-blue-600 transition-colors font-medium text-[15px]">
              <img src="/icons/services.png" alt="services" className="w-6 h-6 object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
              <span className="relative pb-1">
                Services
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-blue-600 scale-x-0 origin-center transition-transform duration-300 ease-out group-hover:scale-x-100 rounded-full"></span>
              </span>
            </Link>
          </div>

          {/* Right Travel Image */}
          <div className={`transition-all duration-500 overflow-hidden flex items-center justify-center ${scrolled ? 'w-0 opacity-0' : 'w-12 opacity-100'}`}>
            <img src="/icons/travel.png" alt="travel right" className="w-8 h-8 object-contain shrink-0" />
          </div>

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-3 bg-white border border-gray-200 px-4 py-2 rounded-full shadow-sm cursor-pointer hover:shadow-md transition-all duration-300 hover:border-gray-300">
            <img
              src="/icons/language.svg"
              className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
              alt="Language"
            />
            <div className="h-4 w-[1px] bg-gray-300"></div>
            <img
              src="/icons/list.svg"
              className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
              alt="Menu"
            />
          </div>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;