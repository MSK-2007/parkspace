import React from 'react';

const Logo = ({ size = 'default', showSubtitle = true, className = '' }) => {
  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  const iconDimension = isSmall ? 'w-8 h-8' : isLarge ? 'w-14 h-14' : 'w-10 h-10';
  const titleSize = isSmall ? 'text-lg' : isLarge ? 'text-2xl sm:text-3xl' : 'text-xl';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Parking Sphere SVG Emblem */}
      <div className={`relative ${iconDimension} flex-shrink-0 group`}>
        <div className="absolute inset-0 bg-emerald-500/25 rounded-xl blur-md group-hover:bg-emerald-400/40 transition-all duration-300" />
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full drop-shadow-md"
        >
          {/* Outer Radar Rings */}
          <circle cx="24" cy="24" r="22" className="fill-navy-900 stroke-emerald-500/80" strokeWidth="2" />
          <circle cx="24" cy="24" r="16" className="fill-navy-850 stroke-emerald-400/30" strokeWidth="1.5" strokeDasharray="3 3" />
          
          {/* AI Satellite Nodes */}
          <circle cx="24" cy="4" r="2.5" className="fill-emerald-400 animate-pulse" />
          <circle cx="43" cy="24" r="2" className="fill-emerald-300" opacity="0.8" />
          <circle cx="10" cy="38" r="1.8" className="fill-emerald-400" opacity="0.6" />
          
          {/* Parking 'P' Symbol with emerald gradient */}
          <path
            d="M18 33V15H26.5C29.5376 15 32 17.4624 32 20.5C32 23.5376 29.5376 26 26.5 26H22.5V33H18Z"
            fill="url(#logoGradient)"
          />
          <path
            d="M22.5 19V22H26C26.8284 22 27.5 21.3284 27.5 20.5C27.5 19.6716 26.8284 19 26 19H22.5Z"
            fill="#070b14"
          />
          
          <defs>
            <linearGradient id="logoGradient" x1="18" y1="15" x2="32" y2="33" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34d399" />
              <stop offset="1" stopColor="#059669" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-extrabold tracking-tight text-white ${titleSize}`}>
            Park<span className="text-emerald-400">Sphere</span>
          </span>
          <span className="px-1.5 py-0.5 text-[9px] font-semibold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
            AI
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[10px] tracking-wide text-slate-400 uppercase font-medium mt-1">
            Smart Parking & Guidance
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;
