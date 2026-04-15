'use client'
import React, { useState } from 'react';
import { HiOutlineHome, HiOutlineClock } from "react-icons/hi2"; 
import { HiMenu, HiX } from "react-icons/hi"; // Fix applied here
import { IoStatsChartOutline } from "react-icons/io5"; 
import Link from 'next/link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-100 font-sans sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center">
          <h1 className="text-xl md:text-2xl font-bold text-[#1D3C33] tracking-tight">
            Keen<span className="font-semibold text-[#1D3C33]/80">Keeper</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <button className="flex items-center gap-2 bg-[#2D4D3D] text-white px-5 py-2.5 rounded-lg font-medium transition-all hover:bg-[#233d31]">
            <HiOutlineHome className="text-xl" />
            <span className="text-sm">Home</span>
          </button>
          <button className="flex items-center gap-2 text-[#64748b] hover:text-[#1D3C33] px-5 py-2.5 rounded-lg font-medium transition-all">
            <HiOutlineClock className="text-xl" />
        <span className="text-sm">
          <Link href={'/timeline'}>
          Timeline </Link></span> 
          </button>
          <button className="flex items-center gap-2 text-[#64748b] hover:text-[#1D3C33] px-5 py-2.5 rounded-lg font-medium transition-all">
            <IoStatsChartOutline className="text-xl" />
            <span className="text-sm">
              <Link href={'/stats'}> 
              Stats
              </Link>
              </span>
          </button>
        </div>

        {/* Mobile Menu Button - Corrected Icons */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#1D3C33] p-2 focus:outline-none"
          >
            {/* Logic using the fixed icons */}
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2 bg-white border-t border-gray-50">
          <button className="flex items-center gap-3 w-full bg-[#2D4D3D] text-white px-4 py-3 rounded-lg font-medium">
            <HiOutlineHome size={20} /> Home
          </button>
          <button className="flex items-center gap-3 w-full text-[#64748b] px-4 py-3 rounded-lg font-medium">
            <HiOutlineClock size={20} /> Timeline
          </button>
          <button className="flex items-center gap-3 w-full text-[#64748b] px-4 py-3 rounded-lg font-medium">
            <IoStatsChartOutline size={20} /> Stats
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;