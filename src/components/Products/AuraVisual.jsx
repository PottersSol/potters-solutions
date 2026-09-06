import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Brain, GitMerge, TrendingUp, Zap, Database, Filter, Cpu, Bell } from 'lucide-react';

const STACK_LAYERS = [
  {
    id: 'ingest',
    title: 'Ingest',
    subtitle: 'APIs, Portals, DBs, CSVs',
    icon: Database,
  },
  {
    id: 'normalize',
    title: 'Normalize',
    subtitle: 'Quality, Model, Metadata',
    icon: Filter,
  },
  {
    id: 'intelligence',
    title: 'Intelligence',
    subtitle: 'AI, Correlations, Anomaly',
    icon: Cpu,
    highlight: true,
  },
  {
    id: 'alert',
    title: 'Alert & Act',
    subtitle: 'Dashboards, APIs, Workflows',
    icon: Bell,
  },
];

const PIPELINE_STEPS = [
  { id: 'obs', label: 'Observe', icon: Eye },
  { id: 'und', label: 'Understand', icon: Brain },
  { id: 'cor', label: 'Correlate', icon: GitMerge },
  { id: 'pre', label: 'Predict', icon: TrendingUp },
  { id: 'act', label: 'Act', icon: Zap },
];

export default function AuraVisual() {
  const [activeLayer, setActiveLayer] = useState(null);
  const [activeStep, setActiveStep] = useState(null);

  return (
    <div className="relative w-full max-w-[260px] sm:max-w-[280px] mx-auto flex flex-col items-center justify-center select-none">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-radial from-emerald-600/20 via-transparent to-transparent rounded-2xl filter blur-lg pointer-events-none" />

      {/* 4-Layer 3D Stack Container */}
      <div className="w-full flex flex-col space-y-1.5 relative z-10">
        {/* Animated Scanning Laser Line */}
        <motion.div
          className="absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-20 pointer-events-none shadow-[0_0_8px_#22D3EE]"
          animate={{
            top: ['0%', '100%', '0%'],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {STACK_LAYERS.map((layer) => {
          const isHovered = activeLayer === layer.id;
          const LayerIcon = layer.icon;

          return (
            <motion.div
              key={layer.id}
              onMouseEnter={() => setActiveLayer(layer.id)}
              onMouseLeave={() => setActiveLayer(null)}
              whileHover={{ scale: 1.02, x: 2 }}
              className={`relative w-full px-2.5 py-1.5 rounded-lg border transition-all duration-200 cursor-pointer overflow-hidden flex items-center justify-between ${
                isHovered || layer.highlight
                  ? 'bg-gradient-to-r from-emerald-950/90 via-[#07332C] to-teal-950/90 border-emerald-400/50 shadow-[0_0_12px_rgba(16,185,129,0.25)]'
                  : 'bg-[#062022]/80 border-emerald-500/20 hover:border-emerald-500/40 hover:bg-[#082A2D]'
              }`}
            >
              {/* Top glass reflection */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent" />

              {/* Left: Icon & Text */}
              <div className="flex items-center gap-2">
                <div className={`p-1 rounded-md border ${
                  isHovered || layer.highlight
                    ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                    : 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400/80'
                }`}>
                  <LayerIcon className="w-3 h-3" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[11px] sm:text-xs font-bold text-white tracking-tight">
                    {layer.title}
                  </span>
                  <span className="text-[8.5px] sm:text-[9px] text-emerald-200/70 font-light leading-none">
                    {layer.subtitle}
                  </span>
                </div>
              </div>

              {/* Right: Telemetry status pulse */}
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[8px] font-mono text-emerald-300/80 uppercase">
                  Active
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Connecting Flow Indicator */}
      <div className="w-full flex items-center justify-center my-1.5 relative z-10">
        <div className="h-2.5 w-[1px] bg-gradient-to-b from-emerald-400 to-teal-500/40" />
      </div>

      {/* Lower Telemetry Pipeline Steps */}
      <div className="w-full relative z-10 pt-1.5 border-t border-emerald-500/20">
        <div className="flex items-center justify-between w-full">
          {PIPELINE_STEPS.map((step, sIdx) => {
            const isStepHovered = activeStep === step.id;
            const StepIcon = step.icon;

            return (
              <React.Fragment key={step.id}>
                {/* Step Node */}
                <div
                  onMouseEnter={() => setActiveStep(step.id)}
                  onMouseLeave={() => setActiveStep(null)}
                  className="flex flex-col items-center group cursor-pointer"
                >
                  <div
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border transition-all duration-200 ${
                      isStepHovered
                        ? 'bg-emerald-500 border-white text-white shadow-[0_0_8px_rgba(16,185,129,0.8)] scale-110'
                        : 'bg-[#062022] border-emerald-500/30 text-emerald-300 group-hover:border-emerald-400 group-hover:text-white'
                    }`}
                  >
                    <StepIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </div>
                  <span
                    className={`text-[7.5px] sm:text-[8px] font-medium mt-0.5 transition-colors duration-200 ${
                      isStepHovered ? 'text-white font-bold' : 'text-emerald-200/70 group-hover:text-white'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector between steps */}
                {sIdx < PIPELINE_STEPS.length - 1 && (
                  <div className="flex-1 h-[1px] bg-emerald-500/30 mx-0.5 relative overflow-hidden">
                    <motion.div
                      className="absolute top-0 bottom-0 w-2 bg-emerald-400"
                      animate={{ left: ['-20%', '100%'] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        delay: sIdx * 0.35,
                        ease: 'linear',
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
