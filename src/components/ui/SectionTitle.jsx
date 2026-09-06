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
    <div className={`w-full max-w-3xl ${isCentered ? 'text-center mx-auto' : 'text-left'} space-y-3.5`}>
      {eyebrow && (
        <span className={`text-xs font-mono tracking-[0.2em] font-bold block uppercase ${isDark ? 'text-[#93C5FD]' : 'text-[#2457D6]'}`}>
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-[1.18] ${isDark ? 'text-white' : 'text-[#111827]'}`}>
          {title}
        </h2>
      )}
      {description && (
        <p className={`text-sm sm:text-base lg:text-lg font-light leading-relaxed max-w-[760px] ${isCentered ? 'mx-auto' : ''} ${isDark ? 'text-slate-300' : 'text-[#536174]'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
