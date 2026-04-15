import React from 'react';
import { FaPlus } from "react-icons/fa6";

const Banner = () => {
    return (
        /* - Changed w-1100px to max-w-[1100px] and w-full for responsiveness
           - Added py-10 for mobile and md:py-16 for desktop
        */
        <div className='max-w-[1100px] w-full mx-auto bg-white px-6 py-10 md:py-16 text-center space-y-6 md:space-y-8'>
            
            {/* - text-3xl for mobile, text-4xl/5xl for desktop 
               - leading-tight for better readability on small screens
            */}
            <h2 className='font-bold text-3xl md:text-5xl text-[#1D3C33] leading-tight'>
                Friends to keep close in your life
            </h2>
            
            {/* - Removed <br /> so text wraps naturally on mobile
               - Added max-w-2xl to keep text from getting too wide on desktop
            */}
            <p className='text-slate-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed'>
                Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
            </p>

            {/* - Added hover effects and transition
               - Used flex items-center for better icon alignment
            */}
            <button className='inline-flex items-center gap-2 bg-[#244D3F] hover:bg-[#1a3a2f] text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-md active:scale-95'> 
                <FaPlus />
                Add Friend
            </button>
        </div>
    );
};

export default Banner;