import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Cpu, Shield, Cloud, Smartphone, Globe, Sparkles, CheckCircle2, ArrowRight, Clock, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PROJECT_TYPES = [
  { id: 'cloud', title: 'Cloud & DevOps Architecture', icon: Cloud, baseCost: 15000, weeks: 6, desc: 'Kubernetes, AWS/Azure multi-cloud, microservices migration.' },
  { id: 'fullstack', title: 'Enterprise Software & Web', icon: Globe, baseCost: 20000, weeks: 8, desc: 'Scalable React/Node/Go platforms, high-throughput systems.' },
  { id: 'ai', title: 'AI & Data Engineering', icon: Cpu, baseCost: 25000, weeks: 10, desc: 'LLM kernels, predictive analytics, automated workflow models.' },
  { id: 'mobile', title: 'Mobile Applications', icon: Smartphone, baseCost: 18000, weeks: 8, desc: 'Flutter & Native iOS/Android with offline-sync capabilities.' },
  { id: 'security', title: 'Cybersecurity & Compliance', icon: Shield, baseCost: 12000, weeks: 4, desc: 'Zero-trust audit, SOC2/ISO readiness, penetration testing.' }
];

const SCALES = [
  { id: 'mvp', name: 'MVP / Fast Launch', multiplier: 1.0, weeksAdd: 0, tag: 'Standard Build' },
  { id: 'mid', name: 'Mid-Market Growth System', multiplier: 1.5, weeksAdd: 4, tag: 'Enhanced Scale' },
  { id: 'enterprise', name: 'Global Enterprise Core', multiplier: 2.2, weeksAdd: 8, tag: 'Mission Critical' }
];

const ADDONS = [
  { id: 'analytics', name: 'Real-time Analytics Engine', cost: 4000, weeks: 2 },
  { id: 'ai_addon', name: 'Custom AI Assistant / RAG', cost: 8000, weeks: 3 },
  { id: 'multi_region', name: 'Multi-Region High Availability', cost: 6000, weeks: 2 },
  { id: 'sla', name: '24/7 SLA & Dedicated Support', cost: 5000, weeks: 1 }
];

