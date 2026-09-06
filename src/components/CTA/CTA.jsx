import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../ui/PrimaryButton';
import SecondaryButton from '../ui/SecondaryButton';

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section id="cta-section" className="relative w-full py-24 sm:py-28 px-6 sm:px-12 lg:px-24 bg-[#FAF9F6] text-[#111827] border-t border-slate-900/[0.07] overflow-hidden">
      
      {/* Soft Ambient Radial Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-radial from-[#2457D6]/06 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />
      <div className="absolute inset-0 bg-grid-light pointer-events-none opacity-40" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-5xl mx-auto bg-white border border-slate-900/[0.07] rounded-3xl p-8 sm:p-14 lg:p-16 shadow-[0_20px_50px_-12px_rgba(17,24,39,0.06),0_4px_16px_-4px_rgba(17,24,39,0.03)] flex flex-col items-center text-center"
      >
        {/* Small Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2457D6]/10 border border-[#2457D6]/20 text-[#2457D6] text-xs font-mono tracking-[0.2em] font-bold uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#2457D6]" />
          Let's Build Together
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#111827] leading-[1.15] mb-5 max-w-3xl">
          Transform Ideas Into High-Throughput Enterprise Systems.
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg text-[#536174] font-light leading-relaxed max-w-2xl mb-9">
          Whether you're modernizing legacy infrastructure, engineering custom AI platforms, or accelerating cloud transformation, Potters Solutions is ready to become your long-term engineering partner.
        </p>

        {/* Action Buttons Row */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
          <PrimaryButton
            onClick={() => navigate('/contact')}
            size="lg"
            icon={ArrowRight}
            className="!h-12 px-8 bg-[#2457D6] hover:bg-[#1D4ED8]"
          >
            Start a Conversation
          </PrimaryButton>
          <SecondaryButton 
            onClick={() => navigate('/services')}
            theme="light"
            size="lg"
            className="!h-12 px-8 bg-white border border-slate-900/[0.12] hover:bg-slate-50 text-[#111827]"
          >
            Explore Services
          </SecondaryButton>
        </div>

        {/* Trust Badges Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-8 border-t border-slate-900/[0.06] w-full mt-10 max-w-2xl text-xs text-[#536174] font-medium">
          {[
            "Enterprise Grade SLAs",
            "AI-Driven Architecture",
            "ISO 27001 / SOC2 Ready",
            "Dedicated Partner Pods"
          ].map((trust) => (
            <span key={trust} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2457D6]" />
              {trust}
            </span>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
