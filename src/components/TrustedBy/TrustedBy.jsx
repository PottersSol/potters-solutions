import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Globe2, ShieldCheck, Headphones, ChevronLeft, ChevronRight, LayoutGrid, Repeat } from 'lucide-react';
import Counter from '../utils/Counter';

const proofMetrics = [
  { 
    icon: Users, 
    value: "250+", 
    label: "Enterprise Deployments", 
    sublabel: "Global Leaders" 
  },
  { 
    icon: Globe2, 
    value: "15+", 
    label: "Global Enterprise Clients", 
    sublabel: "Multi-Region Delivery" 
  },
  { 
    icon: ShieldCheck, 
    value: "99.99%", 
    label: "System Reliability", 
    sublabel: "SLA Guaranteed" 
  },
  { 
    icon: Headphones, 
    value: "24/7", 
    label: "Engineering Support", 
    sublabel: "Follow-The-Sun SRE" 
  }
];
import { clientBrands } from '../../data/brands';

export default function TrustedBy() {
  const [viewMode, setViewMode] = useState('marquee'); // 'marquee' or 'grid'

  return (
    <section id="trust-bar" className="relative w-full z-20 overflow-hidden bg-[#FAF9F6] pb-12">
      
      {/* Top Header / View Toggle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-10 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#2457D6] uppercase font-bold block">
            OUR CLIENTS
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#111827] tracking-tight mt-1">
            Trusted by Leading Global Enterprises
          </h2>
        </div>

        {/* Toggle between Marquee & Grid */}
        <div className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-900/[0.08] shadow-xs">
          <button
            type="button"
            onClick={() => setViewMode('marquee')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'marquee'
                ? 'bg-[#2457D6] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>Ticker</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'grid'
                ? 'bg-[#2457D6] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid (15+)</span>
          </button>
        </div>
      </div>

      {/* 1. VIEW A: 100% FULL SCREEN WIDTH BRAND SCROLLING BANNER */}
      {viewMode === 'marquee' && (
        <div className="w-full bg-white border-y border-slate-900/[0.07] py-6 px-4 sm:px-8 shadow-sm flex items-center gap-4 overflow-hidden relative transition-all duration-300">
          {/* Left Arrow Indicator */}
          <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full text-slate-400 shrink-0 z-10">
            <ChevronLeft className="w-5 h-5" />
          </div>

          {/* Full Viewport Width Infinite Brand Marquee */}
          <div className="relative w-full overflow-hidden flex-1 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <div className="animate-marquee gap-12 sm:gap-16 items-center">
              {/* Duplicated List for seamless infinite loop across full screen */}
              {[...clientBrands, ...clientBrands, ...clientBrands].map((brand, idx) => (
                <div 
                  key={`${brand.id}-${idx}`}
                  className="flex items-center transition-transform duration-200 hover:scale-105 cursor-default select-none shrink-0 px-3"
                  title={`${brand.name} (${brand.category})`}
                >
                  {brand.content}
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow Indicator */}
          <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full text-slate-400 shrink-0 z-10">
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      )}

      {/* 1. VIEW B: AUTHENTIC 5x3 BRAND LOGO CARDS GRID */}
      {viewMode === 'grid' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4 w-full">
            {clientBrands.map((brand) => (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -3, transition: { duration: 0.15 } }}
                className="h-24 sm:h-28 rounded-xl bg-white border border-slate-900/[0.08] shadow-[0_4px_16px_rgba(17,24,39,0.03)] flex items-center justify-center p-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(17,24,39,0.07)] hover:border-[#2457D6]/30"
              >
                {brand.content}
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-slate-500 font-light text-center mt-4">
            15+ enterprise clients across telecom, banking, energy, manufacturing, and technology
          </p>
        </div>
      )}

      {/* 2. SEPARATE GLOSSY METRICS CARD BELOW */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative w-full bg-white/90 backdrop-blur-xl border border-white/80 shadow-[0_16px_36px_-6px_rgba(17,24,39,0.05)] rounded-2xl p-5 sm:p-7 overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-[1px] before:bg-gradient-to-r before:from-transparent before:via-[#2457D6]/35 before:to-transparent"
        >
          {/* Subtle radial inner glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-40 bg-[#2457D6]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-900/[0.07]">
            {proofMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div 
                  key={metric.label} 
                  className={`flex items-center gap-4 text-left ${idx !== 0 ? 'sm:pl-8' : ''} ${idx > 1 ? 'pt-4 sm:pt-0' : ''}`}
                >
                  <div className="p-3 rounded-xl bg-[#2457D6]/10 text-[#2457D6] border border-[#2457D6]/15 shadow-sm shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-[#111827] font-mono leading-none tracking-tight">
                      <Counter value={metric.value} />
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#111827] mt-1.5 leading-snug">
                      {metric.label}
                    </div>
                    <div className="text-[11px] text-[#536174] font-light mt-0.5">
                      {metric.sublabel}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

    </section>
  );
}
