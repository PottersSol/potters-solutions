import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { trustMetrics } from '../../data/statistics';
import Counter from '../utils/Counter';

function StatCard({ stat, idx }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const Icon = stat.icon;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);

    const rx = (e.clientX - rect.left) / rect.width - 0.5;
    const ry = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: rx * 8, y: ry * -8 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transformStyle: "preserve-3d",
        transition: "transform 150ms ease-out, border-color 200ms, background-color 200ms"
      }}
      className="group relative bg-[#182B8C]/60 border border-white/10 rounded p-8 text-center shadow-lg hover:border-white/30 hover:bg-[#182B8C] flex flex-col items-center space-y-5 cursor-pointer overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(220px_circle_at_var(--x,50%)_var(--y,50%),rgba(255,255,255,0.06),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="w-14 h-14 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
        <Icon className="w-6 h-6" />
      </div>
      <div className="text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-none">
        <Counter value={stat.value} />
      </div>
      <div className="text-[11px] font-mono tracking-widest uppercase text-white/70 font-semibold">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function Statistics() {
  return (
    <section className="relative w-full py-24 bg-[#10246F] border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustMetrics.map((stat, idx) => (
            <StatCard key={idx} stat={stat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}


