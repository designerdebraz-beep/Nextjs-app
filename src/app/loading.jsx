import React from 'react';

const loading = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-100 space-y-4">
            <p className="text-slate-500 font-medium animate-pulse"> Loading....</p>
        </div>
    );
};

export default loading;
