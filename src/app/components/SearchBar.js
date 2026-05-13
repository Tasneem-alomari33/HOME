"use client";
import { useState } from "react";

const SearchBar = () => {
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({ location, date });
  };

  return (
    <div className="w-full flex justify-center px-4">
      <form
        onSubmit={handleSearch}
        className="w-full max-w-4xl bg-white shadow-xl hover:shadow-2xl rounded-full flex flex-col md:flex-row items-center overflow-hidden border border-gray-200 transition-all duration-300 -mt-12 z-20 relative p-2"
      >

        {/* Location Input */}
        <div className="flex-1 flex items-center px-5 py-3 md:py-2 w-full hover:bg-gray-50 rounded-full transition-colors cursor-text">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-400 mr-3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <div className="flex flex-col w-full">
            <span className="text-[11px] font-bold text-gray-800 uppercase tracking-wider mb-0.5">Where</span>
            <input
              type="text"
              placeholder="Search destinations, tours..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full outline-none text-gray-900 bg-transparent text-sm placeholder-gray-400 font-medium"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-10 bg-gray-200 mx-1"></div>

        {/* Date Input */}
        <div className="flex-1 flex items-center px-5 py-3 md:py-2 w-full hover:bg-gray-50 rounded-full transition-colors cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-400 mr-3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
          </svg>
          <div className="flex flex-col w-full relative">
            <span className="text-[11px] font-bold text-gray-800 uppercase tracking-wider mb-0.5">When</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full outline-none text-gray-900 bg-transparent text-sm cursor-pointer font-medium"
            />
          </div>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="bg-[#00aa6c] text-white p-4 md:px-8 md:py-4 rounded-full hover:bg-[#008f5a] transition duration-300 flex items-center justify-center gap-2 mt-2 md:mt-0 w-full md:w-auto ml-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          {/* تظهر الكلمة على الشاشات الصغيرة وتختفي على الكبيرة ليظل الأيقونة فقط كالمحترفين */}
          <span className="font-bold md:hidden text-lg">Search</span>
        </button>

      </form>
    </div>
  );
};

export default SearchBar;
