import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const AlgerianLogo: React.FC<LogoProps> = ({ className = '', size = 80 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background Outer Circle */}
      <circle cx="100" cy="100" r="95" fill="url(#bg-gradient)" stroke="#d4af37" strokeWidth="4" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="6 3" />

      {/* Flag Crescent & Star - Centered top style */}
      <path
        d="M100 135 C119.33 135 135 119.33 135 100 C135 83.1856 123.155 69.1417 107.214 65.8458 C117.201 69.9575 124.214 79.7891 124.214 91.2143 C124.214 107.03 111.402 119.843 95.5862 119.843 C88.3516 119.843 81.7454 117.159 76.7027 112.748 C81.5422 125.962 94.1207 135 100 135 Z"
        fill="#d21034"
      />
      <polygon points="104,80 109,92 121,92 111,100 115,112 104,104 93,112 97,100 87,92 99,92" fill="#d21034" />

      {/* Balance Scales of Finance and Auditing */}
      {/* Central Pillar */}
      <rect x="97" y="60" width="6" height="75" rx="3" fill="#d4af37" />
      {/* Support Base */}
      <path d="M80 135 L120 135 L115 142 L85 142 Z" fill="#d4af37" />
      <path d="M90 142 L110 142 L105 147 L95 147 Z" fill="#b89321" />
      {/* Scale Beam */}
      <path d="M60 72 C60 72 80 67 100 67 C120 67 140 72 140 72 L140 77 L60 77 Z" fill="#b89321" />
      <circle cx="100" cy="67" r="5" fill="#d4af37" />

      {/* Left Plate (Equilibrium) */}
      <line x1="68" y1="76" x2="52" y2="105" stroke="#b89321" strokeWidth="1.5" />
      <line x1="68" y1="76" x2="84" y2="105" stroke="#b89321" strokeWidth="1.5" />
      <path d="M48 105 C48 112 88 112 88 105 Z" fill="#d4af37" stroke="#b89321" strokeWidth="1" />

      {/* Right Plate (Equilibrium) */}
      <line x1="132" y1="76" x2="116" y2="105" stroke="#b89321" strokeWidth="1.5" />
      <line x1="132" y1="76" x2="148" y2="105" stroke="#b89321" strokeWidth="1.5" />
      <path d="M112 105 C112 112 152 112 152 105 Z" fill="#d4af37" stroke="#b89321" strokeWidth="1" />

      {/* Algerian National Emblem Laurel Leaves */}
      <path d="M35 130 C35 150 65 170 100 170" stroke="#008542" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M165 130 C165 150 135 170 100 170" stroke="#008542" strokeWidth="3.5" strokeLinecap="round" />
      
      {/* Text Inside Circular Rim */}
      <path id="textPath-top" d="M 28,100 A 72,72 0 0,1 172,100" fill="none" />
      <path id="textPath-bottom" d="M 172,100 A 72,72 0 0,1 28,100" fill="none" />

      {/* Gradients */}
      <defs>
        <radialGradient id="bg-gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fbfbf9" />
          <stop offset="100%" stopColor="#f3f4f0" />
        </radialGradient>
      </defs>
    </svg>
  );
};
export default AlgerianLogo;
