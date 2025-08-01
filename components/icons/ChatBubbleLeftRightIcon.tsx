
import React from 'react';

export const ChatBubbleLeftRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    aria-label="Messages Icon"
    {...props}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.722.372c-1.034.104-1.933-.518-2.32-1.464l-.99-2.475c-.387-.946-1.286-1.55-2.32-1.464l-3.722.372c-1.134-.093-1.98-1.057-1.98-2.193V10.608c0-.97.616-1.813 1.5-2.097L6.75 8.25m.75 12.75l-1.25-1.25a3.375 3.375 0 00-3.182-3.182l-1.25-1.25m2.5 5.5l1.25-1.25a3.375 3.375 0 013.182-3.182l1.25-1.25m-2.5 5.5l1.25-1.25a3.375 3.375 0 003.182-3.182l1.25-1.25M15 8.25l-1.25-1.25a3.375 3.375 0 00-3.182-3.182L9.25 2.5m2.5 5.5l1.25-1.25a3.375 3.375 0 013.182-3.182L17.25 2.5" />
  </svg>
);
