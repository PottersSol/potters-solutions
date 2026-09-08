import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Radio, Shield, Activity, Server, Cpu, ChevronRight } from 'lucide-react';
import globeVideo from '../../assets/glowing_globe.mp4';

const OFFICIAL_NODES = [
  {
    id: 'us',
    regionGroup: 'US',
    name: 'North America HQ',
    country: 'USA (Maryland)',
    city: 'Maryland, USA',
    timezone: 'UTC -5 (EST)',
    status: 'Active (Global HQ)',
    ping: '12 ms',
    uptime: '99.999%',
    specs: ['Executive Engineering Lead', 'SOC2 / ISO 27001 Certified Core', 'Primary Client Advisory']
  },
  {
    id: 'canada',
    regionGroup: 'US',
    name: 'Canada Innovation Hub',
    city: 'Toronto, Canada',
    timezone: 'UTC -5 (EST)',
    status: 'Active (Development)',
    ping: '16 ms',
    uptime: '99.99%',
    specs: ['AI Vector Engineering', 'Cloud Data Analytics', 'Enterprise SaaS Scale']
  },
  {
    id: 'uk',
    regionGroup: 'EU',
    name: 'Europe HQ',
    city: 'London, UK',
    timezone: 'UTC +0 (GMT)',
    status: 'Active (Regional HQ)',
    ping: '24 ms',
    uptime: '99.999%',
    specs: ['GDPR & EU Audit Standards', 'FinTech & Banking Architectures', 'Nearshore Client Scoping']
  },
  {
    id: 'germany',
    regionGroup: 'EU',
    name: 'DACH Engineering Hub',
    city: 'Frankfurt, Germany',
    timezone: 'UTC +1 (CET)',
    status: 'Active (Operational)',
    ping: '22 ms',
    uptime: '99.99%',
    specs: ['Industrial Firmware Gating', 'Automotive & Telemetry', 'High Throughput Clusters']
  },
  {
    id: 'india',
    regionGroup: 'INDIA',
    name: 'India R&D & Delivery Hub',
    city: 'Bengaluru, India',
    timezone: 'UTC +5:30 (IST)',
    status: 'Active (Primary R&D)',
    ping: '18 ms',
    uptime: '99.999%',
    specs: ['24/7 Global SRE & Operations', 'AI & Machine Learning Core', 'Enterprise Custom Software']
  },
  {
    id: 'singapore',
    regionGroup: 'APAC',
    name: 'APAC Regional Hub',
    city: 'Singapore',
    timezone: 'UTC +8 (SGT)',
    status: 'Active (Regional Hub)',
    ping: '34 ms',
    uptime: '99.99%',
    specs: ['Retail & Commerce Engines', 'APAC Distributed Clusters', 'Low-Latency Gateways']
  },
  {
    id: 'japan',
    regionGroup: 'APAC',
    name: 'East Asia Tech Hub',
    city: 'Tokyo, Japan',
    timezone: 'UTC +9 (JST)',
    status: 'Active (Operational)',
    ping: '38 ms',
    uptime: '99.99%',
    specs: ['Predictive Neural Models', 'High-Reliability Architectures', 'Edge Computing Nodes']
  },
  {
    id: 'australia',
    regionGroup: 'APAC',
    name: 'Oceania Operations Node',
    city: 'Sydney, Australia',
    timezone: 'UTC +10 (AEST)',
    status: 'Active (Operational)',
    ping: '45 ms',
    uptime: '99.95%',
    specs: ['Follow-The-Sun Support', 'Mining & Energy Cloud Systems', 'Sovereign Data Storage']
  },
  {
    id: 'uae',
    regionGroup: 'ME',
    name: 'Middle East Regional Hub',
    city: 'Dubai, UAE',
    timezone: 'UTC +4 (GST)',
    status: 'Active (Regional Hub)',
    ping: '29 ms',
    uptime: '99.99%',
    specs: ['Smart Infrastructure Systems', 'Energy & Petroleum Telemetry', 'Rapid Onsite Scoping']
  },
  {
    id: 'brazil',
    regionGroup: 'LATAM',
    name: 'LATAM Delivery Hub',
    timezone: 'UTC -3 (BRT)',
    status: 'Active (Operational)',
    ping: '42 ms',
    uptime: '99.95%',
    specs: ['Nearshore Integration', 'DevOps & Infrastructure', 'Cross-Border Telecom']
  }
];

