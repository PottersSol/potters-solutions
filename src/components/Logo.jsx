import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * Potters Solutions Logo Component
 * Pixel-perfect vector rendering matching the authentic potterssol.com branding
 * with the signature geometric wireframe frame hanging over the navbar.
 */
export default function Logo({ className = '', variant = 'navbar', isScrolled = false }) {
  if (variant === 'navbar') {
    return (
      <NavLink
        to="/"
        className={`relative z-50 flex items-center group focus:outline-none select-none ${className}`}
        aria-label="Potters Solutions Home"
      >
        <div className="relative h-20 flex items-center overflow-visible">
          {/* Extended overhang at top of page; compact when scrolled */}
          <svg
            viewBox={isScrolled ? "0 0 320 74" : "0 0 320 102"}
            className={`w-auto max-w-none overflow-visible transition-all duration-300 group-hover:scale-[1.01] ${
              isScrolled 
                ? 'h-[54px] sm:h-[58px]' 
                : 'h-[84px] sm:h-[90px] lg:h-[94px] mt-2.5'
            }`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Wireframe box border */}
            <path
              d={isScrolled ? "M 148 18 V 2 H 2 V 72 H 148 V 56" : "M 148 24 V 6 H 2 V 96 H 148 V 76"}
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="square"
              className="drop-shadow-sm transition-colors duration-200 group-hover:stroke-blue-200"
            />

            {/* Brand Title: Potters Solutions Pvt Ltd */}
            <text
              x="16"
              y={isScrolled ? "35" : "42"}
              fill="#FFFFFF"
              fontFamily="'Inter', system-ui, -apple-system, sans-serif"
              fontWeight="700"
              fontSize="17.5"
              letterSpacing="-0.01em"
              className="transition-colors duration-200 group-hover:fill-slate-100"
            >
              Potters Solutions Pvt Ltd
            </text>

            {/* Brand Subtitle: Innovation @ Work */}
            <text
              x="17"
              y={isScrolled ? "52" : "59"}
              fill="#FFFFFF"
              fontFamily="'Inter', system-ui, -apple-system, sans-serif"
              fontWeight="400"
              fontSize="9"
              letterSpacing="0.22em"
              className="opacity-95 font-light"
            >
              I n n o v a t i o n &nbsp;@ &nbsp;W o r k
            </text>
          </svg>
        </div>
      </NavLink>
    );
  }

  // Contained variant for Footer or Modals (height bounded to 44px)
  return (
    <NavLink
      to="/"
      className={`relative z-50 inline-flex items-center group focus:outline-none select-none ${className}`}
      aria-label="Potters Solutions Home"
    >
      <svg
        viewBox="0 0 320 74"
        className="h-10 sm:h-11 w-auto overflow-visible transition-transform duration-200 group-hover:scale-[1.02]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Contained Wireframe box */}
        <path
          d="M 148 18 V 2 H 2 V 72 H 148 V 56"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="square"
        />

        {/* Brand Title */}
        <text
          x="16"
          y="35"
          fill="#FFFFFF"
          fontFamily="'Inter', system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="17.5"
          letterSpacing="-0.01em"
        >
          Potters Solutions Pvt Ltd
        </text>

        {/* Brand Subtitle */}
        <text
          x="17"
          y="52"
          fill="#FFFFFF"
          fontFamily="'Inter', system-ui, -apple-system, sans-serif"
          fontWeight="400"
          fontSize="9"
          letterSpacing="0.22em"
          className="opacity-95 font-light"
        >
          I n n o v a t i o n &nbsp;@ &nbsp;W o r k
        </text>
      </svg>
    </NavLink>
  );
}