export default function SolutionEstimator() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedScale, setSelectedScale] = useState(SCALES[1]);
  const [selectedAddons, setSelectedAddons] = useState(['analytics']);

  const toggleAddon = (id) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter((item) => item !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  // Calculations
  const addonsTotalCost = selectedAddons.reduce((acc, addonId) => {
    const addonObj = ADDONS.find((a) => a.id === addonId);
    return acc + (addonObj ? addonObj.cost : 0);
  }, 0);

  const addonsTotalWeeks = selectedAddons.reduce((acc, addonId) => {
    const addonObj = ADDONS.find((a) => a.id === addonId);
    return acc + (addonObj ? addonObj.weeks : 0);
  }, 0);

  const estimatedCost = Math.round((selectedType.baseCost * selectedScale.multiplier) + addonsTotalCost);
  const estimatedWeeks = selectedType.weeks + selectedScale.weeksAdd + addonsTotalWeeks;

  return (
    <section className="py-20 px-6 lg:px-8 bg-[#182B8C] text-white relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/10 border border-white/20 text-white font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5 text-[#2E6BFF]" />
            Interactive IT Solution Estimator
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-normal text-white mb-4">
            Estimate Your Project Scope &amp; Timeline
          </h2>
          <p className="text-white/80 text-lg font-light leading-relaxed">
            Configure your technical requirements to get an instant engineering budget estimate and timeline blueprint.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Select Project Type */}
            <div className="bg-[#10246F] border border-white/15 rounded p-6 sm:p-8 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2 font-serif">
                <span className="w-6 h-6 rounded bg-[#2E6BFF] text-white text-xs flex items-center justify-center font-mono">1</span>
                Select Core IT Domain
              </h3>
              <p className="text-sm text-white/70 mb-6 font-light">Choose the primary technology solution required for your business.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PROJECT_TYPES.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType.id === type.id;
                  return (
                    <div
                      key={type.id}
                      onClick={() => setSelectedType(type)}
                      className={`cursor-pointer p-5 rounded border transition-all duration-200 text-left flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#0B132B] border-[#2E6BFF] shadow-lg'
                          : 'bg-[#182B8C]/60 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className={`p-2.5 rounded ${isSelected ? 'bg-[#2E6BFF] text-white' : 'bg-white/10 text-white/80'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        {isSelected && <CheckCircle2 className="w-5 h-5 text-white" />}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-base mb-1 font-serif">{type.title}</h4>
                        <p className="text-xs text-white/70 font-light leading-relaxed">{type.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: System Scale */}
            <div className="bg-[#10246F] border border-white/15 rounded p-6 sm:p-8 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2 font-serif">
                <span className="w-6 h-6 rounded bg-[#2E6BFF] text-white text-xs flex items-center justify-center font-mono">2</span>
                Choose Infrastructure &amp; Capacity Scale
              </h3>
              <p className="text-sm text-white/70 mb-6 font-light">Select your target operational scale and SLA requirement.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SCALES.map((scale) => {
                  const isSelected = selectedScale.id === scale.id;
                  return (
                    <button
                      key={scale.id}
                      onClick={() => setSelectedScale(scale)}
                      className={`p-4 rounded border text-left transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#0B132B] border-[#2E6BFF]'
                          : 'bg-[#182B8C]/60 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <span className="text-[11px] font-mono font-semibold uppercase text-white bg-[#2E6BFF] px-2 py-0.5 rounded">
                        {scale.tag}
                      </span>
                      <h4 className="font-semibold text-white mt-2 mb-1 text-sm font-serif">{scale.name}</h4>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Add-on Capabilities */}
            <div className="bg-[#10246F] border border-white/15 rounded p-6 sm:p-8 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2 font-serif">
                <span className="w-6 h-6 rounded bg-[#2E6BFF] text-white text-xs flex items-center justify-center font-mono">3</span>
                Optional Advanced Add-ons
              </h3>
              <p className="text-sm text-white/70 mb-6 font-light">Select specialized modules to integrate into your build.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`cursor-pointer p-4 rounded border flex items-center justify-between transition-all duration-200 ${
                        isChecked
                          ? 'bg-[#0B132B] border-[#2E6BFF]'
                          : 'bg-[#182B8C]/60 border-white/10 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded border flex items-center justify-center ${isChecked ? 'bg-[#2E6BFF] border-white' : 'border-white/30'}`}>
                          {isChecked && <CheckCircle2 className="w-4 h-4 text-white" />}
                        </div>
                        <span className="text-sm text-white font-medium">{addon.name}</span>
                      </div>
                      <span className="text-xs font-mono text-white/90 bg-white/10 px-2 py-1 rounded">
                        +${addon.cost.toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary / Output Card Column */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-[#10246F] border border-white/20 rounded p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-white uppercase tracking-wider font-semibold mb-4">
                <Sparkles className="w-4 h-4 text-[#2E6BFF]" />
                Estimate Summary
              </div>

              <h3 className="text-xl font-bold text-white mb-6 pb-4 border-b border-white/10 font-serif">
                {selectedType.title}
              </h3>

              {/* Price & Timeline Display */}
              <div className="space-y-6 mb-8">
                <div className="bg-[#182B8C] p-4 rounded border border-white/10">
                  <div className="text-xs text-white/70 mb-1 flex items-center gap-1.5 font-mono">
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    Estimated Budget Range
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-white font-mono tracking-tight">
                    ${(estimatedCost * 0.9).toLocaleString()} - ${(estimatedCost * 1.15).toLocaleString()}
                  </div>
                  <span className="text-[11px] text-white/60 font-light mt-1 block">Includes full architecture, QA, &amp; deployment</span>
                </div>

                <div className="bg-[#182B8C] p-4 rounded border border-white/10">
                  <div className="text-xs text-white/70 mb-1 flex items-center gap-1.5 font-mono">
                    <Clock className="w-4 h-4 text-[#2E6BFF]" />
                    Estimated Timeline
                  </div>
                  <div className="text-2xl font-bold text-white font-mono">
                    ~{estimatedWeeks} Weeks
                  </div>
                  <span className="text-[11px] text-white/60 font-light mt-1 block">Agile sprints with weekly demos</span>
                </div>

                {/* Selected Features List */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-white/70 uppercase tracking-wider block font-mono">Included Highlights:</span>
                  <ul className="text-xs text-white/80 space-y-1.5 font-light">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E6BFF] shrink-0" />
                      Scale: {selectedScale.name}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E6BFF] shrink-0" />
                      Dedicated Sr. Solution Architect
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E6BFF] shrink-0" />
                      Full Source Code &amp; IP Transfer
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => navigate('/contact', { state: { projectType: selectedType.title, estimatedCost, estimatedWeeks } })}
                className="w-full h-12 bg-[#2E6BFF] hover:bg-[#1C36B3] text-white font-semibold text-sm rounded border border-white/20 transition-all duration-200 flex items-center justify-center gap-2 group shadow-md"
              >
                Schedule Architecture Review
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-[11px] text-white/60 text-center mt-3 font-light">
                No obligation. Guaranteed response within 4 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


