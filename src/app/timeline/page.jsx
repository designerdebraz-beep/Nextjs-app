import React from 'react';
import { HiOutlineChevronDown, HiOutlinePhone, HiOutlineVideoCamera, HiOutlineChatBubbleLeft } from "react-icons/hi2";
import { FaHandshake } from "react-icons/fa";

const Timeline = () => {
  // Static data based on the uploaded image
  const timelineEvents = [
    { type: 'Meetup', with: 'Tom Baker', date: 'March 29, 2026', icon: <FaHandshake className="text-amber-500" /> },
    { type: 'Text', with: 'Sarah Chen', date: 'March 28, 2026', icon: <HiOutlineChatBubbleLeft className="text-slate-400" /> },
    { type: 'Meetup', with: 'Olivia Martinez', date: 'March 26, 2026', icon: <FaHandshake className="text-amber-500" /> },
    { type: 'Video', with: 'Aisha Patel', date: 'March 23, 2026', icon: <HiOutlineVideoCamera className="text-slate-600" /> },
    { type: 'Meetup', with: 'Sarah Chen', date: 'March 21, 2026', icon: <FaHandshake className="text-amber-500" /> },
    { type: 'Call', with: 'Marcus Johnson', date: 'March 19, 2026', icon: <HiOutlinePhone className="text-slate-700" /> },
    { type: 'Meetup', with: 'Aisha Patel', date: 'March 17, 2026', icon: <FaHandshake className="text-amber-500" /> },
    { type: 'Text', with: 'Olivia Martinez', date: 'March 13, 2026', icon: <HiOutlineChatBubbleLeft className="text-slate-400" /> },
    { type: 'Call', with: 'Lisa Nakamura', date: 'March 11, 2026', icon: <HiOutlinePhone className="text-slate-700" /> },
    { type: 'Call', with: 'Sarah Chen', date: 'March 11, 2026', icon: <HiOutlinePhone className="text-slate-700" /> },
    { type: 'Video', with: 'Marcus Johnson', date: 'March 6, 2026', icon: <HiOutlineVideoCamera className="text-slate-600" /> },
    { type: 'Video', with: 'Ryan O\'Brien', date: 'February 24, 2026', icon: <HiOutlineVideoCamera className="text-slate-600" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Timeline</h1>

        {/* Filter Dropdown */}
        <div className="relative mb-8 w-full max-w-[280px]">
          <button className="w-full flex items-center justify-between bg-white border border-slate-200 rounded-lg px-4 py-2 text-slate-500 text-sm shadow-sm hover:border-slate-300 transition-all">
            Filter timeline
            <HiOutlineChevronDown className="text-slate-400" />
          </button>
        </div>

        {/* Timeline List */}
        <div className="space-y-4">
          {timelineEvents.map((event, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl border border-slate-100 p-5 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Event Icon */}
              <div className="text-2xl w-10 flex justify-center">
                {event.icon}
              </div>

              {/* Event Details */}
              <div className="flex flex-col">
                <p className="text-slate-800 font-medium">
                  <span className="font-bold">{event.type}</span> with {event.with}
                </p>
                <p className="text-slate-400 text-sm">
                  {event.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;