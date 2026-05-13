import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full flex items-center justify-between px-8 py-4 border-b bg-white shadow-md">

      {/* LEFT - LOGO */}
      <div className="flex items-center gap-2">

        <img
          src="/icons/logo.webp"
          alt="logo"
          style={{ width: "70px", height: "70px" }}
          className="object-contain transition duration-300 hover:scale-110"
        />

        <span className="text-2xl font-bold text-blue-700">
          tasneem
        </span>

      </div>

      {/* CENTER - LINKS */}
{/* CENTER - LINKS */}
<div className="flex items-center gap-6 bg-gray-50 px-6 py-3 rounded-full shadow-sm">

  {/* HOME */}
  <Link
    href="/"
    className="relative
  group
  flex
  items-center
  gap-2
  px-3
  py-2
  rounded-full
  transition-all
  duration-300
  hover:bg-blue-100
  hover:text-blue-900
  hover:scale-105
  hover:-translate-y-1"
  >

    <img
      src="/icons/house.png"
      alt="home"
      style={{ width: "39px", height: "39px" }}
      className="object-contain transition duration-300 group-hover:scale-110"
    />

    <span className="text-blue-700 font-semibold">
      Home
    </span>

    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full"></span>

  </Link>

  {/* EXPERIENCES */}
  <Link
    href="/experiences"
    className="relative
  group
  flex
  items-center
  gap-2
  px-3
  py-2
  rounded-full
  transition-all
  duration-300
  hover:bg-blue-100
  hover:text-blue-900
  hover:scale-105
  hover:-translate-y-1"
  >

    <img
      src="https://cdn-icons-png.flaticon.com/128/1803/1803494.png"
      alt="experiences"
      style={{ width: "39px", height: "39px" }}
      className="object-contain transition duration-300 group-hover:scale-110"
    />

    <span className="text-blue-700 font-semibold">
      Experiences
    </span>

    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full"></span>

  </Link>

  {/* SERVICES */}
  <Link
    href="/services"
    className="relative
  group
  flex
  items-center
  gap-2
  px-3
  py-2
  rounded-full
  transition-all
  duration-300
  hover:bg-blue-100
  hover:text-blue-900
  hover:scale-105
  hover:-translate-y-1"
  >

    <img
      src="/icons/services.png"
      alt="services"
      style={{ width: "39px", height: "39px" }}
      className="object-contain transition duration-300 group-hover:scale-110"
    />

    <span className="text-blue-700 font-semibold">
      Services
    </span>

    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full"></span>

  </Link>

</div>

      {/* RIGHT - MENU */}
      {/* RIGHT - MENU + GLOBE */}
<div className="flex items-center gap-6 bg-gray-50 px-4 py-2 rounded-full shadow-sm cursor-pointer hover:shadow-md transition duration-300">

  {/* GLOBE */}
  <img
    src="/icons/language.svg"
    alt="globe"
    style={{ width: "22px", height: "22px" }}
    className="object-contain transition duration-300 hover:scale-110"
  />

  {/* list */}
  <img
    src="/icons/list.svg"
    alt="menu"
    style={{ width: "24px", height: "24px" }}
    className="object-contain transition duration-300 hover:scale-110"
  />

</div>
 </nav>
  );
};

export default Navbar
//////////////////////////////////////////////////


"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const Navbar = () => {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <nav className="fixed top-0 left-0 z-50 w-full flex items-center justify-between px-8 py-4 border-b bg-white shadow-md">

      {/* LEFT */}
      <div className="flex items-center gap-2 cursor-pointer">

        <img
          src="/icons/logo.webp"
          alt="logo"
          style={{ width: "70px", height: "70px" }}
          className="object-contain hover:scale-110 transition"
        />

        <span className="text-2xl font-bold text-blue-700">
          tasneem
        </span>

      </div>

      {/* CENTER */}
      <div className={`
        flex items-center gap-6 px-8 py-4 rounded-full
        transition-all duration-500
        ${scrolled ? "bg-white border border-gray-200 shadow-xl" : "bg-transparent"}
      `}>

        {/* HOME */}
        <Link href="/" className="flex items-center gap-2 px-4 py-2">
          <img src="/icons/house.png" style={{ width: 39, height: 39 }} />
          <span className="text-blue-700 font-semibold text-lg">Home</span>
        </Link>

        {/* LINE */}
        <div className="h-8 w-[2px] bg-gray-400 rounded-full opacity-70"></div>

        {/* EXPERIENCES */}
        <Link href="/experiences" className="flex items-center gap-2 px-4 py-2">
          <img
            src="https://cdn-icons-png.flaticon.com/128/1803/1803494.png"
            style={{ width: 39, height: 39 }}
          />
          <span className="text-blue-700 font-semibold text-lg">
            Experiences
          </span>
        </Link>

        {/* LINE */}
        <div className="h-8 w-[2px] bg-gray-400 rounded-full opacity-70"></div>

        {/* SERVICES */}
        <Link href="/services" className="flex items-center gap-2 px-4 py-2">
          <img src="/icons/services.png" style={{ width: 39, height: 39 }} />
          <span className="text-blue-700 font-semibold text-lg">
            Services
          </span>
        </Link>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-5 bg-gray-50 px-5 py-3 rounded-full shadow-sm cursor-pointer hover:shadow-lg transition duration-300 hover:-translate-y-1">

        <img
          src="/icons/language.svg"
          style={{ width: 22, height: 22 }}
          className="hover:scale-110 transition"
        />

        <div className="h-5 w-[2px] bg-gray-300 rounded-full"></div>

        <img
          src="/icons/list.svg"
          style={{ width: 24, height: 24 }}
          className="hover:scale-110 transition"
        />

      </div>

    </nav>
  );
};

export default Navbar;