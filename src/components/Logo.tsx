import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
  className = '',
}) => {
  const isLight = variant === 'light';
  
  // Height & scale configuration
  const scaleMap = {
    sm: { height: 36, subtitleSize: 'text-[9px]' },
    md: { height: 44, subtitleSize: 'text-[10px]' },
    lg: { height: 56, subtitleSize: 'text-[12px]' },
  };

  const currentScale = scaleMap[size];

  return (
    <div className={`flex flex-col select-none ${className}`} id="habitall-brand-logo">
      <div className="flex items-center">
        <svg
          viewBox="0 0 280 64"
          height={currentScale.height}
          className="overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Defs for gradients and shadow */}
          <defs>
            <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="columnGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>

          {/* Roof silhouette projected from the dot of the 'i' over 'TALL' */}
          {/* The dot of the 'I' is at x=108, y=14; the roof angles up from x=100 then crests at x=142 y=3 and descends to x=256 y=15 */}
          <path
            d="M 104 18 L 138 6 L 254 6 L 254 11 L 140 11 L 108 20 Z"
            fill="url(#amberGrad)"
          />
          {/* Dynamic roof peak / chimney apex */}
          <polygon
            points="138,4 148,4 148,8 138,8"
            fill="#F59E0B"
          />

          {/* Dot of the 'i' projecting up into roof line */}
          <rect
            x="104"
            y="11"
            width="8"
            height="8"
            rx="1.5"
            fill="#F59E0B"
          />

          {/* Main Typography for 'HABITA' */}
          <g fill={isLight ? '#FFFFFF' : '#0F172A'}>
            {/* H */}
            <path d="M 12 24 H 19 V 34 H 31 V 24 H 38 V 50 H 31 V 39.5 H 19 V 50 H 12 Z" />
            {/* A */}
            <path d="M 43 50 L 53 24 H 61 L 71 50 H 63.5 L 61.2 44 H 52.8 L 50.5 50 Z M 54.8 38.5 H 59.2 L 57 32 Z" />
            {/* B */}
            <path d="M 75 24 H 88 C 93 24 95.5 26.5 95.5 29.5 C 95.5 32 94 33.5 91.5 34.5 C 94.8 35.5 96.5 37.5 96.5 41 C 96.5 45.5 93 50 87 50 H 75 Z M 82 30 H 87 C 88.5 30 89.5 29 89.5 27.5 C 89.5 26 88.5 25.2 87 25.2 H 82 Z M 82 44.5 H 87.5 C 89.5 44.5 90.5 43.5 90.5 42 C 90.5 40.5 89.5 39.5 87.5 39.5 H 82 Z" />
            {/* I (stem) */}
            <rect x="104.5" y="24" width="7" height="26" rx="1" />
            {/* T */}
            <path d="M 119 24 H 143 V 29.5 H 134 V 50 H 128 V 29.5 H 119 Z" />
            {/* A */}
            <path d="M 148 50 L 158 24 H 166 L 176 50 H 168.5 L 166.2 44 H 157.8 L 155.5 50 Z M 159.8 38.5 H 164.2 L 162 32 Z" />
          </g>

          {/* First Column 'L' (Architectural Structural Pillar 1) */}
          <g id="structural-column-1">
            {/* Pillar Capital (top beam support) */}
            <rect x="181" y="21" width="22" height="3" rx="0.5" fill="#F59E0B" />
            {/* Pillar Shaft */}
            <rect x="183" y="24" width="7.5" height="20" rx="0.5" fill={isLight ? '#F8FAFC' : '#1E293B'} />
            {/* Pillar Foot / Base Plate */}
            <path d="M 183 44 H 202 V 50 H 183 Z" fill={isLight ? '#F8FAFC' : '#0F172A'} />
            {/* Accent architectural fluting */}
            <line x1="187" y1="26" x2="187" y2="42" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Second Column 'L' (Architectural Structural Pillar 2) */}
          <g id="structural-column-2">
            {/* Pillar Capital */}
            <rect x="207" y="21" width="22" height="3" rx="0.5" fill="#F59E0B" />
            {/* Pillar Shaft */}
            <rect x="209" y="24" width="7.5" height="20" rx="0.5" fill={isLight ? '#F8FAFC' : '#1E293B'} />
            {/* Pillar Foot / Base Plate */}
            <path d="M 209 44 H 228 V 50 H 209 Z" fill={isLight ? '#F8FAFC' : '#0F172A'} />
            {/* Accent architectural fluting */}
            <line x1="213" y1="26" x2="213" y2="42" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Foundation Slab Beam (Losa de cimentación estructural debajo de toda la palabra) */}
          <g id="foundation-slab">
            {/* Concrete beam */}
            <rect
              x="10"
              y="54"
              width="220"
              height="5"
              rx="1.5"
              fill="url(#amberGrad)"
            />
            {/* Foundation hatch indicators (simulating reinforced rebar markings) */}
            <line x1="20" y1="55.5" x2="26" y2="57.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
            <line x1="50" y1="55.5" x2="56" y2="57.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
            <line x1="90" y1="55.5" x2="96" y2="57.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
            <line x1="130" y1="55.5" x2="136" y2="57.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
            <line x1="170" y1="55.5" x2="176" y2="57.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
            <line x1="210" y1="55.5" x2="216" y2="57.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
          </g>
        </svg>
      </div>

      {showSubtitle && (
        <div className="flex items-center gap-1.5 pl-2.5 mt-0.5">
          <span
            className={`tracking-[0.26em] uppercase font-semibold ${currentScale.subtitleSize} ${
              isLight ? 'text-stone-300' : 'text-stone-600'
            }`}
          >
            <span className="lowercase italic font-normal tracking-wider mr-1.5">by</span>
            <span className={isLight ? 'text-[#E5C9A3] font-bold' : 'text-[#9C794D] font-bold'}>
              Artemisa
            </span>
          </span>
        </div>
      )}
    </div>
  );
};
