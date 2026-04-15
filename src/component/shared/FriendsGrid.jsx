import React from 'react';
import Image from 'next/image'
const FriendsGrid = () => {
  // Static data based on the uploaded image

const friends = [
  // Row 1
  { name: 'David Kim', time: '62d ago', tags: ['WORK'], status: 'Almost Due', statusColor: 'bg-orange-400', image: 'https://i.pravatar.cc/150?u=david' },
  { name: 'Emma Wilson', time: '62d ago', tags: ['FAMILY'], status: 'Overdue', statusColor: 'bg-red-500', image: 'https://i.pravatar.cc/150?u=emma' },
  { name: 'Lisa Nakamura', time: '62d ago', tags: ['WORK'], status: 'Overdue', statusColor: 'bg-red-500', image: 'https://i.pravatar.cc/150?u=lisa' },
  { name: 'James Wright', time: '62d ago', tags: ['HOBBY', 'TRAVEL'], status: 'Overdue', statusColor: 'bg-red-500', image: 'https://i.pravatar.cc/150?u=james' },
  
  // Row 2
  { name: 'Sarah Chen', time: '45d ago', tags: ['WORK'], status: 'Overdue', statusColor: 'bg-red-500', image: 'https://i.pravatar.cc/150?u=sarah' },
  { name: 'Marcus Jones', time: '30d ago', tags: ['FAMILY'], status: 'On-Track', statusColor: 'bg-emerald-700', image: 'https://i.pravatar.cc/150?u=marcus' },
  { name: 'Elena Rodriguez', time: '12d ago', tags: ['WORK'], status: 'On-Track', statusColor: 'bg-emerald-700', image: 'https://i.pravatar.cc/150?u=elena' },
  { name: 'Liam O’Connor', time: '5d ago', tags: ['HOBBY', 'TRAVEL'], status: 'Almost Due', statusColor: 'bg-orange-400', image: 'https://i.pravatar.cc/150?u=liam' },
  
  // Row 3
  { name: 'Anya Ivanova', time: '18d ago', tags: ['WORK'], status: 'Almost Due', statusColor: 'bg-orange-400', image: 'https://i.pravatar.cc/150?u=anya' },
  { name: 'Omar Al-Farsi', time: '60d ago', tags: ['FAMILY'], status: 'Overdue', statusColor: 'bg-red-500', image: 'https://i.pravatar.cc/150?u=omar' },
  { name: 'Sofia Rossi', time: '2d ago', tags: ['WORK'], status: 'On-Track', statusColor: 'bg-emerald-700', image: 'https://i.pravatar.cc/150?u=sofia' },
  { name: 'Ben Thompson', time: '14d ago', tags: ['HOBBY'], status: 'On-Track', statusColor: 'bg-emerald-700', image: 'https://i.pravatar.cc/150?u=ben' },
];

  return (
    <section className="bg-slate-50 py-12 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto px-18">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">Your Friends</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {friends.map((friend, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md"
            >
              {/* Profile Image */}
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-slate-50">
                <Image src={friend.image} width={20} height={20} alt={friend.name}
                
       className="w-full h-full object-cover" />
              </div>

              {/* Name and Time */}
              <h3 className="text-xl font-bold text-slate-800">{friend.name}</h3>
              <p className="text-xs text-slate-400 mb-3">{friend.time}</p>

              {/* Categories/Tags */}
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {friend.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-emerald-100 text-emerald-600 text-[10px] font-bold rounded-full tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Status Badge */}
              <span className={`px-4 py-1 text-white text-[10px] font-bold rounded-full ${friend.statusColor}`}>
                {friend.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FriendsGrid;