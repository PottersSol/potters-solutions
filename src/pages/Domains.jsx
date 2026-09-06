import React from 'react';
import { motion } from 'framer-motion';
import DomainsComponent from '../components/Domains/Domains';

export default function Domains() {
  return (
    <div className="relative w-full min-h-screen bg-[#FAF9F6] text-[#536174] pt-32 pb-24 overflow-hidden">
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 mb-12">
        <div className="text-left max-w-3xl space-y-4">
          <span className="text-xs font-mono tracking-[0.2em] text-[#2457D6] uppercase font-bold block">
            Domain Verticals
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-[#111827] leading-tight"
          >
            Sectors Engineered for High Reliability
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#536174] font-light leading-relaxed text-base sm:text-lg max-w-2xl"
          >
            We deliver scalable software architecture, cloud platforms, and automated data pipelines across domains where security, compliance, and uptime are non-negotiable.
          </motion.p>
        </div>
      </div>

      {/* The existing Domains component */}
      <DomainsComponent />

    </div>
  );
}
