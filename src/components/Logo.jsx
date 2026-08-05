import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Logo({ className = '' }) {
  return (
    <NavLink 
      to="/" 
      className={`relative z-50 inline-flex items-center group focus:outline-none select-none -mb-6 sm:-mb-8 lg:-mb-10 pt-1 ${className}`}
      aria-label="Potters Solutions Home"
    >
      <img 
        src="/assets/images/pottar_logo.png" 
        alt="Potters Solutions Pvt Ltd - Innovation @ Work" 
        className="h-16 sm:h-20 lg:h-[95px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] drop-shadow-md"
      />
    </NavLink>
  );
}






