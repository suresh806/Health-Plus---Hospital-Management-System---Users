import React from 'react';

const DeveloperAvatar = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 500 500"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Modern Background with Gradient */}
    <circle cx="250" cy="250" r="250" fill="url(#gradient-bg)" />
    
    {/* Modern Tech Circles Background */}
    <circle cx="150" cy="150" r="100" fill="#4285F4" opacity="0.1" />
    <circle cx="350" cy="350" r="120" fill="#1A73E8" opacity="0.1" />
    
    {/* Character Body */}
    <path
      d="M180 500V320C180 270 220 240 250 240C280 240 320 270 320 320V500"
      fill="#1A73E8"
    />
    
    {/* Modern Jacket */}
    <path
      d="M190 500V330C190 285 220 250 250 250C280 250 310 285 310 330V500"
      fill="#4285F4"
    />
    
    {/* Shirt Collar */}
    <path
      d="M220 280L250 300L280 280"
      stroke="white"
      strokeWidth="4"
    />
    
    {/* Head with Modern Style */}
    <circle cx="250" cy="180" r="70" fill="#FFE0B2" />
    
    {/* Modern Hairstyle */}
    <path
      d="M180 160C180 120 215 90 250 90C285 90 320 120 320 160C320 190 285 210 250 210C215 210 180 190 180 160Z"
      fill="#37474F"
    />
    <path
      d="M190 140C190 110 220 100 250 100C280 100 310 110 310 140"
      stroke="#455A64"
      strokeWidth="4"
    />
    
    {/* Modern Glasses */}
    <rect x="210" y="160" width="30" height="20" rx="10" fill="#ECEFF1" stroke="#455A64" strokeWidth="2" />
    <rect x="260" y="160" width="30" height="20" rx="10" fill="#ECEFF1" stroke="#455A64" strokeWidth="2" />
    <path d="M240 170H260" stroke="#455A64" strokeWidth="2" />
    
    {/* Modern Laptop */}
    <rect x="180" y="340" width="140" height="80" rx="10" fill="#37474F" />
    <rect x="170" y="420" width="160" height="10" rx="5" fill="#455A64" />
    <rect x="190" y="350" width="120" height="60" rx="5" fill="#4285F4" opacity="0.9" />
    
    {/* Code on Screen */}
    <g fill="white" opacity="0.9">
      <text x="200" y="370" fontSize="10">{'<div>'}</text>
      <text x="210" y="385" fontSize="10">{'  <h1>'}</text>
      <text x="220" y="400" fontSize="10">{'  </h1>'}</text>
      <text x="200" y="415" fontSize="10">{'</div>'}</text>
    </g>
    
    {/* Modern Facial Features */}
    <path
      d="M230 190C240 195 260 195 270 190"
      stroke="#37474F"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="225" cy="165" r="2" fill="#37474F" />
    <circle cx="275" cy="165" r="2" fill="#37474F" />
    
    {/* Floating Tech Elements */}
    <g className="floating-elements">
      <circle cx="150" cy="250" r="15" fill="#4285F4" opacity="0.2" />
      <circle cx="350" cy="200" r="20" fill="#1A73E8" opacity="0.2" />
      <circle cx="180" cy="400" r="25" fill="#4285F4" opacity="0.1" />
      <circle cx="320" cy="380" r="15" fill="#1A73E8" opacity="0.1" />
    </g>

    {/* Gradient Definition */}
    <defs>
      <linearGradient id="gradient-bg" x1="0" y1="0" x2="500" y2="500" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E8F0FE" />
        <stop offset="100%" stopColor="#F8FAFF" />
      </linearGradient>
    </defs>
  </svg>
);

export default DeveloperAvatar;