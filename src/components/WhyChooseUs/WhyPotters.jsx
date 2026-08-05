import React from 'react';
import { motion } from 'framer-motion';
import { Code, ShieldCheck, Workflow } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

export default function WhyPotters() {
  const features = [
    {
      title: "End-to-End Engineering",
      desc: "From system architecture to final deployment, we own the entire lifecycle of enterprise software development.",
      icon: Code
    },
    {
      title: "Enterprise-Grade Delivery",
      desc: "We adhere to rigorous security, testing, and cloud performance standards for Fortune 500 scalability.",
      icon: ShieldCheck
    },
    {
      title: "Long-Term Partnership",
      desc: "We align our incentives with your business growth, providing continuous evolution, telemetry, and platform support.",
      icon: Workflow
    }
  ];

  return (
    <section className="relative w-full py-[120px] px-6 sm:px-12 lg:px-24 bg-[#182B8C] border-t border-white/10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center"
      >
        {/* Header Area */}
        <div className="mb-16">
          <SectionTitle 
            eyebrow="Why Potters"
            title="Built for Enterprise. Designed for Scale."
            description="We don't simply build software. We become your long-term engineering partner, helping enterprises innovate, scale, and modernize with confidence."
            align="center"
            theme="dark"
          />
        </div>

        {/* Three Feature Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[48px] w-full">
          {features.map((feat, idx) => {
            const FeatIcon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group flex flex-col items-start text-left hover:-translate-y-1 transition-all duration-250 p-6 rounded bg-[#10246F]/50 border border-white/10"
              >
                {/* Circular Outline Icon */}
                <div className="w-[60px] h-[60px] rounded-full border border-white/20 bg-white/5 group-hover:bg-white/15 flex items-center justify-center text-white transition-colors duration-250 mb-6">
                  <FeatIcon className="w-6 h-6 text-[#2E6BFF] group-hover:text-white transition-colors duration-250" />
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white tracking-tight font-serif">
                    {feat.title}
                  </h3>
                  <p className="text-[15px] text-white/75 font-light leading-relaxed">
                    {feat.desc}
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


