import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import NovaVisual from './NovaVisual';
import AuraVisual from './AuraVisual';
import FotatoVisual from './FotatoVisual';

export default function Products() {
  return (
    <section 
      id="products-showcase" 
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-b border-slate-900/[0.07] overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-10 text-center max-w-2xl">
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 sm:w-12 h-[1px] bg-slate-900/20" />
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#111827] uppercase">
              OUR PRODUCTS
            </span>
            <div className="w-8 sm:w-12 h-[1px] bg-slate-900/20" />
          </div>
        </div>

        {/* 3 Balanced Landscape Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 w-full items-stretch">
          
          {/* ========================================================
              CARD 1: POTTERS NOVA
             ======================================================== */}
          <div className="group relative rounded-2xl bg-gradient-to-b from-[#081326] via-[#050D1C] to-[#040A14] border border-blue-500/25 hover:border-blue-400/50 p-5 sm:p-6 shadow-[0_12px_32px_rgba(4,10,20,0.45)] transition-all duration-300 flex flex-col justify-between overflow-hidden">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center flex-1">
              
              {/* Left: Text, Bullets, CTA */}
              <div className="flex flex-col text-left justify-between h-full space-y-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-blue-400 font-bold block">
                    POTTERS
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-serif">
                    NOVA
                  </h3>
                  <p className="text-xs text-blue-200/80 font-medium leading-tight">
                    The Intelligent Enterprise Platform
                  </p>
                </div>

                <p className="text-[11.5px] text-slate-300 font-light leading-relaxed">
                  An AI-native, cloud ERP platform that unifies Finance, HR, CRM, Supply Chain and Operations on a single connected data backbone.
                </p>

                <ul className="space-y-1 pt-0.5">
                  {[
                    '12 Integrated Modules',
                    'AI Embedded by Default',
                    'Real-time Insights',
                    'Multi-entity & Multi-country',
                    'Cloud-native & Secure'
                  ].map((bullet) => (
                    <li key={bullet} className="flex items-center gap-1.5 text-[10.5px] text-slate-200 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <NavLink
                    to="/products#nova"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-white/20 bg-white/5 hover:bg-blue-600 hover:border-blue-500 text-white text-[11px] font-semibold transition-all duration-200"
                  >
                    <span>Explore NOVA</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </NavLink>
                </div>
              </div>

              {/* Right: Circular AI Core Diagram */}
              <div className="w-full flex items-center justify-center pt-2 sm:pt-0">
                <NovaVisual />
              </div>
            </div>
          </div>

          {/* ========================================================
              CARD 2: POTTERS AURA AI™
             ======================================================== */}
          <div className="group relative rounded-2xl bg-gradient-to-b from-[#061F24] via-[#04161A] to-[#030F12] border border-emerald-500/25 hover:border-emerald-400/50 p-5 sm:p-6 shadow-[0_12px_32px_rgba(3,15,18,0.45)] transition-all duration-300 flex flex-col justify-between overflow-hidden">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center flex-1">
              
              {/* Left: Text, Description, CTA */}
              <div className="flex flex-col text-left justify-between h-full space-y-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-emerald-400 font-bold block">
                    POTTERS
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-serif">
                    AURA AI™
                  </h3>
                  <p className="text-xs text-emerald-200/80 font-medium leading-tight">
                    The Intelligent Data Control Layer
                  </p>
                </div>

                <p className="text-[11.5px] text-slate-300 font-light leading-relaxed">
                  Transform raw, fragmented data into trusted intelligence with AI-powered analytics, anomaly detection and explainable insights.
                </p>

                <div className="pt-4 mt-auto">
                  <NavLink
                    to="/products#aura"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 hover:bg-emerald-600 hover:border-emerald-500 text-white text-[11px] font-semibold transition-all duration-200"
                  >
                    <span>Explore AURA AI</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </NavLink>
                </div>
              </div>

              {/* Right: 3D Stack & Telemetry Flow */}
              <div className="w-full flex items-center justify-center pt-2 sm:pt-0">
                <AuraVisual />
              </div>
            </div>
          </div>

          {/* ========================================================
              CARD 3: FOTATO
             ======================================================== */}
          <div className="group relative rounded-2xl bg-gradient-to-b from-[#161424] via-[#0E0D18] to-[#0A0912] border border-amber-500/25 hover:border-amber-400/50 p-5 sm:p-6 shadow-[0_12px_32px_rgba(10,9,18,0.45)] transition-all duration-300 flex flex-col justify-between overflow-hidden">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center flex-1">
              
              {/* Left: Text, Bullets, CTA */}
              <div className="flex flex-col text-left justify-between h-full space-y-3">
                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#FBBF24]">
                    FOTATO
                  </h3>
                  <p className="text-xs text-amber-200/80 font-medium leading-tight">
                    The Digital Commerce Ecosystem
                  </p>
                </div>

                <p className="text-[11.5px] text-slate-300 font-light leading-relaxed">
                  Scalable, multi-vendor digital commerce platforms for food, pharmacy, hyperlocal and marketplace businesses.
                </p>

                <ul className="space-y-1 pt-0.5">
                  {[
                    'Multi-vendor Architecture',
                    'Omnichannel Experience',
                    'Partner & Order Management',
                    'Payments & Logistics',
                    'Analytics & Growth'
                  ].map((bullet) => (
                    <li key={bullet} className="flex items-center gap-1.5 text-[10.5px] text-slate-200 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <NavLink
                    to="/products#fotato"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500 hover:text-black text-amber-300 text-[11px] font-semibold transition-all duration-200"
                  >
                    <span>Explore FOTATO</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </NavLink>
                </div>
              </div>

              {/* Right: Mascot Visual */}
              <div className="w-full flex items-center justify-center pt-2 sm:pt-0">
                <FotatoVisual />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
