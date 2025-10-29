import React from 'react';

const DemoImage: React.FC = () => {
  return (
    <div className="py-12 md:py-20">
      <div className="max-w-6xl mx-auto bg-eburon-gray-dark border border-eburon-gray-medium rounded-xl p-4 md:p-8">
        <div className="aspect-w-16 aspect-h-9 bg-eburon-black rounded-lg overflow-hidden relative group">
          <svg className="w-full h-full text-eburon-gray-medium" fill="currentColor" viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg">
            <rect width="160" height="90" fill="#111111" />
            <g opacity="0.2">
              <circle cx="80" cy="45" r="30" stroke="#00FFFF" strokeWidth="1" fill="none" />
              <circle cx="80" cy="45" r="20" stroke="#00FFFF" strokeWidth="1" fill="none" />
              <line x1="80" y1="15" x2="80" y2="75" stroke="#00FFFF" strokeWidth="0.5" />
              <line x1="50" y1="45" x2="110" y2="45" stroke="#00FFFF" strokeWidth="0.5" />
            </g>
            <path d="M75 40 L85 45 L75 50" stroke="#00FFFF" strokeWidth="2" fill="none" />
            <text x="80" y="55" fontFamily="sans-serif" fontSize="4" fill="#FFFFFF" textAnchor="middle" dy="5">LIVE DEMO</text>
          </svg>
           <a href="#demo" className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer">
            <span className="text-white text-2xl font-bold border-2 border-white rounded-full px-8 py-4">Try Interactive Demo</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default DemoImage;