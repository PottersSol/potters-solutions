import React from 'react';
import { motion } from 'framer-motion';
import { Code, Sparkles, Cloud, Check } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

export default function Capabilities() {
  const capabilities = [
    {
      title: "Product Engineering",
      desc: "Custom API structures, client dashboards, high-throughput systems, and performant web interfaces.",
      icon: Code,
      items: [
        "API Architectures",
        "Custom Dashboards",
        "Legacy Migration",
        "Performance Optimization"
      ]
    },
    {
      title: "AI & Intelligence",
      desc: "Integrated large language models, custom predictive analytics, and automated telemetry databases.",
      icon: Sparkles,
      items: [
        "Cognitive Core Models",
        "Vector Embeddings",
        "Process Automation",
        "Machine Learning"
      ]
    },
    {
      title: "Cloud & DevOps",
      desc: "Scalable cloud-native layouts, container setups, automated build paths, and server configurations.",
      icon: Cloud,
      items: [
        "AWS / Azure Cluster",
        "Docker & Kubernetes",
        "CI/CD Integration",
        "Sovereign Hosting"
      ]
    }
  ];

  return (
    <section id="capabilities-section" className="relative w-full py-[120px] bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20">
        
        {/* Section Header */}
        <SectionTitle 
          eyebrow="Capabilities"
          title="Built for Enterprise. Designed for Scale."
          description="We don't simply build software. We become your long-term engineering partner, helping enterprise organizations design, scale, and optimize mission-critical software systems."
          align="center"
        />

        {/* Capabilities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                className="group bg-white border border-[rgba(24,43,140,0.08)] rounded-[16px] p-8 shadow-[0_8px_24px_rgba(24,43,140,0.04)] hover:border-[#2E6BFF] hover:-translate-y-1.5 hover:shadow-[0_8px_24px_rgba(24,43,140,0.1)] transition-all duration-250 flex flex-col items-start"
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-full bg-[rgba(46,107,255,0.08)] text-[#2E6BFF] flex items-center justify-center group-hover:scale-105 group-hover:rotate-[3deg] transition-transform duration-250 mb-6">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Text Block */}
                <div className="space-y-3 mb-8 text-left">
                  <h3 className="text-[24px] font-bold text-[#111827] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[15px] font-light leading-[1.65] text-[#4A5568]">
                    {item.desc}
                  </p>
                </div>

                {/* Bullet List */}
                <ul className="w-full space-y-3 text-left border-t border-[rgba(24,43,140,0.06)] pt-6">
                  {item.items.map((bullet, bidx) => (
                    <li key={bidx} className="flex items-center gap-3 text-[14px] text-[#4A5568] font-semibold">
                      <div className="p-1 rounded-full bg-[rgba(46,107,255,0.06)] text-[#2E6BFF]">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      {bullet}
                    </li>
                  ))}
                </ul>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
