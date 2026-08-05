import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Cpu, Check, ArrowRight } from 'lucide-react';
import Card from '../components/ui/Card';
import PrimaryButton from '../components/ui/PrimaryButton';

export default function Products() {
  const productList = [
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
    <div className="relative w-full min-h-screen bg-white text-[#4A5568] pt-32 pb-24 px-6 sm:px-12 lg:px-24 overflow-hidden">
      
      {/* Soft Background Decoration */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#F7F9FC] to-white pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[0.18em] text-[#2E6BFF] uppercase font-semibold block">
            Operational Technology
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold font-serif tracking-normal text-[#111827] leading-tight"
          >
            Deployed Systems &amp; Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#4A5568] font-light leading-relaxed text-base sm:text-lg max-w-2xl"
          >
            Production-grade software platforms, custom firmwares, and automated IoT systems engineered and deployed directly into industrial client environments.
          </motion.p>
        </div>

        {/* 3 Columns Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {productList.map((prod) => {
            const ProdIcon = prod.icon;
            return (
              <Card
                key={prod.title}
                className="flex flex-col justify-between min-h-[520px] text-left border-slate-200"
              >
                <div className="space-y-6 relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded bg-[#182B8C]/10 text-[#182B8C] flex items-center justify-center transition-all duration-250">
                    <ProdIcon className="w-5 h-5" />
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold tracking-normal text-[#111827] font-serif">
                      {prod.title}
                    </h3>
                    <span className="text-[10px] font-mono tracking-widest text-[#4A5568] block uppercase font-semibold">
                      {prod.subtitle}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#4A5568] font-light leading-relaxed">
                    {prod.desc}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100">
                    <h4 className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#111827] font-semibold">
                      Operational Capabilities
                    </h4>
                    <ul className="space-y-2.5">
                      {prod.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2.5 text-xs text-[#4A5568]"
                        >
                          <div className="p-0.5 rounded bg-[#182B8C]/10 text-[#182B8C] mt-0.5 border border-[#182B8C]/20">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className="leading-relaxed font-light">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tags row */}
                <div className="mt-8 pt-5 border-t border-slate-100 relative z-10 flex flex-wrap gap-2">
                  {prod.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] font-mono text-[#4A5568] bg-[#F7F9FC] border border-slate-200 px-2.5 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA block */}
        <div className="text-center max-w-2xl mx-auto mt-24 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-normal text-[#111827] font-serif">
            Need a Custom Industrial Automation or IoT Platform?
          </h3>
          <p className="text-xs sm:text-sm text-[#4A5568] font-light max-w-md mx-auto leading-relaxed">
            Our engineering team builds custom embedded firmwares, edge data collectors, and secure network gateways tailored for rugged conditions.
          </p>
          <div className="pt-2 flex justify-center">
            <PrimaryButton
              onClick={() => {}}
              icon={ArrowRight}
            >
              Consult with Our Engineers
            </PrimaryButton>
          </div>
        </div>

      </div>
    </div>
  );
}

