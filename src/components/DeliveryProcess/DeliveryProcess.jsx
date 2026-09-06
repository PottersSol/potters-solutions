import React from 'react';
import { motion } from 'framer-motion';
import { Compass, PenTool, Code2, TestTube2, Rocket, Gauge } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

const deliveryPhases = [
  {
    step: "01",
    title: "Discover & Scope",
    desc: "Technical discovery, architecture requirements gathering, and quantitative ROI blueprinting.",
    icon: Compass
  },
  {
    step: "02",
    title: "System Architecture",
    desc: "Microservices design, database schema modeling, API contract definition, and security gating.",
    icon: PenTool
  },
  {
    step: "03",
    title: "Agile Sprint Build",
    desc: "Test-driven engineering, clean modular codebases, weekly demos, and transparent code reviews.",
    icon: Code2
  },
  {
    step: "04",
    title: "Validate & Audit",
    desc: "Automated end-to-end testing, penetration audits, load stress tests, and SOC2 compliance validation.",
    icon: TestTube2
  },
  {
    step: "05",
    title: "CI/CD Deployment",
    desc: "Multi-zone Kubernetes container rollout, zero-downtime database migration, and live cutover.",
    icon: Rocket
  },
  {
    step: "06",
    title: "SRE & Optimize",
    desc: "24/7 follow-the-sun uptime telemetry, active APM monitoring, and continuous performance tuning.",
    icon: Gauge
  }
];

export default function DeliveryProcess() {
  return (
    <section id="delivery-process" className="relative w-full py-24 px-6 sm:px-12 lg:px-24 bg-[#FAF9F6] text-[#111827] border-b border-slate-900/[0.07] overflow-hidden">
      
      {/* Subtle blueprint grid */}
      <div className="absolute inset-0 bg-grid-light pointer-events-none opacity-40" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center"
      >
        {/* Section Header */}
        <div className="mb-16">
          <SectionTitle 
            eyebrow="Engineering Lifecycle"
            title="From Architecture to Enterprise Scale"
            description="Every mission-critical system we engineer follows a disciplined 6-phase framework ensuring security, transparency, code quality, and on-schedule delivery."
            align="center"
            theme="light"
          />
        </div>

        {/* 6 Lifecycle Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 w-full">
          {deliveryPhases.map((phase, idx) => {
            const PhaseIcon = phase.icon;
            return (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group p-5 rounded-xl border border-slate-900/[0.07] bg-white flex flex-col space-y-3 hover:-translate-y-1 hover:border-[#2457D6]/40 hover:shadow-[0_12px_28px_-4px_rgba(17,24,39,0.06)] transition-all duration-200 text-left shadow-[0_6px_20px_-4px_rgba(17,24,39,0.03)]"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-mono tracking-widest text-[#2457D6] font-bold">
                    {phase.step}
                  </span>
                  <div className="w-8 h-8 rounded-md bg-[#2457D6]/10 text-[#2457D6] flex items-center justify-center transition-colors group-hover:bg-[#2457D6] group-hover:text-white">
                    <PhaseIcon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <h3 className="text-sm font-bold text-[#111827] tracking-tight leading-snug">
                    {phase.title}
                  </h3>
                  <p className="text-[11px] text-[#536174] font-light leading-relaxed">
                    {phase.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
