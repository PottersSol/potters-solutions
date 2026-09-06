import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Cpu, Check, ArrowRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import PrimaryButton from '../components/ui/PrimaryButton';
import NovaVisual from '../components/Products/NovaVisual';
import AuraVisual from '../components/Products/AuraVisual';
import FotatoVisual from '../components/Products/FotatoVisual';

export default function Products() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  const flagshipProducts = [
    {
      id: 'nova',
      brand: 'POTTERS',
      name: 'POTTERS NOVA',
      subtitle: 'The Intelligent Enterprise Platform',
      badge: 'AI Enterprise Platform',
      themeGradient: 'from-[#081326] to-[#040A14]',
      borderStyle: 'border-blue-500/30',
      accentColor: '#3B82F6',
      desc: 'An AI-native, cloud ERP platform that unifies Finance, HR, CRM, Supply Chain, and Autonomous Operations on a single connected data backbone.',
      bullets: [
        '12 Fully Integrated Enterprise Modules',
        'Autonomous AI Intelligence Embedded by Default',
        'Real-time Financial & Telemetry Insights',
        'Multi-entity, Multi-currency & Multi-country',
        'Enterprise Cloud-native, ISO 27001 Certified'
      ],
      visual: <NovaVisual />,
    },
    {
      id: 'aura',
      brand: 'POTTERS',
      name: 'POTTERS AURA AI™',
      subtitle: 'The Intelligent Data Control Layer',
      badge: 'AI Data Intelligence',
      themeGradient: 'from-[#061F24] to-[#030F12]',
      borderStyle: 'border-emerald-500/30',
      accentColor: '#10B981',
      desc: 'Transform raw, fragmented data into trusted intelligence with AI-powered analytics, anomaly detection, automated root-cause correlation, and explainable insights.',
      bullets: [
        'Automated Ingestion (APIs, Portals, DBs, CSVs)',
        'Continuous Data Normalization & Quality Grading',
        'AI Telemetry & Predictive Anomaly Flagging',
        'Dynamic Executive Dashboards & Alert Dispatch',
        'Explainable Root-Cause Investigation Engine'
      ],
      visual: <AuraVisual />,
    },
    {
      id: 'fotato',
      brand: 'ECOSYSTEM',
      name: 'FOTATO',
      subtitle: 'The Digital Commerce Ecosystem',
      badge: 'Digital Commerce Platform',
      themeGradient: 'from-[#161424] to-[#0A0912]',
      borderStyle: 'border-amber-500/30',
      accentColor: '#F59E0B',
      desc: 'Scalable, high-throughput multi-vendor digital commerce platforms for food, pharmacy, hyperlocal marketplaces, merchant ecosystems, and logistics fleets.',
      bullets: [
        'High-concurrency Multi-vendor Architecture',
        'Unified Omnichannel Mobile & Web Apps',
        'Automated Partner, Merchant & Order Management',
        'Integrated Payments, Escrow & Instant Settlement',
        'Fleet Routing & Hyperlocal Logistics Engines'
      ],
      visual: <FotatoVisual />,
    },
  ];

  const industrialList = [
    {
      title: "TRAXFLOW",
      subtitle: "Fuel Retail Forecourt Exception Analytics",
      icon: Layers,
      desc: "An edge platform that connects forecourt visual hardware signals, maps transactional databases, and generates exception alerts. Designed for multi-site industrial monitoring where audit trails are critical.",
      tags: ["Computer Vision", "Analytics Engine", "Edge Hardware Interface"],
      features: [
        "Real-time camera stream signal mapping.",
        "Automatic license plate visual processing (ALPR).",
        "Discrepancy notification triggers and SRE dashboard.",
        "ERP integration supporting automated reports."
      ]
    },
    {
      title: "CATalytics",
      subtitle: "Barcoded Cylinder Asset Tracking System",
      icon: ShieldCheck,
      desc: "Designed for industrial distributors in India. Steel-ring identity barcodes or RFID scan-as-you-go loops. Directly syncs status across warehouses, preventing cylinder shrinkage.",
      tags: ["Asset Management", "Warehouse IoT", "Tally ERP Integration"],
      features: [
        "Barcoded or RFID identifier tracking pipelines.",
        "Mobile scanner application integration.",
        "Automated billing status sync with Tally ERP.",
        "Shrinkage metrics dashboard and alerts."
      ]
    },
    {
      title: "Dispensing Vending Control Board",
      subtitle: "Sensor-Gated Dispenser Firmware",
      icon: Cpu,
      desc: "A production-grade embedded microcontroller system designed for high-pressure industrial cylinders. Operates on a gated state machine algorithm for safety compliance. Deployed with BPCL.",
      tags: ["Embedded Firmware", "Sensor Gating Controls", "Field Deployed"],
      features: [
        "Microcontroller state machine architecture.",
        "Sensor-driven automated pressure gates.",
        "Encrypted cellular telemetry updates.",
        "Accredited failure diagnostics and safety shuts."
      ]
    }
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#FAF9F6] text-[#536174] pt-32 pb-24 px-4 sm:px-8 lg:px-16 overflow-hidden">
      
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[0.2em] text-[#2457D6] uppercase font-bold block">
            Proprietary Architecture
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-[#111827] leading-tight"
          >
            Enterprise Platforms &amp; Deployed Systems
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#536174] font-light leading-relaxed text-base sm:text-lg max-w-2xl"
          >
            Mission-critical software platforms, autonomous AI telemetry layers, and production-grade embedded IoT kernels engineered for enterprise throughput.
          </motion.p>
        </div>

        {/* 1. Flagship Products (POTTERS NOVA, POTTERS AURA AI, FOTATO) */}
        <div className="space-y-10 mb-24 w-full">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-[#111827]">
              Flagship Enterprise Platforms
            </span>
            <div className="flex-1 h-[1px] bg-slate-900/[0.08]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
            {flagshipProducts.map((prod) => (
              <div
                key={prod.id}
                id={prod.id}
                className={`rounded-2xl bg-gradient-to-b ${prod.themeGradient} border ${prod.borderStyle} p-6 sm:p-8 flex flex-col justify-between shadow-2xl text-left relative overflow-hidden`}
              >
                <div className="space-y-6 relative z-10">
                  {/* Top Eyebrow & Title */}
                  <div className="space-y-1">
                    <span 
                      className="text-[11px] font-mono uppercase tracking-[0.25em] font-bold block"
                      style={{ color: prod.accentColor }}
                    >
                      {prod.brand}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-serif">
                      {prod.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 font-medium">
                      {prod.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {prod.desc}
                  </p>

                  {/* Interactive Visual Graphic */}
                  <div className="w-full flex items-center justify-center py-2">
                    {prod.visual}
                  </div>

                  {/* Bullets List */}
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                      Core Platform Capabilities
                    </span>
                    <ul className="space-y-2">
                      {prod.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 text-xs text-slate-200">
                          <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: prod.accentColor }} />
                          <span className="font-light leading-snug">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-6 mt-6 border-t border-white/10 relative z-10">
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="w-full py-3 rounded-lg text-white font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 bg-white/10 hover:bg-white/20"
                  >
                    <span>Request Platform Architecture Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Deployed Industrial IoT Systems */}
        <div className="space-y-10 mb-20 w-full">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-[#111827]">
              Deployed Industrial Systems &amp; Hardware Firmwares
            </span>
            <div className="flex-1 h-[1px] bg-slate-900/[0.08]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {industrialList.map((prod) => {
              const ProdIcon = prod.icon;
              return (
                <Card
                  key={prod.title}
                  hover={true}
                  className="flex flex-col justify-between min-h-[480px] text-left border-slate-900/[0.07] bg-white p-8 shadow-[0_12px_32px_-4px_rgba(17,24,39,0.04),0_4px_12px_-2px_rgba(17,24,39,0.02)] rounded-xl"
                >
                  <div className="space-y-5 relative z-10">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-lg bg-[#2457D6]/10 text-[#2457D6] flex items-center justify-center">
                      <ProdIcon className="w-6 h-6" />
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-[#111827]">
                        {prod.title}
                      </h3>
                      <span className="text-[11px] font-mono tracking-wider text-[#7A8493] block uppercase mt-0.5 font-semibold">
                        {prod.subtitle}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#536174] font-light leading-relaxed">
                      {prod.desc}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2 pt-4 border-t border-slate-900/[0.06]">
                      <h4 className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#111827] font-semibold mb-2">
                        Operational Capabilities
                      </h4>
                      <ul className="space-y-2">
                        {prod.features.map((feat, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-2.5 text-xs text-[#536174]"
                          >
                            <div className="p-0.5 rounded-full bg-emerald-100 text-emerald-700 mt-0.5 shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <span className="leading-relaxed font-light">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tags row */}
                  <div className="mt-6 pt-4 border-t border-slate-900/[0.06] relative z-10 flex flex-wrap gap-1.5">
                    {prod.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono text-[#536174] bg-[#F1F2F4] border border-slate-900/[0.07] px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA block */}
        <div className="text-center max-w-2xl mx-auto mt-12 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#111827]">
            Need a Custom Industrial Platform or IoT Architecture?
          </h3>
          <p className="text-sm text-[#536174] font-light max-w-md mx-auto leading-relaxed">
            Our engineering team builds custom embedded firmwares, edge data collectors, and secure network gateways tailored for rugged conditions.
          </p>
          <div className="pt-2 flex justify-center">
            <PrimaryButton
              onClick={() => navigate('/contact')}
              icon={ArrowRight}
              className="!h-12 px-8 bg-[#2457D6] hover:bg-[#1D4ED8]"
            >
              Consult with Our Engineers
            </PrimaryButton>
          </div>
        </div>

      </div>
    </div>
  );
}
