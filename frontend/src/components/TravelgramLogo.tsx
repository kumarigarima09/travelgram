import React from 'react';

interface TravelgramLogoProps {
  size?: number;
  className?: string;
}

export const TravelgramLogo: React.FC<TravelgramLogoProps> = ({ size = 28, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Travelgram Logo"
    >
      <defs>
        <linearGradient id="tgBrandGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0095F6" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      {/* Rounded squircle badge */}
      <rect width="36" height="36" rx="10" fill="url(#tgBrandGrad)" />
      {/* Subtle thread orbit ring */}
      <circle cx="18" cy="17.5" r="11" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="3 2.5" />
      {/* Location pin + compass needle silhouette */}
      <path
        d="M18 7.5C13.3056 7.5 9.5 11.3056 9.5 16C9.5 21.8 18 29 18 29C18 29 26.5 21.8 26.5 16C26.5 11.3056 22.6944 7.5 18 7.5Z"
        stroke="white"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Compass pointer inside pin */}
      <path
        d="M18 11.8L20.4 17.4L18 16.2L15.6 17.4L18 11.8Z"
        fill="white"
      />
    </svg>
  );
};
