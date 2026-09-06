import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Cpu, Cloud } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../ui/PrimaryButton';
import SecondaryButton from '../ui/SecondaryButton';
import heroVideo from '../../assets/network_orbs.mp4';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-[620px] lg:min-h-[700px] flex items-center bg-[#07101F] overflow-hidden pt-20 pb-16 text-white border-b border-white/10">
      
      {/* Network Orbs Video Background on Right - High Visibility */}
      <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-85 flex items-center justify-end overflow-hidden">
        <video 
          src={heroVideo} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full lg:w-4/5 h-full object-cover lg:object-contain object-right scale-105" 
        />
      </div>
      
      {/* Gradient Mask Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07101F] via-[#07101F]/80 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07101F] via-transparent to-[#07101F]/40 pointer-events-none" />

      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none opacity-40" />

      {/* Main Hero Content Container - Clean Full Width without side strip */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-4 flex flex-col justify-center text-left">
        
        <div className="max-w-3xl">
          
          {/* Enterprise Eyebrow Tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2457D6]/15 border border-[#2457D6]/35 text-[#93C5FD] text-xs font-mono tracking-widest uppercase mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#2457D6] animate-pulse" />
            POTTERS SOLUTIONS &middot; ENTERPRISE PLATFORM ENGINEERS
          </motion.div>

          {/* Master Display Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.14] mb-6"
          >
            Transforming Enterprises Through{' '}
            <span className="text-[#3B82F6]">
              AI, Digital Platforms &amp; Cloud Innovation
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl font-light text-slate-300 max-w-2xl leading-relaxed mb-10"
          >
            Potters Solutions delivers mission-critical software architecture, enterprise AI execution engines, and cloud platform modernization for global industry leaders.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <PrimaryButton
              onClick={() => navigate('/services')}
              size="lg"
              icon={ArrowRight}
              className="!h-12 px-7 bg-[#2457D6] hover:bg-[#1D4ED8]"
            >
              Explore Solutions
            </PrimaryButton>

            <SecondaryButton
              onClick={() => navigate('/contact')}
              theme="dark"
              size="lg"
              className="!h-12 px-7"
            >
              Schedule Advisory
            </SecondaryButton>
          </motion.div>

          {/* Capability Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 text-[#93C5FD] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">Enterprise Grade</div>
                <div className="text-xs text-slate-400 font-mono">ISO 27001 Certified</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 text-[#93C5FD] flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">AI Engine</div>
                <div className="text-xs text-slate-400 font-mono">High Throughput</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 text-[#93C5FD] flex items-center justify-center shrink-0">
                <Cloud className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">Cloud Architecture</div>
                <div className="text-xs text-slate-400 font-mono">Multi-Region Scale</div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
