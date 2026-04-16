'use client'
import React, { useState } from 'react';
import { HiOutlineHome, HiOutlineClock } from "react-icons/hi2"; 
import { HiMenu, HiX } from "react-icons/hi"; 
import { IoStatsChartOutline } from "react-icons/io5"; 
import Link from 'next/link';
import { usePathname } from 'next/navigation'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname(); 

  
  const navItems = [
    { name: 'Home', href: '/', icon: <HiOutlineHome className="text-xl" /> },
    { name: 'Timeline', href: '/timeline', icon: <HiOutlineClock className="text-xl" /> },
    { name: 'Stats', href: '/stats', icon: <IoStatsChartOutline className="text-xl" /> },
  ];

  return (
    <nav className="w-full bg-white border-b border-gray-100 font-sans sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center">
          <Link href="/">
            <h1 className="text-xl md:text-2xl font-bold text-[#1D3C33] tracking-tight cursor-pointer">
              Keen<span className="font-semibold text-[#1D3C33]/80">Keeper</span>
            </h1>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all cursor-pointer
                  ${isActive 
                    ? 'bg-[#2D4D3D] text-white' 
                    : 'text-[#64748b] hover:text-[#1D3C33] hover:bg-gray-50'
                  }`}>
                  {item.icon}
                  <span className="text-sm">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#1D3C33] p-2 focus:outline-none"
          >
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2 bg-white border-t border-gray-50">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                <div className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg font-medium transition-all
                  ${isActive 
                    ? 'bg-[#2D4D3D] text-white' 
                    : 'text-[#64748b] hover:bg-gray-50'
                  }`}>
                  {item.icon}
                  <span>{item.name}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;