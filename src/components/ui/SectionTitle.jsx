import React from 'react';

export default function SectionTitle({ 
  eyebrow, 
  title, 
  description, 
  align = 'center', 
  theme = 'light' 
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={`w-full max-w-3xl ${isCentered ? 'text-center mx-auto' : 'text-left'} space-y-4`}>
      {eyebrow && (
        <span className={`text-xs font-mono tracking-[0.2em] font-semibold block uppercase ${isDark ? 'text-white/75' : 'text-[#2E6BFF]'}`}>
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-normal leading-tight ${isDark ? 'text-white' : 'text-[#111827]'}`}>
          {title}
        </h2>
      )}
      {description && (
        <p className={`text-base sm:text-lg font-light leading-relaxed max-w-[760px] ${isCentered ? 'mx-auto' : ''} ${isDark ? 'text-white/80' : 'text-[#4A5568]'}`}>
          {description}
        </p>
      )}
    </div>
  );
}


