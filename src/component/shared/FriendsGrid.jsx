import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// ডেটা ফেচ করার ফাংশন
const Apppomise = async function () {
  const res = await fetch('http://localhost:3000/data.json', { cache: 'no-store' });
  const data = await res.json();
  return data.friends;
}

const FriendsGrid = async () => {
  const friends = await Apppomise();

  return (
    <section className="bg-slate-50 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {friends && friends.map((friend) => (
          /* Link যোগ করা হয়েছে আইডি অনুযায়ী রাউটিং এর জন্য */
          <Link href={`/relationship/${friend.id}`} key={friend.id} className="block">
            <div className="cursor-pointer bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:scale-[1.02] hover:shadow-md h-full">
              
              {/* ইমেজ সেকশন */}
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-slate-50 relative">
                <Image 
                  src={friend.image} 
                  fill 
                  alt={friend.name} 
                  className="object-cover" 
                  sizes="80px"
                />
              </div>
              
              {/* টেক্সট সেকশন - এখানে 'friend' ব্যবহার করা হয়েছে */}
              <h3 className="text-xl font-bold text-slate-800">{friend.name}</h3>
              <p className="text-xs text-slate-400 mb-3">{friend.last_contact || friend.time}</p>
              
              {/* স্ট্যাটাস ও ট্যাগ সেকশন */}
              <div className='flex gap-2'>
                <span className={`px-3 py-1 text-white text-[10px] font-bold rounded-full ${friend.statusColor}`}>
                  {friend.status}
                </span>
                
                {friend.tags && friend.tags[0] && (
                  <span className="px-3 py-1 bg-slate-200 text-slate-600 text-[10px] font-bold rounded-full">
                    {friend.tags[0]}
                  </span>
                )}
              </div>
              
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FriendsGrid;