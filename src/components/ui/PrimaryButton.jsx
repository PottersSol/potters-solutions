import React from 'react';
import { motion } from 'framer-motion';

export default function PrimaryButton({ 
  children, 
  onClick, 
  className = '', 
  type = 'button',
  size = 'md',
  variant = 'brand',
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

  const variantClasses = {
    brand: 'bg-[#2457D6] hover:bg-[#1D4ED8] text-white border border-transparent shadow-sm hover:shadow',
    dark: 'bg-[#07101F] hover:bg-[#0C1628] text-white border border-white/10 shadow-sm',
    white: 'bg-white hover:bg-[#F5F4EF] text-[#111827] border border-slate-200 shadow-sm',
    outline: 'bg-transparent hover:bg-slate-50 text-[#111827] border border-slate-300'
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
      className={`font-semibold rounded-lg transition-all duration-200 inline-flex items-center justify-center select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457D6] focus-visible:ring-offset-2 ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.brand} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />}
    </motion.button>
  );
}
