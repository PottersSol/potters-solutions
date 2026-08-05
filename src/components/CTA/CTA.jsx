import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PrimaryButton from '../ui/PrimaryButton';
import SecondaryButton from '../ui/SecondaryButton';

export default function CTA() {
  return (
    <section className="relative w-full py-[160px] px-6 sm:px-12 lg:px-24 bg-white border-t border-[rgba(24,43,140,0.06)] overflow-hidden">
      
      {/* Soft Background Decoration */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-white via-[#F7F9FC]/30 to-white pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-50/40 blur-[140px] pointer-events-none" />
      
      {/* Extremely light grid background overlay */}
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-[920px] mx-auto flex flex-col items-center text-center"
      >
        {/* Small Label */}
        <span className="text-xs font-mono tracking-[0.18em] text-[#2E6BFF] font-bold block uppercase mb-6">
          Let's Build Together
        </span>

        {/* Main Heading */}
        <h2 className="text-[42px] sm:text-[58px] lg:text-[72px] font-extrabold tracking-tight text-[#111827] leading-[1.1] mb-8 font-sans">
          Transform Ideas Into<br />Enterprise Solutions.
        </h2>

        {/* Description */}
        <p className="text-[18px] text-[#4A5568] font-light leading-[1.9] max-w-[700px] mb-12">
          Whether you're modernizing enterprise systems, building AI-powered products, or accelerating cloud transformation, Potters Solutions is ready to become your long-term engineering partner.
        </p>

        {/* Action Buttons Row */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
          <PrimaryButton
            onClick={() => {}}
            icon={ArrowRight}
          >
            Schedule a Discovery Call
          </PrimaryButton>
          <SecondaryButton onClick={() => {}}>
            Download Company Profile
          </SecondaryButton>
        </div>

        {/* Trust Badges Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-12 border-t border-[#E7EBF5] w-full mt-16 max-w-2xl">
          {[
            "Enterprise Ready",
            "AI-Driven Engineering",
            "Cloud Native",
            "Long-Term Partnership"
          ].map((trust) => (
            <span key={trust} className="flex items-center gap-2 text-xs font-semibold text-[#4A5568]">
              <CheckCircle2 className="w-4 h-4 text-[#2E6BFF]" />
              {trust}
            </span>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
