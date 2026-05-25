import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function LopesLogo({ className = "", size = "md" }: LogoProps) {
  // Determine dimensions based on size
  const dimensions = {
    sm: { width: "160px", height: "110px" },
    md: { width: "240px", height: "160px" },
    lg: { width: "320px", height: "220px" },
  }[size];

  return (
    <div 
      className={`relative select-none flex items-center justify-center ${className}`} 
      style={{ width: dimensions.width, height: dimensions.height }}
    >
      <svg
        viewBox="0 0 500 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        {/* === HOUSE ROOFS (CONSTRUCTION) === */}
        {/* Left Roof */}
        <path
          d="M130 150 L190 100 L250 150"
          stroke="#5c381d"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Left Roof bottom line */}
        <path d="M120 155 L260 155" stroke="#5c381d" strokeWidth="3" />
        
        {/* Left Roof Windows */}
        <rect x="175" y="115" width="10" height="15" fill="#5c381d" rx="1" />
        <rect x="175" y="115" width="10" height="7" fill="#fffefb" rx="0.5" />
        <rect x="195" y="115" width="10" height="15" fill="#5c381d" rx="1" />
        <rect x="195" y="115" width="10" height="7" fill="#fffefb" rx="0.5" />

        {/* Right Roof */}
        <path
          d="M250 150 L310 100 L370 150"
          stroke="#5c381d"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right Roof bottom line */}
        <path d="M240 155 L380 155" stroke="#5c381d" strokeWidth="3" />

        {/* Right Roof Windows */}
        <rect x="295" y="115" width="10" height="15" fill="#5c381d" rx="1" />
        <rect x="295" y="115" width="10" height="7" fill="#fffefb" rx="0.5" />
        <rect x="315" y="115" width="10" height="15" fill="#5c381d" rx="1" />
        <rect x="315" y="115" width="10" height="7" fill="#fffefb" rx="0.5" />

        {/* Middle Main Roof (Prominent) */}
        <path
          d="M180 150 L250 90 L320 150"
          stroke="#5a3114"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Middle House Arch Door */}
        <path
          d="M240 155 L240 135 C240 130, 260 130, 260 135 L260 155 Z"
          fill="#5a3114"
        />
        <line x1="250" y1="130" x2="250" y2="155" stroke="#fff" strokeWidth="1.5" />

        {/* === SIDE CHAIRS (FURNITURE) === */}
        {/* Left Armchair */}
        <g id="left-armchair">
          {/* Backrest */}
          <path
            d="M80 120 C80 115, 110 115, 110 120 L110 160 C110 165, 80 165, 80 160 Z"
            fill="#5c381d"
          />
          {/* Main Seat structure */}
          <path d="M68 145 H110 V172 H68 Z" fill="#5c381d" rx="2" />
          {/* Left cushion / arm */}
          <path d="M65 145 C65 140, 75 140, 75 145 L75 170 C75 175, 65 175, 65 170 Z" fill="#4d2f18" />
          {/* Right cushion / arm */}
          <path d="M102 145 C102 140, 112 140, 112 145 L112 170 C112 175, 102 175, 102 170 Z" fill="#4d2f18" />
          {/* Legs */}
          <path d="M70 172 L68 198" stroke="#5c381d" strokeWidth="6" strokeLinecap="round" />
          <path d="M108 172 L110 198" stroke="#5c381d" strokeWidth="6" strokeLinecap="round" />
          {/* Connection Cushion line */}
          <rect x="75" y="160" width="27" height="10" fill="#7d4f2b" rx="2" />
        </g>

        {/* Right Armchair */}
        <g id="right-armchair" transform="translate(322, 0)">
          {/* Backrest */}
          <path
            d="M80 120 C80 115, 110 115, 110 120 L110 160 C110 165, 80 165, 80 160 Z"
            fill="#5c381d"
          />
          {/* Main Seat structure */}
          <path d="M68 145 H110 V172 H68 Z" fill="#5c381d" rx="2" />
          {/* Left cushion / arm */}
          <path d="M65 145 C65 140, 75 140, 75 145 L75 170 C75 175, 65 175, 65 170 Z" fill="#4d2f18" />
          {/* Right cushion / arm */}
          <path d="M102 145 C102 140, 112 140, 112 145 L112 170 C112 175, 102 175, 102 170 Z" fill="#4d2f18" />
          {/* Legs */}
          <path d="M70 172 L68 198" stroke="#5c381d" strokeWidth="6" strokeLinecap="round" />
          <path d="M108 172 L110 198" stroke="#5c381d" strokeWidth="6" strokeLinecap="round" />
          {/* Connection Cushion line */}
          <rect x="75" y="160" width="27" height="10" fill="#7d4f2b" rx="2" />
        </g>

        {/* === BRAND TEXT: LOPES === */}
        <text
          x="250"
          y="238"
          fill="#4a2c14"
          fontFamily="'Inter', 'Arial Black', sans-serif"
          fontWeight="900"
          fontSize="92"
          textAnchor="middle"
          letterSpacing="-1"
        >
          LOPES
        </text>

        {/* === YELLOW CONSTRUCTION HELMET (resting on the 'O' of LOPES) === */}
        {/* Center of 'O' is approximately at X=251, Y=208 (adjusted for the letters layout) */}
        {/* Let's draw the helmet on top of the 'O' at X=220, Y=145 */}
        <g id="builder-helmet" transform="translate(198, 142) scale(0.9)">
          {/* Visor/Brim */}
          <path
            d="M5 45 C15 48, 65 48, 75 42 C80 40, 84 41, 88 44 C92 48, 70 54, 5 45 Z"
            fill="#e09d10"
          />
          {/* Main helmet skull cap */}
          <path
            d="M10 40 C10 12, 70 12, 70 40 Z"
            fill="#fac01b"
          />
          {/* Highlighting on helmet */}
          <path
            d="M15 38 C15 17, 45 15, 60 26"
            stroke="#fff"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.35"
          />
          {/* Ridge/Ridge lines */}
          <path
            d="M40 18 C38 18, 38 41, 40 42 C42 41, 42 18, 40 18 Z"
            fill="#faab12"
          />
          {/* Side ear attachment */}
          <circle cx="68" cy="38" r="4" fill="#d08b0b" />
        </g>

        {/* === SUBTITLE: MÓVEIS E CONSTRUÇÃO === */}
        <text
          x="250"
          y="278"
          fill="#704420"
          fontFamily="'Inter', 'Poppins', sans-serif"
          fontWeight="700"
          fontSize="24"
          textAnchor="middle"
          letterSpacing="1.2"
        >
          Móveis e Construção
        </text>

        {/* Minimal separation line underneath */}
        <line x1="120" y1="298" x2="380" y2="298" stroke="#a47551" strokeWidth="2.5" opacity="0.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
