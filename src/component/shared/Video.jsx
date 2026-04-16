import React from 'react';
import { HiOutlineVideoCamera } from 'react-icons/hi2';

const Video = () => {
    return (
        <button className="group flex flex-col items-center gap-3">
                  <div className="bg-slate-50 w-full aspect-square rounded-2xl flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-all shadow-sm">
                    <HiOutlineVideoCamera className="text-2xl" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 group-hover:text-purple-600 uppercase">Video</span>
                </button>
    );
};

export default Video;