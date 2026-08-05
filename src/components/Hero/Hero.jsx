import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, ShieldCheck, Cpu, Cloud } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full min-h-[640px] lg:min-h-[720px] flex items-center bg-[#182B8C] overflow-hidden pt-20 pb-16 text-white border-b border-white/10">
      
      {/* Background Architectural Glass Facade & Corporate Team Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 mix-blend-overlay pointer-events-none scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=2000')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#182B8C] via-[#182B8C]/90 to-[#10246F]/80 pointer-events-none" />

      {/* Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      {/* Far-Left Vertical Phone & Social Media Bar */}
      <div className="hidden xl:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-6 text-white/70 border-r border-white/15 pr-4 py-8">
        {/* Phone Link (Rotated Vertical) */}
        <a 
          href="tel:+12403511397"
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-white/80 hover:text-white transition-colors py-2 [writing-mode:vertical-rl] rotate-180"
        >
          +1 (240) 351-1397
        </a>

        {/* Phone Icon Circle */}
        <a 
          href="tel:+12403511397" 
          aria-label="Call Potters Solutions"
          className="w-8 h-8 rounded-full border border-white/30 bg-white/5 flex items-center justify-center text-white/90 hover:text-white hover:bg-white/15 hover:border-white transition-all"
        >
          <Phone className="w-3.5 h-3.5" />
        </a>

        <div className="w-[1px] h-8 bg-white/20 my-1" />

        {/* Social Icons (Inline SVGs) */}
        <div className="flex flex-col gap-3">
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noreferrer" 
            aria-label="YouTube"
            className="w-7 h-7 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noreferrer" 
            aria-label="Twitter"
            className="w-7 h-7 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z"/>
            </svg>
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer" 
            aria-label="LinkedIn"
            className="w-7 h-7 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noreferrer" 
            aria-label="Facebook"
            className="w-7 h-7 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-all"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
            </svg>
          </a>
        </div>
      </div>


      {/* Main Hero Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 xl:pl-24 py-12 flex flex-col justify-center">
        
        <div className="max-w-4xl">
          
          {/* Eyebrow Enterprise Tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-white/10 border border-white/20 text-white/90 text-xs font-mono tracking-widest uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2E6BFF] animate-pulse" />
            POTTERS SOLUTIONS ENTERPRISE PLATFORMS
          </motion.div>

          {/* Master Reference Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-[64px] font-semibold text-white tracking-normal leading-[1.18] mb-6 drop-shadow-sm"
          >
            Transforming Enterprises Through AI, Digital Platforms &amp; Cloud Innovation
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-xl font-light text-white/80 max-w-3xl leading-relaxed mb-10"
          >
            Potters Solutions delivers mission-critical software architecture, enterprise AI execution engines, and cloud platform modernization for global industry leaders.
          </motion.p>

          {/* Action CTAs - Enterprise Corporate Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => navigate('/services')}
              className="h-12 px-8 bg-[#2E6BFF] hover:bg-[#1C36B3] text-white text-sm font-semibold rounded-sm border border-white/20 transition-all duration-200 flex items-center gap-2 group shadow-lg shadow-black/20"
            >
              Explore Solutions
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => navigate('/contact')}
              className="h-12 px-8 bg-transparent hover:bg-white/10 text-white border border-white/40 text-sm font-semibold rounded-sm transition-all duration-200 flex items-center gap-2"
            >
              Schedule Advisory
            </button>
          </motion.div>

          {/* Trust Metrics Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6 text-white/80 max-w-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-white/10 border border-white/15 text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Enterprise Grade</div>
                <div className="text-xs text-white/60 font-mono">ISO 27001 Certified</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-white/10 border border-white/15 text-white">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">AI Engine</div>
                <div className="text-xs text-white/60 font-mono">High Throughput</div>
              </div>
            </div>

            <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
              <div className="p-2 rounded bg-white/10 border border-white/15 text-white">
                <Cloud className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Cloud Architecture</div>
                <div className="text-xs text-white/60 font-mono">Multi-Region Scale</div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

