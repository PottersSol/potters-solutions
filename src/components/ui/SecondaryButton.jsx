import React from 'react';
import { motion } from 'framer-motion';

export default function SecondaryButton({ 
  children, 
  onClick, 
  className = '', 
  type = 'button',
  theme = 'light',
  size = 'md',
  disabled = false,
  icon: Icon,
  iconPosition = 'right',
  ariaLabel,
  ...props
}) {
  const sizeClasses = {
    sm: 'h-9 px-4 text-xs gap-1.5',
    md: 'h-11 px-6 text-sm gap-2',
    lg: 'h-12 px-8 text-sm gap-2.5'
  };

  const themeClasses = {
    light: 'bg-white border border-slate-200 text-[#0F172A] hover:bg-slate-50 hover:border-slate-300 shadow-sm',
    dark: 'bg-transparent border border-white/20 text-white hover:bg-white/10 hover:border-white/40'
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled ? {} : { y: -1 }}
      whileTap={disabled ? {} : { y: 0 }}
      transition={{ duration: 0.15 }}
      className={`font-semibold rounded-md transition-all duration-200 inline-flex items-center justify-center select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${sizeClasses[size] || sizeClasses.md} ${themeClasses[theme] || themeClasses.light} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </motion.button>
  );
}
