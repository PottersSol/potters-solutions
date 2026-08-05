import React from 'react';

export default function Badge({ children, className = '', theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <span
      className={`text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded inline-block font-semibold ${
        isDark
          ? 'text-white bg-[#182B8C] border border-white/20'
          : 'text-[#2E6BFF] bg-[#F7F9FC] border border-[rgba(24,43,140,0.08)]'
      } ${className}`}
    >
      {children}
    </span>
  );
}


