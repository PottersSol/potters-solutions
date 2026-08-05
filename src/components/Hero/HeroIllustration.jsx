import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Zap, Activity, Cloud, Server, Database, Code2 } from 'lucide-react';

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[540px] aspect-[4/3.8] flex items-center justify-center select-none">
      
      {/* Background Soft Glow Radial */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#182B8C]/40 via-[#2E6BFF]/30 to-blue-500/20 rounded-3xl blur-2xl pointer-events-none" />

      {/* Main Glassmorphic Container Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full h-full bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between p-4 sm:p-6"
      >
        {/* Header Bar of the Mockup Dashboard */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-[11px] font-mono text-slate-400 ml-2 font-semibold">Potters Solutions OS v4.2</span>
          </div>

          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            LIVE NODE: 99.999% Uptime
          </div>
        </div>

        {/* Center Display: Generated 3D High-Tech Architecture Visualization */}
        <div className="relative flex-1 my-3 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center group">
          <img
            src="/assets/images/hero_architecture.png"
            alt="Potters Solutions Enterprise Architecture"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Floating Glassmorphic Overlay Cards */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-md border border-slate-800 rounded-xl p-3 shadow-xl flex items-center gap-3 text-left"
          >
            <div className="p-2 rounded-lg bg-[#2E6BFF]/20 text-[#2E6BFF]">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-slate-400">AI Kernel Processing</div>
              <div className="text-xs font-bold text-white font-mono">1.42 M req/sec</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-4 right-4 bg-slate-950/85 backdrop-blur-md border border-slate-800 rounded-xl p-3 shadow-xl flex items-center gap-3 text-left"
          >
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-slate-400 font-semibold">Zero-Trust Shield</div>
              <div className="text-xs font-bold text-white font-mono">ISO 27001 Active</div>
            </div>
          </motion.div>
        </div>

        {/* Footer Metrics Row */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-slate-900/80 border border-slate-800/80 p-2.5 rounded-xl text-left">
            <span className="text-[9px] font-mono text-slate-400 uppercase block">Cloud Latency</span>
            <span className="text-sm font-extrabold text-white font-mono">12 ms</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800/80 p-2.5 rounded-xl text-left">
            <span className="text-[9px] font-mono text-slate-400 uppercase block">Throughput</span>
            <span className="text-sm font-extrabold text-[#2E6BFF] font-mono">10 Gbps</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800/80 p-2.5 rounded-xl text-left">
            <span className="text-[9px] font-mono text-slate-400 uppercase block">Deployment</span>
            <span className="text-sm font-extrabold text-emerald-400 font-mono">Automated</span>
          </div>
        </div>

      </motion.div>
    </div>
  );
}


