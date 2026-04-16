import React from 'react';
import { HiOutlineChatBubbleLeftEllipsis } from 'react-icons/hi2';

const Text = () => {
    return (
       <button className="group flex flex-col items-center gap-3">
                         <div className="bg-slate-50 w-full aspect-square rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all shadow-sm">
                           <HiOutlineChatBubbleLeftEllipsis className="text-2xl" />
                         </div>
                         <span className="text-[10px] font-bold text-slate-500 group-hover:text-blue-600 uppercase">Text</span>
                       </button>
    );
};

export default Text;