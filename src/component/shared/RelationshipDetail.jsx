import Call from '@/component/shared/Call';
import React from 'react';
import Image from 'next/image';
import Text from './Text';
import Video from './Video';


const Apppomise = async function () {
  const res = await fetch('http://localhost:3000/data.json', { cache: 'no-store' });
  const data = await res.json();
  console.log(data.friends)
  return data.friends; 
}

const RelationshipDetail = async ({ params }) => {
  const allFriends = await Apppomise();
  const resolvedParams = await params;
  const id = resolvedParams.id;

 
  const friend = allFriends.find(f => f.id === Number(id));


  if (!friend) return <div className="p-10 text-center">Loading or Data not found...</div>;

  return (
    <div className="bg-slate-50 min-h-screen p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <button className="mb-6 px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm font-semibold hover:bg-slate-100 transition">
          ← Back to List
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Profile Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-8 text-center shadow-sm border border-slate-100">
             <div className="relative w-32 h-32 mx-auto mb-6">
                <Image
                  src={friend.image || "https://via.placeholder.com/150"} 
                  fill 
                  alt={friend.name} 
                  priority
                  className="rounded-full object-cover border-4 border-slate-50 shadow-md" 
                />
             </div>
             <h2 className="text-2xl font-bold text-slate-900">{friend.name}</h2>
             <span className={`${friend.statusColor} text-white text-[10px] px-4 py-1 rounded-full uppercase font-bold mt-3 inline-block tracking-wider`}>
                {friend.status}
             </span>
             <div className="mt-6 pt-6 border-t border-slate-50">
                <p className="text-slate-500 text-sm italic">"Last interaction was {friend.time}"</p>
             </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Days Since</p>
                <h3 className="text-3xl font-black text-slate-800">{friend.next_due_date}</h3>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Goal</p>
                <h3 className="text-3xl font-black text-slate-800">30</h3>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center flex items-center justify-center">
                <span className="text-emerald-600 font-bold text-lg uppercase tracking-widest">{friend.next_due_date}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-900 text-xl mb-8 border-l-4 border-emerald-400 pl-4">
                Quick Check-In with {friend.name}
              </h4>
              <div className="grid grid-cols-3 gap-6">
                {/* এখানে friends এর বদলে friend (Single Object) পাঠানো হচ্ছে */}
                <Call friends={friend} />
                <Text friends={friend} />
                <Video friends={friend} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelationshipDetail;