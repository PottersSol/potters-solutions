import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Truck, CreditCard } from 'lucide-react';

export default function FotatoVisual() {
  return (
    <div className="relative w-full aspect-square max-w-[320px] mx-auto flex items-center justify-center select-none overflow-visible">
      {/* Warm amber radial glow */}
      <div className="absolute inset-0 bg-radial from-amber-500/20 via-orange-950/20 to-transparent rounded-full filter blur-xl pointer-events-none" />

      {/* Orbiting Golden Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-4 rounded-full border border-dashed border-amber-500/30 pointer-events-none"
      />

      {/* Central Mascot with gentle floating animation */}
      <motion.div
        animate={{
          y: [-5, 5, -5],
          rotate: [-1, 1, -1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative z-10 w-44 sm:w-48 h-auto flex items-center justify-center"
      >
        <img
          src="/assets/images/fotato_mascot_transparent.png"
          alt="FOTATO - Digital Commerce Mascot"
          className="w-full h-auto object-contain filter drop-shadow-[0_12px_24px_rgba(245,158,11,0.35)]"
        />

        {/* Speed trail pulse particles */}
        <motion.div
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute right-0 top-1/4 w-8 h-8 rounded-full bg-amber-400/20 filter blur-md pointer-events-none"
        />
      </motion.div>

      {/* Floating Commerce Badges */}
      {/* Badge 1: Quick Commerce */}
      <motion.div
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        className="absolute top-2 left-1 sm:left-2 px-2.5 py-1 rounded-lg bg-[#181528]/90 border border-amber-500/30 backdrop-blur-md shadow-lg flex items-center gap-1.5 z-20"
      >
        <div className="p-1 rounded bg-amber-500/20 text-amber-400">
          <Zap className="w-3 h-3" />
        </div>
        <span className="text-[9.5px] sm:text-[10px] font-bold text-amber-200 whitespace-nowrap">
          10-Min Hyperlocal
        </span>
      </motion.div>

      {/* Badge 2: Multi-Vendor */}
      <motion.div
        animate={{ y: [3, -3, 3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-6 right-1 sm:right-2 px-2.5 py-1 rounded-lg bg-[#181528]/90 border border-amber-500/30 backdrop-blur-md shadow-lg flex items-center gap-1.5 z-20"
      >
        <div className="p-1 rounded bg-amber-500/20 text-amber-400">
          <Truck className="w-3 h-3" />
        </div>
        <span className="text-[9.5px] sm:text-[10px] font-bold text-amber-200 whitespace-nowrap">
          Multi-Vendor Fleet
        </span>
      </motion.div>

      {/* Badge 3: Instant Settlement */}
      <motion.div
        animate={{ y: [-2, 2, -2] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute bottom-1 left-2 sm:left-4 px-2.5 py-1 rounded-lg bg-[#181528]/90 border border-amber-500/30 backdrop-blur-md shadow-lg flex items-center gap-1.5 z-20"
      >
        <div className="p-1 rounded bg-amber-500/20 text-amber-400">
          <CreditCard className="w-3 h-3" />
        </div>
        <span className="text-[9.5px] sm:text-[10px] font-bold text-amber-200 whitespace-nowrap">
          Instant Settlement
        </span>
      </motion.div>
    </div>
  );
}
