import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, MapPin, Radio, Shield, Clock, Activity, Cpu, Server, ChevronRight } from 'lucide-react';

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
    capacity: 'Executive Engineering & Advisory',
    support: '24 / 7 / 365 Core Lead',
    coords: { x: 25.0, y: 37.0 },
    specs: ['Executive Engineering Lead', 'SOC2 / ISO 27001 Certified Core', 'Primary Client Advisory']
  },
  {
    id: 'canada',
    regionGroup: 'US',
    name: 'Canada Innovation Hub',
    country: 'Canada',
    city: 'Toronto, Canada',
    timezone: 'UTC -5 (EST)',
    status: 'Active (Development)',
    ping: '16 ms',
    uptime: '99.99%',
    capacity: 'Cloud AI & Data Science',
    support: '24 / 7 Regional Hub',
    coords: { x: 23.5, y: 28.0 },
    specs: ['AI Vector Engineering', 'Cloud Data Analytics', 'Enterprise SaaS Scale']
  },
  {
    id: 'brazil',
    regionGroup: 'LATAM',
    name: 'LATAM Delivery Hub',
    country: 'Brazil',
    city: 'São Paulo, Brazil',
    timezone: 'UTC -3 (BRT)',
    status: 'Active (Operational)',
    ping: '42 ms',
    uptime: '99.95%',
    capacity: 'DevOps & Integration',
    support: '24 / 7 Support',
    coords: { x: 36.0, y: 72.0 },
    specs: ['Nearshore Integration', 'DevOps & Infrastructure', 'Cross-Border Telecom']
  },
  {
    id: 'uk',
    regionGroup: 'EU',
    name: 'Europe HQ',
    country: 'United Kingdom',
    city: 'London, UK',
    timezone: 'UTC +0 (GMT)',
    status: 'Active (Regional HQ)',
    ping: '24 ms',
    uptime: '99.999%',
    capacity: 'FinTech & Banking Security',
    support: '24 / 7 Regional Coverage',
    coords: { x: 48.5, y: 29.0 },
    specs: ['GDPR & EU Audit Standards', 'FinTech & Banking Architectures', 'Nearshore Client Scoping']
  },
  {
    id: 'germany',
    regionGroup: 'EU',
    name: 'DACH Engineering Hub',
    country: 'Germany',
    city: 'Frankfurt, Germany',
    timezone: 'UTC +1 (CET)',
    status: 'Active (Operational)',
    ping: '22 ms',
    uptime: '99.99%',
    capacity: 'Industrial IoT & Embedded',
    support: '24 / 7 Tech Operations',
    coords: { x: 52.5, y: 30.0 },
    specs: ['Industrial Firmware Gating', 'Automotive & Telemetry', 'High Throughput Clusters']
  },
  {
    id: 'uae',
    regionGroup: 'ME',
    name: 'Middle East Regional Hub',
    country: 'UAE',
    city: 'Dubai, UAE',
    timezone: 'UTC +4 (GST)',
    status: 'Active (Regional Hub)',
    ping: '29 ms',
    uptime: '99.99%',
    capacity: 'GovTech & Logistics IoT',
    support: '24 / 7 Enterprise Support',
    coords: { x: 62.5, y: 43.0 },
    specs: ['Smart Infrastructure Systems', 'Energy & Petroleum Telemetry', 'Rapid Onsite Scoping']
  },
  {
    id: 'india',
    regionGroup: 'INDIA',
    name: 'India R&D & Delivery Hub',
    country: 'India',
    city: 'Bengaluru, India',
    timezone: 'UTC +5:30 (IST)',
    status: 'Active (Primary R&D)',
    ping: '18 ms',
    uptime: '99.999%',
    capacity: 'Full-Stack, AI & SRE Hub',
    support: '24 / 7 / 365 Non-Stop Delivery',
    coords: { x: 70.5, y: 47.0 },
    specs: ['24/7 Global SRE & Operations', 'AI & Machine Learning Core', 'Enterprise Custom Software']
  },
  {
    id: 'singapore',
    regionGroup: 'APAC',
    name: 'APAC Regional Hub',
    country: 'Singapore',
    city: 'Singapore',
    timezone: 'UTC +8 (SGT)',
    status: 'Active (Regional Hub)',
    ping: '34 ms',
    uptime: '99.99%',
    capacity: 'Cross-Border Infra & E-commerce',
    support: '24 / 7 Operations',
    coords: { x: 78.5, y: 57.0 },
    specs: ['Retail & Commerce Engines', 'APAC Distributed Clusters', 'Low-Latency Gateways']
  },
  {
    id: 'japan',
    regionGroup: 'APAC',
    name: 'East Asia Tech Hub',
    country: 'Japan',
    city: 'Tokyo, Japan',
    timezone: 'UTC +9 (JST)',
    status: 'Active (Operational)',
    ping: '38 ms',
    uptime: '99.99%',
    capacity: 'Cognitive & Predictive AI',
    support: '24 / 7 Tech Coverage',
    coords: { x: 86.5, y: 36.0 },
    specs: ['Predictive Neural Models', 'High-Reliability Architectures', 'Edge Computing Nodes']
  },
  {
    id: 'australia',
    regionGroup: 'APAC',
    name: 'Oceania Operations Node',
    country: 'Australia',
    city: 'Sydney, Australia',
    timezone: 'UTC +10 (AEST)',
    status: 'Active (Operational)',
    ping: '45 ms',
    uptime: '99.95%',
    capacity: 'Cloud Infrastructure & SRE',
    support: '24 / 7 Follow-the-Sun',
    coords: { x: 88.5, y: 77.0 },
    specs: ['Follow-The-Sun Support', 'Mining & Energy Cloud Systems', 'Sovereign Data Storage']
  }
];

