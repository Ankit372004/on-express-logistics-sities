import React from 'react';

const Logo = ({ size = 40, showText = false, textColor = 'var(--text-primary)' }) => {
  return (
    <div className="on-express-logo-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Gradients for premium 3D look */}
          <linearGradient id="blueO" x1="30" y1="20" x2="90" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#003B95" />
            <stop offset="60%" stopColor="#0057D9" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id="orangeSwoosh" x1="20" y1="80" x2="100" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF8A00" />
            <stop offset="100%" stopColor="#FF5C00" />
          </linearGradient>
          <linearGradient id="blueWing" x1="10" y1="20" x2="50" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0057D9" />
            <stop offset="100%" stopColor="#002C73" />
          </linearGradient>
          <filter id="logoShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#001B47" floodOpacity="0.15" />
          </filter>
        </defs>

        <g filter="url(#logoShadow)">
          {/* 1. STYLIZED 'O' */}
          <path
            d="M 60,18 C 76.5,18 90,32 90,58 C 90,84 76.5,98 60,98 C 43.5,98 30,84 30,58 C 30,32 43.5,18 60,18 Z 
               M 60,32 C 49,32 44.5,42 44.5,58 C 44.5,74 49,84 60,84 C 71,84 75.5,74 75.5,58 C 75.5,42 71,32 60,32 Z"
            fill="url(#blueO)"
            fillRule="evenodd"
          />

          {/* 2. LEFT WING */}
          {/* Top Feather */}
          <path
            d="M 45,45 C 32,38 20,24 15,14 C 20,26 34,38 46,41 Z"
            fill="url(#blueWing)"
          />
          {/* Middle Feather */}
          <path
            d="M 43,54 C 28,48 18,36 15,24 C 20,34 32,46 44,48 Z"
            fill="url(#blueWing)"
          />
          {/* Bottom Feather */}
          <path
            d="M 43,65 C 26,60 18,48 17,37 C 21,46 32,56 43,58 Z"
            fill="url(#blueWing)"
          />

          {/* 3. ORANGE SWOOSH ARROW */}
          <path
            d="M 22,76 C 18,88 34,96 48,96 C 70,96 88,74 100,42"
            fill="none"
            stroke="url(#orangeSwoosh)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Arrow Head */}
          <path
            d="M 96,44 L 105,30 L 108,46 L 96,44 Z"
            fill="url(#orangeSwoosh)"
          />
        </g>
      </svg>
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
          <span style={{ fontWeight: '800', fontSize: '1.25rem', color: textColor, letterSpacing: '-0.5px' }}>
            ON <span style={{ color: 'var(--primary)' }}>EXPRESS</span>
          </span>
          <span style={{ fontWeight: '700', fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '2px', textTransform: 'uppercase' }}>
            Logistics
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
