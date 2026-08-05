import React from 'react';
import { motion } from 'framer-motion';

export default function SecondaryButton({ 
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
      className={`h-[48px] px-7 bg-white border border-[#182B8C]/30 text-[#182B8C] hover:bg-[#182B8C]/5 font-semibold text-sm rounded transition-all duration-200 flex items-center justify-center gap-2 ${className}`}
    >
      {children}
      {Icon && <Icon className="w-4 h-4" />}
    </motion.button>
  );
}