const OFFICIAL_CONNECTIONS = [
  { from: 'us', to: 'uk', curve: -40, dur: '3.8s' },
  { from: 'us', to: 'germany', curve: -50, dur: '4.2s' },
  { from: 'us', to: 'india', curve: -80, dur: '5.2s' },
  { from: 'us', to: 'singapore', curve: 60, dur: '5.8s' },
  { from: 'us', to: 'japan', curve: -60, dur: '4.8s' },
  { from: 'us', to: 'australia', curve: 70, dur: '6.0s' },
  { from: 'us', to: 'uae', curve: -50, dur: '4.5s' },
  { from: 'us', to: 'brazil', curve: 30, dur: '3.6s' },
  { from: 'germany', to: 'india', curve: -30, dur: '3.9s' },
  { from: 'india', to: 'singapore', curve: -20, dur: '3.2s' },
  { from: 'india', to: 'australia', curve: 40, dur: '4.2s' },
  { from: 'singapore', to: 'japan', curve: -30, dur: '3.5s' }
];

export default function GlobalPresence() {
  const [selectedNode, setSelectedNode] = useState(OFFICIAL_NODES[0]);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [selectedRegionFilter, setSelectedRegionFilter] = useState('ALL');

  const regionFilters = ['ALL', 'US', 'EU', 'INDIA', 'APAC', 'ME', 'LATAM'];

  const handleRegionClick = (region) => {
    setSelectedRegionFilter(region);
    if (region !== 'ALL') {
      const firstInRegion = OFFICIAL_NODES.find(n => n.regionGroup === region);
      if (firstInRegion) setSelectedNode(firstInRegion);
    }
  };

  return (
    <section className="relative w-full py-[120px] px-6 sm:px-12 lg:px-24 bg-gradient-to-b from-[#182B8C] via-[#10246F] to-[#0B132B] text-white border-t border-white/10 overflow-hidden select-none">
      
      {/* Subtle Background Blueprint Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[520px] bg-[#2E6BFF]/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Background Ambient Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-white rounded-full"
            style={{
              top: `${(i * 19) % 100}%`,
              left: `${(i * 23) % 100}%`
            }}
            animate={{
              y: [0, -35, 0],
              opacity: [0.15, 0.45, 0.15]
            }}
            transition={{
              duration: 4 + (i % 5),
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* ==================== SECTION HEADER ==================== */}
        <div className="text-center space-y-4 max-w-3xl mb-16">
          <span className="text-xs font-mono tracking-[0.22em] text-[#2E6BFF] font-bold uppercase block">
            Across Timezones
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight text-white leading-tight">
            Across Timezones
          </h2>
          <p className="text-base sm:text-lg text-white/75 font-light leading-relaxed max-w-2xl mx-auto">
            Our global engineering teams collaborate seamlessly across continents, providing 24/7 delivery, enterprise support, and rapid innovation.
          </p>
        </div>

        {/* ==================== MAIN 70 / 30 LAYOUT ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          
          {/* ==================== LEFT (70%): OFFICIAL WORLD MAP ==================== */}
          <div className="lg:col-span-8 bg-[#0B132B]/85 backdrop-blur-xl border border-white/15 rounded-[24px] p-4 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[480px] sm:min-h-[540px]">
            
            {/* Map Top Bar Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4 relative z-20 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono tracking-widest text-white/90 uppercase font-semibold">
                  Global Delivery Infrastructure
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-white/70">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#2E6BFF]" /> Network SLA: 99.999%
                </span>
                <span className="hidden sm:inline-block text-white/30">|</span>
                <span className="hidden sm:flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-emerald-400" /> 10 Live Nodes
                </span>
              </div>
            </div>

            {/* MAP CONTAINER CANVAS WITH OFFICIAL UNCHANGED SVG GEOGRAPHY */}
            <div className="relative w-full aspect-[1024/568] my-auto flex items-center justify-center overflow-visible">
              
              {/* Official Unchanged World Map Background Asset */}
              <img 
                src="/assets/images/world_map_official.png" 
                alt="Official World Map" 
                className="absolute inset-0 w-full h-full object-contain opacity-35 filter drop-shadow-[0_0_15px_rgba(46,107,255,0.4)] pointer-events-none select-none"
              />

              {/* OVERLAY SVG FOR CONNECTION ARCS & NODE ANIMATIONS */}
              <svg 
                viewBox="0 0 1000 550" 
                className="absolute inset-0 w-full h-full object-contain overflow-visible"
              >
                <defs>
                  {/* Node Glowing Radial Gradients */}
                  <radialGradient id="officialNodeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="50%" stopColor="#2E6BFF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#2E6BFF" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* CONNECTION LINES & ANIMATED DATA PARTICLES */}
                <g>
                  {OFFICIAL_CONNECTIONS.map((conn, idx) => {
                    const fromNode = OFFICIAL_NODES.find(n => n.id === conn.from);
                    const toNode = OFFICIAL_NODES.find(n => n.id === conn.to);
                    if (!fromNode || !toNode) return null;

                    // Convert percentage coordinates to viewBox coords (1000 x 550)
                    const x1 = (fromNode.coords.x / 100) * 1000;
                    const y1 = (fromNode.coords.y / 100) * 550;
                    const x2 = (toNode.coords.x / 100) * 1000;
                    const y2 = (toNode.coords.y / 100) * 550;

                    const mx = (x1 + x2) / 2;
                    const my = (y1 + y2) / 2 + conn.curve;
                    const pathD = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;

                    const pathId = `off-path-${idx}`;
                    const isHighlighted = selectedNode.id === fromNode.id || selectedNode.id === toNode.id;

                    return (
                      <g key={idx}>
                        {/* Curved Bezier Connection Line */}
                        <path
                          id={pathId}
                          d={pathD}
                          fill="none"
                          stroke={isHighlighted ? "#2E6BFF" : "rgba(255, 255, 255, 0.4)"}
                          strokeWidth={isHighlighted ? "2" : "1.2"}
                          strokeDasharray="4 4"
                          className="transition-colors duration-300"
                        />

                        {/* Animated Travelling Data Particle */}
                        <circle r={isHighlighted ? "3.5" : "2.5"} fill="#FFFFFF">
                          <animateMotion
                            dur={conn.dur}
                            repeatCount="indefinite"
                            rotate="auto"
                          >
                            <mpath href={`#${pathId}`} />
                          </animateMotion>
                        </circle>
                      </g>
                    );
                  })}
                </g>

                {/* GLOWING LOCATION NODES */}
                {OFFICIAL_NODES.map((node) => {
                  const cx = (node.coords.x / 100) * 1000;
                  const cy = (node.coords.y / 100) * 550;
                  const isSelected = selectedNode.id === node.id;
                  const isHovered = hoveredNode === node.id;
                  const isDimmed = selectedRegionFilter !== 'ALL' && node.regionGroup !== selectedRegionFilter;

                  return (
                    <g 
                      key={node.id} 
                      className="cursor-pointer"
                      onClick={() => setSelectedNode(node)}
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      opacity={isDimmed ? 0.25 : 1}
                    >
                      {/* Outer Pulsing Ripple Animation */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r="6"
                        fill="none"
                        stroke="#2E6BFF"
                        strokeWidth="1.5"
                        opacity="0.6"
                      >
                        <animate
                          attributeName="r"
                          values="6;22;6"
                          dur="3s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.8;0;0.8"
                          dur="3s"
                          repeatCount="indefinite"
                        />
                      </circle>

                      {/* Glow Radial Aura */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected || isHovered ? "18" : "12"}
                        fill="url(#officialNodeGlow)"
                        className="transition-all duration-300"
                      />

                      {/* Node Center Dot */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected || isHovered ? "7" : "4.5"}
                        fill={isSelected ? "#2E6BFF" : "#FFFFFF"}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        className="transition-all duration-300 drop-shadow-[0_0_10px_rgba(46,107,255,0.9)]"
                      />

                      <circle cx={cx} cy={cy} r="2" fill="#FFFFFF" />
                    </g>
                  );
                })}
              </svg>

              {/* HOVER TOOLTIP FLOATING OVER NODE */}
              <AnimatePresence>
                {hoveredNode && (() => {
                  const node = OFFICIAL_NODES.find(n => n.id === hoveredNode);
                  if (!node) return null;
                  return (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      style={{
                        position: 'absolute',
                        left: `${node.coords.x}%`,
                        top: `${node.coords.y}%`,
                        transform: 'translate(-50%, -125%)'
                      }}
                      className="pointer-events-none z-30 bg-[#0B132B]/95 backdrop-blur-md border border-white/20 px-3.5 py-2.5 rounded-xl shadow-2xl min-w-[170px] text-left"
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-bold text-white font-sans">{node.name}</span>
                      </div>
                      <div className="text-[11px] text-white/70 font-mono space-y-0.5">
                        <p>{node.city}</p>
                        <div className="flex items-center justify-between text-[10px] pt-1 text-white/90 border-t border-white/10 mt-1">
                          <span className="text-emerald-400 font-semibold">{node.status}</span>
                          <span className="text-blue-300 font-semibold">{node.timezone}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>

            </div>

            {/* Bottom Status Info Bar */}
            <div className="flex flex-wrap items-center justify-between text-xs font-mono text-white/70 pt-4 border-t border-white/10 relative z-20 gap-2">
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#2E6BFF]" />
                Selected Hub: <strong className="text-white font-sans">{selectedNode.name}</strong> ({selectedNode.city})
              </span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <Radio className="w-3.5 h-3.5 animate-pulse" /> Latency: {selectedNode.ping}
              </span>
            </div>

          </div>

          {/* ==================== RIGHT (30%): INFORMATION GLASS PANEL ==================== */}
          <div className="lg:col-span-4 bg-white/5 backdrop-blur-xl border border-white/15 rounded-[24px] p-6 sm:p-8 text-left shadow-2xl flex flex-col justify-between space-y-8 h-full">
            
            <div className="space-y-6">
              
              {/* Region Filter Buttons */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-[#2E6BFF] uppercase font-bold block">
                  Select Delivery Region
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {regionFilters.map((reg) => (
                    <button
                      key={reg}
                      onClick={() => handleRegionClick(reg)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all duration-200 ${
                        selectedRegionFilter === reg
                          ? 'bg-[#2E6BFF] text-white shadow-lg shadow-[#2E6BFF]/40 border border-white/30'
                          : 'bg-white/5 text-white/70 hover:bg-white/15 hover:text-white border border-white/10'
                      }`}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Region Detail Box */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                
                {/* Active Badge & Ping */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {selectedNode.status}
                  </span>
                  <span className="text-xs font-mono text-blue-300 font-semibold">
                    {selectedNode.ping}
                  </span>
                </div>

                {/* Office Name & Location */}
                <div>
                  <h3 className="text-2xl font-bold font-serif text-white tracking-tight">
                    {selectedNode.name}
                  </h3>
                  <p className="text-sm text-white/70 flex items-center gap-1.5 mt-1 font-light">
                    <MapPin className="w-4 h-4 text-[#2E6BFF] shrink-0" />
                    {selectedNode.city}
                  </p>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-white/50 block text-[10px] uppercase">Timezone</span>
                    <span className="text-white font-bold">{selectedNode.timezone}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-white/50 block text-[10px] uppercase">SLA Uptime</span>
                    <span className="text-emerald-400 font-bold">{selectedNode.uptime}</span>
                  </div>
                </div>

              </div>

              {/* Operational Capabilities Specs */}
              <div className="space-y-3 pt-2">
                <h4 className="text-[10px] font-mono tracking-widest text-white/90 uppercase font-bold flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-[#2E6BFF]" />
                  Core Engineering Capabilities
                </h4>
                <ul className="space-y-2.5 text-xs text-white/80">
                  {selectedNode.specs.map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5">
                      <div className="p-0.5 rounded bg-[#2E6BFF]/20 text-[#2E6BFF] mt-0.5 border border-[#2E6BFF]/30">
                        <ChevronRight className="w-3 h-3" />
                      </div>
                      <span className="leading-relaxed font-light">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Bottom SLA Callout */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#2E6BFF]/20 to-blue-600/10 border border-[#2E6BFF]/30 flex items-center justify-between text-xs mt-6">
              <div className="space-y-0.5">
                <span className="text-white font-bold block font-sans">24/7 Follow-The-Sun SLA</span>
                <span className="text-white/70 font-light text-[11px]">Continuous delivery &amp; real-time SRE.</span>
              </div>
              <Shield className="w-5 h-5 text-[#2E6BFF] shrink-0" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
