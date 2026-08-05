import React from 'react';
import { motion } from 'framer-motion';
import { industries } from '../../data/industries';
import SectionTitle from '../ui/SectionTitle';

export default function Industries() {
  return (
    <section className="relative w-full py-[100px] px-6 sm:px-12 lg:px-24 bg-[#FFFFFF] border-t border-[rgba(24,43,140,0.06)] overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-20">
          <SectionTitle 
            eyebrow="Industries"
            title="Deep Industry Expertise"
            description="We deliver scalable engineering solutions across industries where reliability, security, and performance are business critical."
            align="center"
          />
        </div>

        {/* Grid Layout: 4 Columns on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 w-full">
          {industries.map((ind, idx) => {
            const IndIcon = ind.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                className="group relative bg-white border border-[rgba(24,43,140,0.08)] rounded-[16px] p-8 shadow-[0_8px_24px_rgba(24,43,140,0.08)] hover:-translate-y-1 hover:border-[#2E6BFF] hover:shadow-[0_8px_24px_rgba(24,43,140,0.12)] transition-all duration-250 min-h-[220px] flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Icon Block */}
                  <div className="w-16 h-16 rounded-full bg-[rgba(46,107,255,0.08)] group-hover:bg-[rgba(46,107,255,0.15)] text-[#2E6BFF] flex items-center justify-center transition-all duration-250">
                    <IndIcon className="w-6 h-6 group-hover:scale-105 group-hover:rotate-[3deg] transition-transform duration-250" />
                  </div>

                  <div className="space-y-2.5 text-left">
                    <h3 className="text-[28px] font-bold text-[#111827] leading-tight font-sans">
                      {ind.title}
                    </h3>
                    <p className="text-[18px] text-[#4A5568] font-light leading-[1.7] line-clamp-3">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
