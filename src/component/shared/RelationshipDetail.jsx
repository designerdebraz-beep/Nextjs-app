import React from 'react';
import Image from 'next/image'
import { HiOutlinePhone, HiOutlineChatBubbleLeftEllipsis, HiOutlineVideoCamera } from "react-icons/hi2";
import { MdOutlineSnooze, MdOutlineArchive, MdOutlineDeleteOutline } from "react-icons/md";

const RelationshipDetail = () => {
  return (
    <div className="bg-slate-50 min-h-screen p-4 md:p-10 font-sans text-slate-800">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Profile & Actions */}
        <div className="lg:col-span-4 space-y-6">
          {/* Main Profile Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
              <Image width={100} height={100}
                src="https://i.pravatar.cc/150?u=emma" 
                alt="Emma Wilson" 
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl font-bold mb-2">Emma Wilson</h2>
            <div className="flex flex-col items-center gap-2 mb-4">
              <span className="bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">Overdue</span>
              <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Family</span>
            </div>
            <p className="text-slate-500 italic text-sm mb-1">"Former colleague, great mentor"</p>
            <p className="text-slate-400 text-xs">Preferred: email</p>
          </div>

          {/* Side Action Buttons */}
          <div className="space-y-3">
            <button className="w-full bg-white border border-slate-200 py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition">
              <MdOutlineSnooze className="text-xl" /> Snooze 2 Weeks
            </button>
            <button className="w-full bg-white border border-slate-200 py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition">
              <MdOutlineArchive className="text-xl" /> Archive
            </button>
            <button className="w-full bg-white border border-slate-200 py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold text-red-500 hover:bg-red-50 transition border-red-100">
              <MdOutlineDeleteOutline className="text-xl" /> Delete
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Stats & Goals */}
        <div className="lg:col-span-8 space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-xl border border-slate-100 text-center shadow-sm">
              <h3 className="text-3xl font-bold text-[#1D3C33]">62</h3>
              <p className="text-slate-400 text-xs mt-1">Days Since Contact</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100 text-center shadow-sm">
              <h3 className="text-3xl font-bold text-[#1D3C33]">30</h3>
              <p className="text-slate-400 text-xs mt-1">Goal (Days)</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100 text-center shadow-sm">
              <h3 className="text-xl font-bold text-[#1D3C33]">Feb 27, 2026</h3>
              <p className="text-slate-400 text-xs mt-1">Next Due</p>
            </div>
          </div>

          {/* Relationship Goal Section */}
          <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm relative">
            <button className="absolute top-6 right-6 text-xs bg-slate-50 text-slate-500 px-3 py-1 rounded border border-slate-200 hover:bg-slate-100">Edit</button>
            <h4 className="text-[#2D4D3D] font-bold text-lg mb-4">Relationship Goal</h4>
            <p className="text-slate-500 text-sm">Connect every <span className="text-slate-900 font-bold">30 days</span></p>
          </div>

          {/* Quick Check-In Section */}
          <div className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm">
            <h4 className="text-[#2D4D3D] font-bold text-lg mb-6">Quick Check-In</h4>
            <div className="grid grid-cols-3 gap-4">
              <button className="flex flex-col items-center gap-2 bg-slate-50 p-6 rounded-xl hover:bg-slate-100 transition border border-transparent hover:border-slate-200">
                <HiOutlinePhone className="text-2xl text-slate-700" />
                <span className="text-xs font-medium">Call</span>
              </button>
              <button className="flex flex-col items-center gap-2 bg-slate-50 p-6 rounded-xl hover:bg-slate-100 transition border border-transparent hover:border-slate-200">
                <HiOutlineChatBubbleLeftEllipsis className="text-2xl text-slate-700" />
                <span className="text-xs font-medium">Text</span>
              </button>
              <button className="flex flex-col items-center gap-2 bg-slate-50 p-6 rounded-xl hover:bg-slate-100 transition border border-transparent hover:border-slate-200">
                <HiOutlineVideoCamera className="text-2xl text-slate-700" />
                <span className="text-xs font-medium">Video</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RelationshipDetail;