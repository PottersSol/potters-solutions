import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ 
  children, 
  className = '', 
  hoverLift = true,
  onClick
}) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hoverLift ? { y: -6 } : {}}
      className={`group bg-white border border-[rgba(24,43,140,0.08)] rounded-[16px] p-8 shadow-[0_8px_24px_rgba(24,43,140,0.08)] hover:border-[#2E6BFF] hover:shadow-[0_8px_24px_rgba(24,43,140,0.12)] transition-all duration-250 ${className} ${onClick ? 'cursor-pointer' : ''}`}
    >
      {children}
    </motion.div>
  );
}
