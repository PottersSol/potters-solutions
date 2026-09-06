import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Shield, Server, Cpu, Database } from 'lucide-react';
import Counter from '../utils/Counter';

export default function Statistics() {
  const stats = [
    { value: "150+", label: "Enterprise Projects", desc: "Production-grade platforms deployed worldwide", icon: Cpu },
    { value: "12+", label: "Industry Verticals", desc: "Mission-critical architectures across sectors", icon: Database },
    { value: "99.99%", label: "System Availability", desc: "Multi-zone Kubernetes clusters with SRE automation", icon: Server },
    { value: "24/7", label: "Engineering SRE", desc: "Follow-the-sun continuous support & active telemetry", icon: Shield }
  ];

  return (
    <section id="statistics-dashboard" className="relative w-full py-20 px-6 sm:px-12 lg:px-24 bg-[#07101F] text-white border-y border-white/10 overflow-hidden">
      
      {/* Subtle blueprint grid */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Technical Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 mb-12 border-b border-white/10 gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#159EBA] animate-pulse" />
            <span className="text-xs font-mono tracking-widest text-[#159EBA] uppercase font-semibold">
              SYSTEM TELEMETRY &middot; PERFORMANCE METRICS
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              GLOBAL CLUSTER: LIVE
            </span>
            <span className="text-white/20">|</span>
            <span>AVG LATENCY: 12MS</span>
          </div>
        </div>

        {/* 4 Metrics Dashboard Compartments */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((st, idx) => {
            const Icon = st.icon;
            return (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-[#0C1628] border border-white/10 rounded-xl p-6 flex flex-col justify-between text-left hover:border-white/20 transition-colors shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase text-slate-400 tracking-wider font-medium">
                    {st.label}
                  </span>
                  <div className="p-1.5 rounded-md bg-white/5 border border-white/10 text-[#93C5FD]">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white mb-2">
                  <Counter value={st.value} />
                </div>

                <p className="text-xs text-slate-400 font-light leading-relaxed pt-3 border-t border-white/10">
                  {st.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
