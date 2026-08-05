import React from 'react';
import { motion } from 'framer-motion';
import { deliverySteps } from '../../data/process';
import SectionTitle from '../ui/SectionTitle';

export default function DeliveryProcess() {
  return (
    <section className="relative w-full py-[100px] px-6 sm:px-12 lg:px-24 bg-white border-t border-[rgba(24,43,140,0.06)] overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center"
      >
        {/* Section Header */}
        <div className="mb-20">
          <SectionTitle 
            eyebrow="Delivery Process"
            title="From Vision to Enterprise Success"
            description="Every successful digital product begins with a clear strategy and ends with measurable business outcomes. Our proven delivery framework ensures transparency, collaboration, speed, and quality throughout every phase."
            align="center"
          />
        </div>

        {/* Timeline steps */}
        <div className="w-full overflow-x-auto pb-8 mb-16 scrollbar-thin scrollbar-thumb-zinc-200 scrollbar-track-transparent hidden md:block">
          <div className="flex flex-row gap-6 min-w-max px-2 py-4">
            {deliverySteps.map((step) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group w-[280px] p-8 rounded-[16px] border border-[rgba(24,43,140,0.08)] bg-[#F7F9FC] flex flex-col space-y-4 hover:-translate-y-1 hover:border-[#2E6BFF] hover:shadow-[0_8px_24px_rgba(24,43,140,0.08)] transition-all duration-250 text-left"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-mono tracking-widest text-[#4A5568] font-bold uppercase">
                      Phase {step.number}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[rgba(46,107,255,0.08)] group-hover:bg-[rgba(46,107,255,0.15)] text-[#2E6BFF] flex items-center justify-center transition-all duration-200">
                      <StepIcon className="w-4 h-4 group-hover:scale-105 group-hover:rotate-[3deg] transition-transform duration-200" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#111827] font-sans">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#4A5568] font-light leading-relaxed h-16 overflow-hidden">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile vertical flow */}
        <div className="md:hidden flex flex-col gap-6 w-full mb-16">
          {deliverySteps.map((step) => {
            const StepIcon = step.icon;
            return (
              <div
                key={step.number}
                className="p-8 rounded-[16px] border border-[rgba(24,43,140,0.08)] bg-[#F7F9FC] flex flex-col space-y-4 w-full shadow-sm text-left"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[10px] font-mono tracking-widest text-[#4A5568] font-bold uppercase">
                    Phase {step.number}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[rgba(46,107,255,0.08)] text-[#2E6BFF] flex items-center justify-center">
                    <StepIcon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-[#111827] uppercase font-mono tracking-wider">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#4A5568] font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
