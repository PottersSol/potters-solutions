import React from 'react';
import { motion } from 'framer-motion';

export default function PrimaryButton({ 
  children, 
  onClick, 
  className = '', 
  type = 'button',
  icon: Icon
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -1 }}
      className={`h-[48px] px-7 bg-[#182B8C] hover:bg-[#10246F] text-white font-semibold text-sm rounded border border-white/20 shadow-sm transition-all duration-200 flex items-center justify-center gap-2 ${className}`}
    >
      {children}
      {Icon && <Icon className="w-4 h-4" />}
    </motion.button>
  );
}


