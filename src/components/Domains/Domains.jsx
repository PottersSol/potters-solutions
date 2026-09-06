import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, Factory, Radio, ShoppingBag, Zap, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

const domainList = [
  {
    title: "Hi-Tech",
    desc: "Advanced software platforms, edge computing firmware, and cloud-native architectures for high-tech enterprises.",
    icon: Cpu
  },
  {
    title: "Manufacturing",
    desc: "Industrial telemetry control panels, warehouse automation systems, and connected edge IoT firmware.",
    icon: Factory
  },
  {
    title: "Global Media & Telecom",
    desc: "High-concurrency media streaming backends, OSS/BSS platforms, and scalable telecom data pipelines.",
    icon: Radio
  },
  {
    title: "Banking & Finance",
    desc: "Secure digital banking gateways, algorithmic risk models, and PCI-DSS compliant payment processing.",
    icon: Landmark
  },
  {
    title: "Retail & Consumer Group",
    desc: "High-concurrency multi-vendor marketplaces, real-time inventory systems, and predictive checkout engines.",
    icon: ShoppingBag
  },
  {
    title: "Energy & Utilities",
    desc: "Grid telemetry infrastructure, smart meter management systems, and high-throughput data processors.",
    icon: Zap
  },
  {
    title: "Emerging Verticals (Government, NGO & Healthcare)",
    desc: "Sovereign data platforms, secure citizen portals, and compliant healthcare data systems.",
    icon: ShieldCheck
  }
];

export default function Domains() {
  return (
    <section id="domains" className="relative w-full py-24 px-6 sm:px-12 lg:px-24 bg-[#FAF9F6] border-b border-slate-900/[0.07] overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-16 w-full max-w-3xl">
          <SectionTitle 
            eyebrow="Domain Expertise"
            title="Sectors Engineered for High Reliability"
            description="We deliver scalable software architecture, cloud platforms, and automated data pipelines across domains where security, compliance, and uptime are non-negotiable."
            align="center"
            theme="light"
          />
        </div>

        {/* Grid Layout: 4 Columns on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {domainList.map((ind, idx) => {
            const IndIcon = ind.icon;
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative bg-white border border-slate-900/[0.07] rounded-xl p-6 sm:p-7 hover:-translate-y-1.5 hover:border-[#2457D6]/30 shadow-[0_10px_30px_-6px_rgba(17,24,39,0.04),0_4px_10px_-2px_rgba(17,24,39,0.02)] hover:shadow-[0_16px_36px_-6px_rgba(17,24,39,0.06)] transition-all duration-200 flex flex-col items-start text-left cursor-default"
              >
                <div className="w-12 h-12 rounded-lg bg-[#2457D6]/10 text-[#2457D6] flex items-center justify-center transition-all duration-200 group-hover:bg-[#2457D6] group-hover:text-white mb-5">
                  <IndIcon className="w-5 h-5 transition-transform duration-200 group-hover:scale-105" />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#111827] leading-snug mb-2">
                  {ind.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-[#536174] font-light leading-relaxed mb-4">
                  {ind.desc}
                </p>

                <div className="mt-auto w-full pt-4 border-t border-slate-900/[0.06]">
                  <span className="text-[11px] font-mono font-semibold text-[#2457D6] group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                    <span>Enterprise Blueprint</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
