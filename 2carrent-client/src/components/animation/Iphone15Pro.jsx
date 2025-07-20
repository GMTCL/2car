import React from 'react';

const Iphone15Pro = ({ children, className = '' }) => {
  return (
    <div
      className={`relative mx-auto rounded-[2.5rem] shadow-2xl border-4 border-gray-300 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden w-full max-w-xs sm:max-w-sm md:max-w-md h-[70vw] max-h-[700px] min-h-[400px] flex flex-col items-center ${className}`}
      style={{ boxShadow: '0 8px 32px 0 rgba(0,0,0,0.18)' }}
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 sm:w-32 h-5 sm:h-6 bg-black/80 rounded-b-2xl z-10 mt-2"></div>
      {/* Side buttons (right) */}
      <div className="absolute right-0 top-24 w-1 h-10 sm:h-16 bg-gray-400 rounded-l-xl"></div>
      {/* Side buttons (left) */}
      <div className="absolute left-0 top-40 w-1 h-6 sm:h-10 bg-gray-400 rounded-r-xl"></div>
      {/* Screen content */}
      <div className="relative flex-1 w-full h-full overflow-y-auto p-2 sm:p-4" style={{ WebkitOverflowScrolling: 'touch' }}>
        {children}
      </div>
    </div>
  );
};

export default Iphone15Pro; 