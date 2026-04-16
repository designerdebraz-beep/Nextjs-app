'use client';
import React, { useContext } from 'react';
import { HiOutlinePhone } from 'react-icons/hi2';
import { contextProvider } from '../context/Context';

const Call = ({ friends }) => { 
console.log(friends)
const{setData} = useContext(contextProvider)
  // const handleClick = (e) => {
  // //   e.preventDefault(); 
  // //  setData(friends)
  // //   const name = friends?.name || "Someone";
  // //   console.log(`Calling ${name}...`);
  // //   alert(`${name} is calling`);
  // };

  return (
    <button 
      onClick={()=> setData(friends)} 
      type="button"
      className="group flex flex-col items-center gap-3 w-full outline-none focus:ring-2 focus:ring-emerald-500 rounded-2xl"
    >
      <div className="bg-slate-50 w-full aspect-square rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-sm">
        <HiOutlinePhone className="text-2xl" />
      </div>
      <span className="text-[10px] font-bold text-slate-500 group-hover:text-emerald-600 uppercase">
        Call
      </span>
    </button>
  );
};

export default Call;