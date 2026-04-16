import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HiOutlinePhone, HiOutlineChatBubbleLeftEllipsis, HiOutlineVideoCamera } from "react-icons/hi2";

// আইডি অনুযায়ী নির্দিষ্ট বন্ধুকে খুঁজে বের করার ফাংশন
async function getFriendById(id) {
  try {
    const res = await fetch('http://localhost:3000/data.json', { cache: 'no-store' });
    if (!res.ok) return null;
    
    const data = await res.json();
    
    // URL থেকে আসা id স্ট্রিং থাকে, তাই Number-এ রূপান্তর করে ফিল্টার করা হয়েছে
    return data.friends.find(f => f.id === Number(id));
  } catch (error) {
    console.error("Data fetching error:", error);
    return null;
  }
}

const RelationshipDetail = async ({ params }) => {
  // ১. params একটি Promise, তাই এটিকে await করতে হবে (Next.js 15 আপডেট)
  const resolvedParams = await params;
  const id = resolvedParams.id;

  // ২. আইডি অনুযায়ী ডেটা নিয়ে আসা
  const friend = await getFriendById(id);

  // ৩. বন্ধু পাওয়া না গেলে মেসেজ দেখানো
  if (!friend) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold text-red-500">বন্ধু পাওয়া যায়নি!</h2>
        <Link href="/" className="mt-4 text-blue-500 underline">হোম পেজে ফিরে যান</Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link href="/">
          <button className="mb-6 px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm font-semibold hover:bg-slate-100 transition flex items-center gap-2">
            ← Back to List
          </button>
        </Link>

        {/* main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* profilepic col (Left Side) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-8 text-center shadow-sm border border-slate-100">
             <div className="relative w-32 h-32 mx-auto mb-6">
                <Image
                  src={friend.image || "https://via.placeholder.com/150"} 
                  fill 
                  alt={friend.name} 
                  className="rounded-full object-cover border-4 border-slate-50 shadow-md" 
                />
             </div>
             <h2 className="text-2xl font-bold text-slate-900">{friend.name}</h2>
             <span className={`${friend.statusColor} text-white text-[10px] px-4 py-1 rounded-full uppercase font-bold mt-3 inline-block tracking-wider`}>
                {friend.status}
             </span>
             <div className="mt-6 pt-6 border-t border-slate-50">
                <p className="text-slate-500 text-sm italic">"Last interaction was {friend.last_contact || friend.time}"</p>
             </div>
          </div>

          {/* Right Side Columns */}
          <div className="lg:col-span-8 space-y-8">
            {/* 3 card grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Due Date</p>
                <h3 className="text-xl font-black text-slate-800">{friend.next_due_date}</h3>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Goal</p>
                <h3 className="text-3xl font-black text-slate-800">30</h3>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center flex items-center justify-center">
                <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">On Track</span>
              </div>
            </div>

            {/* Quick Check-In */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-900 text-xl mb-8 border-l-4 border-emerald-400 pl-4">
                Quick Check-In with {friend.name}
              </h4>
              <div className="grid grid-cols-3 gap-6">
                <button className="group flex flex-col items-center gap-3">
                  <div className="bg-slate-50 w-full aspect-square rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-sm">
                    <HiOutlinePhone className="text-2xl" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 group-hover:text-emerald-600 uppercase">Call</span>
                </button>
                <button className="group flex flex-col items-center gap-3">
                  <div className="bg-slate-50 w-full aspect-square rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all shadow-sm">
                    <HiOutlineChatBubbleLeftEllipsis className="text-2xl" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 group-hover:text-blue-600 uppercase">Text</span>
                </button>
                <button className="group flex flex-col items-center gap-3">
                  <div className="bg-slate-50 w-full aspect-square rounded-2xl flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-all shadow-sm">
                    <HiOutlineVideoCamera className="text-2xl" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 group-hover:text-purple-600 uppercase">Video</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RelationshipDetail;