import React from 'react';

const StatsSection = () => {
  const statsData = [
    { value: '10', label: 'Total Friends' },
    { value: '3', label: 'On Track' },
    { value: '6', label: 'Need Attention' },
    { value: '12', label: 'Interactions This Month' },
  ];

  return (
    /* - Changed w-[1100] to max-w-[1100px] and w-full for true responsiveness
       - Added px-4 for smaller gutters on mobile
    */
    <section className="py-10 md:py-16 px-4 md:px-6 bg-[#F8FAFC]">
      <div className="max-w-[1100px] mx-auto">
        {/* - grid-cols-1: Single column on mobile
           - sm:grid-cols-2: Two columns on tablets
           - lg:grid-cols-4: Four columns on desktops
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {statsData.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              {/* Responsive text size for numbers */}
              <h3 className="text-3xl md:text-4xl font-bold text-[#1D3C33] mb-2 md:mb-3">
                {stat.value}
              </h3>
              
              {/* Responsive text size for labels */}
              <p className="text-[#64748B] text-sm md:text-base font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;