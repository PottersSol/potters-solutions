import React, { useState } from 'react';
import { Cpu, Shield, Cloud, Smartphone, Globe, Sparkles, CheckCircle2, ArrowRight, Layers, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../ui/PrimaryButton';

const PROJECT_TYPES = [
  { id: 'cloud', title: 'Cloud & DevOps Architecture', icon: Cloud, desc: 'Kubernetes, AWS/Azure multi-cloud, microservices migration.' },
  { id: 'fullstack', title: 'Enterprise Software & Web', icon: Globe, desc: 'Scalable React/Node/Go platforms, high-throughput systems.' },
  { id: 'ai', title: 'AI & Data Engineering', icon: Cpu, desc: 'LLM kernels, predictive analytics, automated workflow models.' },
  { id: 'mobile', title: 'Mobile Applications', icon: Smartphone, desc: 'Flutter & Native iOS/Android with offline-sync capabilities.' },
  { id: 'security', title: 'Cybersecurity & Compliance', icon: Shield, desc: 'Zero-trust audit, SOC2/ISO readiness, penetration testing.' }
];

const SCALES = [
  { id: 'mvp', name: 'MVP / Fast Launch', tag: 'Standard Build' },
  { id: 'mid', name: 'Mid-Market Growth System', tag: 'Enhanced Scale' },
  { id: 'enterprise', name: 'Global Enterprise Core', tag: 'Mission Critical' }
];

const ADDONS = [
  { id: 'analytics', name: 'Real-time Analytics Engine' },
  { id: 'ai_addon', name: 'Custom AI Assistant / RAG' },
  { id: 'multi_region', name: 'Multi-Region High Availability' },
  { id: 'sla', name: '24/7 SLA & Dedicated Support' }
];

export default function SolutionEstimator({ onEstimateSelect, isEmbedded = false }) {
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

  const handleApplyEstimate = () => {
    if (onEstimateSelect) {
      onEstimateSelect({
        projectType: selectedType.title,
        scale: selectedScale.name,
        addons: selectedAddons
      });
    } else {
      navigate('/contact', { 
        state: { 
          projectType: selectedType.title, 
          scale: selectedScale.name
        } 
      });
    }
  };

  return (
    <section 
      id="solution-estimator" 
      className={`relative w-full ${isEmbedded ? 'p-0 bg-transparent' : 'py-24 px-6 sm:px-12 lg:px-24 bg-[#07101F] border-b border-white/10'} text-white overflow-hidden`}
    >
      {!isEmbedded && (
        <div className="absolute inset-0 bg-grid-dark pointer-events-none opacity-40" />
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#2457D6]/15 border border-[#2457D6]/30 text-[#93C5FD] font-mono text-xs font-semibold uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5 text-[#93C5FD]" />
            Interactive Architecture Scoping
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white mb-3">
            Build Your Tech Blueprint
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Select your technical requirements to generate a high-level architectural profile and request a detailed scoping document from our principal engineers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Step 1: Select Project Type */}
            <div className="bg-[#0C1628] border border-white/10 rounded-xl p-6 sm:p-7 shadow-lg">
              <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2.5">
                <span className="w-5 h-5 rounded bg-[#2457D6] text-white text-xs flex items-center justify-center font-mono font-bold">1</span>
                Select Core IT Domain
              </h3>
              <p className="text-xs text-slate-400 mb-5 font-light">Choose the primary technology solution required for your business.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {PROJECT_TYPES.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType.id === type.id;
                  return (
                    <div
                      key={type.id}
                      onClick={() => setSelectedType(type)}
                      className={`cursor-pointer p-4 rounded-lg border transition-all duration-200 text-left flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#111E36] border-[#2457D6] shadow-md ring-1 ring-[#2457D6]'
                          : 'bg-[#07101F]/70 border-white/10 hover:border-white/25 hover:bg-[#07101F]'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className={`p-2 rounded-md ${isSelected ? 'bg-[#2457D6] text-white' : 'bg-white/10 text-slate-300'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#93C5FD]" />}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm mb-1">{type.title}</h4>
                        <p className="text-xs text-slate-400 font-light leading-relaxed">{type.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: System Scale */}
            <div className="bg-[#0C1628] border border-white/10 rounded-xl p-6 sm:p-7 shadow-lg">
              <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2.5">
                <span className="w-5 h-5 rounded bg-[#2457D6] text-white text-xs flex items-center justify-center font-mono font-bold">2</span>
                Choose Operational Scale
              </h3>
              <p className="text-xs text-slate-400 mb-5 font-light">Select your target operational scale and SLA requirement.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {SCALES.map((scale) => {
                  const isSelected = selectedScale.id === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setSelectedScale(scale)}
                      className={`p-4 rounded-lg border text-left transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#111E36] border-[#2457D6] ring-1 ring-[#2457D6]'
                          : 'bg-[#07101F]/70 border-white/10 hover:border-white/25 hover:bg-[#07101F]'
                      }`}
                    >
                      <span className="text-[10px] font-mono font-semibold uppercase text-[#93C5FD] bg-[#2457D6]/20 border border-[#2457D6]/40 px-2 py-0.5 rounded">
                        {scale.tag}
                      </span>
                      <h4 className="font-semibold text-white mt-2.5 mb-1 text-sm">{scale.name}</h4>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Add-on Capabilities */}
            <div className="bg-[#0C1628] border border-white/10 rounded-xl p-6 sm:p-7 shadow-lg">
              <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2.5">
                <span className="w-5 h-5 rounded bg-[#2457D6] text-white text-xs flex items-center justify-center font-mono font-bold">3</span>
                Optional Advanced Add-ons
              </h3>
              <p className="text-xs text-slate-400 mb-5 font-light">Select specialized modules to integrate into your build.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`cursor-pointer p-3.5 rounded-lg border flex items-center justify-between transition-all duration-200 ${
                        isChecked
                          ? 'bg-[#111E36] border-[#2457D6]'
                          : 'bg-[#07101F]/70 border-white/10 hover:border-white/25 hover:bg-[#07101F]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${isChecked ? 'bg-[#2457D6] border-transparent' : 'border-white/30'}`}>
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                        </div>
                        <span className="text-xs sm:text-sm text-slate-200 font-medium">{addon.name}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary / Output Card Column */}
          <div className="lg:col-span-4 sticky top-28">
            <div className="bg-[#0C1628] border border-white/15 rounded-xl p-6 sm:p-7 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-mono text-[#93C5FD] uppercase tracking-wider font-semibold mb-3">
                <Sparkles className="w-4 h-4 text-[#93C5FD]" />
                Architecture Profile
              </div>

              <h3 className="text-lg font-bold text-white mb-1">
                {selectedScale.name}
              </h3>
              <p className="text-sm text-[#93C5FD] font-mono mb-5 pb-4 border-b border-white/10">
                {selectedType.title}
              </p>

              {/* Approach Display */}
              <div className="space-y-4 mb-6">
                <div className="bg-[#07101F] p-4 rounded-lg border border-white/10">
                  <div className="text-xs text-slate-400 mb-2 flex items-center gap-1.5 font-mono uppercase">
                    <FileText className="w-3.5 h-3.5 text-[#93C5FD]" />
                    Phase 1 Deliverable
                  </div>
                  <div className="text-sm font-semibold text-white leading-snug">
                    Comprehensive System Design &amp; Architecture Audit Document
                  </div>
                  <span className="text-[11px] text-slate-400 font-light mt-1.5 block">Prepared by our Principal Engineering Team</span>
                </div>

                {/* Selected Highlights */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block font-mono mb-3">Included Scope:</span>
                  <ul className="text-xs text-slate-300 space-y-2.5 font-light">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5" />
                      <span><strong>Domain:</strong> {selectedType.desc}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5" />
                      <span>Dedicated Technical Solution Architect</span>
                    </li>
                    {selectedAddons.length > 0 && (
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5" />
                        <span><strong>Add-ons:</strong> {selectedAddons.map(id => ADDONS.find(a => a.id === id)?.name).join(', ')}</span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <PrimaryButton
                onClick={handleApplyEstimate}
                className="w-full"
                icon={ArrowRight}
              >
                Request Architecture Review
              </PrimaryButton>

              <p className="text-[11px] text-slate-400 text-center mt-3 font-light">
                No obligation. Technical scoping response within 4 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
