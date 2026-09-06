import React from 'react';

export default function Badge({ children, className = '', theme = 'light', variant = 'brand' }) {
  const isDark = theme === 'dark';

  const variantClasses = isDark
    ? {
        brand: 'text-[#93C5FD] bg-[#2457D6]/20 border border-[#2457D6]/40',
        neutral: 'text-[#F8FAFC] bg-white/10 border border-white/15',
        success: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
      }
    : {
        brand: 'text-[#2457D6] bg-[#EFF4FF] border border-[#C7D9FE]',
        neutral: 'text-[#536174] bg-[#F1F2F4] border border-slate-900/[0.07]',
        success: 'text-emerald-700 bg-emerald-50 border border-emerald-200'
      };

  const selectedVariant = variantClasses[variant] || variantClasses.brand;

  return (
    <span
      className={`text-[11px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-md font-semibold inline-flex items-center gap-1.5 select-none ${selectedVariant} ${className}`}
    >
      {children}
    </span>
  );
}
