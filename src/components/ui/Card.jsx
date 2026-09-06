import React from 'react';
import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  theme = 'light',
  hover = true,
  onClick,
  ...props
}) {
  const isDark = theme === 'dark';

  const themeClasses = isDark
    ? 'bg-[#0C1628] border border-white/10 text-white'
    : 'bg-white border border-slate-900/[0.07] text-[#111827] shadow-[0_10px_30px_-6px_rgba(17,24,39,0.04),0_4px_10px_-2px_rgba(17,24,39,0.02)]';

  const hoverAnimation = hover && !onClick
    ? { y: -3 }
    : {};

  return (
    <motion.div
      whileHover={hoverAnimation}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
      className={`rounded-xl transition-all duration-200 ${themeClasses} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
