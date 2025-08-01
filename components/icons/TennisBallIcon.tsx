
import React from 'react';

export const TennisBallIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-label="Tennis Pro Coach Logo"
    {...props}
  >
    <circle cx="12" cy="12" r="10" className="text-lime-400" fill="currentColor" stroke="none" />
    <path
      d="M3.83,6.81C2.5,9.08,2.5,14.92,3.83,17.19"
      stroke="rgba(255,255,255,0.3)"
      strokeLinecap="round"
    />
    <path
      d="M20.17,6.81c1.33,2.27,1.33,8.11,0,10.38"
      stroke="rgba(255,255,255,0.3)"
      strokeLinecap="round"
    />
  </svg>
);