export default function GlobalPresence() {
  const [selectedNode, setSelectedNode] = useState(OFFICIAL_NODES[0]);
  const [selectedRegionFilter, setSelectedRegionFilter] = useState('US');

  const regionFilters = ['US', 'EU', 'INDIA', 'APAC', 'ME', 'LATAM'];

  const handleRegionClick = (region) => {
    setSelectedRegionFilter(region);
    const firstInRegion = OFFICIAL_NODES.find(n => n.regionGroup === region);
    if (firstInRegion) setSelectedNode(firstInRegion);
  };

  return (
    <section id="global-presence" className="relative w-full min-h-[820px] flex items-center py-20 px-6 sm:px-12 lg:px-24 bg-[#07101F] text-white border-b border-white/10 overflow-hidden select-none">
      
      {/* Globe Video Background - Zoomed Out & Centered for full spherical clarity */}
      <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen flex items-center justify-center opacity-85">
        <video 
          src={globeVideo} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-contain scale-95 sm:scale-100 lg:scale-[1.02] drop-shadow-[0_0_50px_rgba(36,87,214,0.3)]" 
        />
      </div>

      {/* Gentle Edge Blends Only */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#07101F] via-transparent to-[#07101F] z-0 pointer-events-none opacity-75" />
      <div className="absolute inset-0 bg-grid-dark pointer-events-none opacity-30 z-0" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 h-full">
        
        {/* Left Side: Header & Overview */}
        <div className="lg:w-1/2 flex flex-col items-start space-y-6 text-left">
          <span className="text-xs font-mono tracking-[0.2em] text-[#93C5FD] font-bold uppercase block">
            Across Timezones
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white leading-[1.14]">
            Global Delivery<br />Infrastructure
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-xl">
            Our engineering teams collaborate seamlessly across continents, providing 24/7 delivery, enterprise SRE support, and rapid innovation across all timezones.
          </p>
          
          <div className="flex flex-wrap items-center gap-6 mt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2457D6]/20 flex items-center justify-center border border-[#2457D6]/40 text-[#93C5FD]">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-mono">Network SLA</span>
                <span className="block font-mono text-white font-bold">99.999%</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-500/40 text-emerald-400">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-mono">Live Nodes</span>
                <span className="block font-mono text-white font-bold">10 Global Hubs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Information HUD */}
        <div className="lg:w-5/12 flex flex-col justify-center space-y-8 bg-[#0C1628]/90 border border-white/15 p-8 rounded-2xl backdrop-blur-md shadow-2xl">
          
          {/* Region Filters */}
          <div className="space-y-3 text-left">
            <span className="text-[10px] font-mono tracking-widest text-[#93C5FD] uppercase font-bold block">
              Select Region
            </span>
            <div className="flex flex-wrap gap-2">
              {regionFilters.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => handleRegionClick(reg)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-mono font-semibold transition-all duration-200 ${
                    selectedRegionFilter === reg
                      ? 'bg-[#2457D6] text-white shadow-md border border-[#2457D6]'
                      : 'bg-white/5 text-slate-300 hover:text-white border border-white/10 hover:border-white/30'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-5 text-left"
            >
              
              {/* Active Badge & Ping */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {selectedNode.status}
                </span>
                <span className="text-xs font-mono text-[#159EBA] font-semibold flex items-center gap-1">
                  <Radio className="w-3.5 h-3.5" /> {selectedNode.ping}
                </span>
              </div>

              {/* Office Name & Location */}
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {selectedNode.name}
                </h3>
              {selectedNode.city && (
                <p className="text-sm text-slate-300 flex items-center gap-1.5 mt-1 font-light">
                  <MapPin className="w-3.5 h-3.5 text-[#93C5FD]" />
                  {selectedNode.city}
                </p>
              )}
              </div>

              {/* Key Metrics */}
              <div className="flex items-center gap-8 pt-3 border-t border-white/10 text-xs font-mono">
                <div>
                  <span className="text-slate-400 block uppercase tracking-wider text-[10px] mb-0.5">Timezone</span>
                  <span className="text-white font-bold">{selectedNode.timezone}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase tracking-wider text-[10px] mb-0.5">SLA Uptime</span>
                  <span className="text-emerald-400 font-bold">{selectedNode.uptime}</span>
                </div>
              </div>

              {/* Operational Capabilities */}
              <div className="space-y-2.5 pt-2">
                <h4 className="text-[10px] font-mono tracking-widest text-[#93C5FD] uppercase font-bold flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  Core Capabilities
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedNode.specs.map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-[#2457D6] shrink-0 mt-0.5" />
                      <span className="font-light">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          </AnimatePresence>

          <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-400">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            24/7 Follow-The-Sun SRE SLA
          </div>
          
        </div>

      </div>
    </section>
  );
}
