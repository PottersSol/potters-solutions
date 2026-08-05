import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Landmark, Activity, Cpu, Globe, Layers, CheckCircle2 } from 'lucide-react';

// Count-up counter for metrics row
const AnimatedMetric = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
    if (isNaN(numericValue)) {
      setCount(value);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const duration = 1800;
        const stepTime = Math.abs(Math.floor(duration / numericValue));
        const timer = setInterval(() => {
          start += 1;
          setCount(start);
          if (start >= numericValue) {
            clearInterval(timer);
            setCount(value);
          }
        }, Math.max(stepTime, 20));
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center select-none">
      <span className="text-4xl sm:text-5xl font-bold font-serif text-[#182B8C] tracking-normal mb-2">
        {count}
      </span>
      <span className="text-xs sm:text-sm font-semibold text-[#4A5568] uppercase tracking-wider font-mono">
        {label}
      </span>
    </div>
  );
};

// Reusable capability showcase card
const CapabilityCard = ({ icon: Icon, title, desc, tags, badge, delay }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const rx = (x / rect.width) - 0.5;
    const ry = (y / rect.height) - 0.5;
    setTilt({ x: rx * 4, y: ry * -4 });
    setGlow({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      animate={{
        rotateX: tilt.y,
        rotateY: tilt.x,
        y: isHovered ? -6 : 0
      }}
      className="group relative rounded border border-slate-200 bg-[#FFFFFF] shadow-sm hover:border-[#182B8C] hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col p-8 select-none text-left"
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#182B8C] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Header Info */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="w-12 h-12 rounded bg-[#182B8C]/10 text-[#182B8C] group-hover:bg-[#182B8C] group-hover:text-white flex items-center justify-center transition-all duration-300 shrink-0">
          <Icon className="w-5 h-5 transition-transform duration-300" />
        </div>
        <span className="text-[9px] font-mono font-semibold tracking-widest text-[#2E6BFF] bg-[#F7F9FC] border border-[rgba(24,43,140,0.08)] px-2.5 py-1 rounded uppercase">
          {badge}
        </span>
      </div>

      {/* Title & Description */}
      <div className="relative z-10 space-y-3 mb-6">
        <h3 className="text-xl font-bold text-[#111827] tracking-tight font-serif">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-[#4A5568] font-light leading-relaxed min-h-[48px]">
          {desc}
        </p>
      </div>

      {/* Capabilities List */}
      <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-6 border-t border-slate-100 mt-auto">
        {tags.map((tag) => (
          <span 
            key={tag}
            className="flex items-center gap-2 text-xs text-[#4A5568] group-hover:text-[#111827] transition-colors duration-200"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2E6BFF] shrink-0" />
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default function TrustedBy() {
  const industries = [
    {
      icon: Landmark,
      title: "Banking & FinTech",
      desc: "Sovereign transactional cores built for high-throughput clearance, digital payments, and real-time fraud engines.",
      tags: ["Core Banking", "Payments", "Fraud Analytics", "Digital Lending"],
      badge: "Enterprise Ready"
    },
    {
      icon: Activity,
      title: "Smart Healthcare",
      desc: "Federated clinical data platform architectures supporting patient gateways, hospital ERP systems, and secure HL7 flows.",
      tags: ["EHR Systems", "Hospital ERP", "Clinical Pipelines", "AI Diagnostics"],
      badge: "Secure & Compliant"
    },
    {
      icon: Cpu,
      title: "Industrial Manufacturing",
      desc: "Industry 4.0 MES automations linking smart factory sensors to predictive operations matrices.",
      tags: ["MES Platforms", "Supply Chain", "Factory Loops", "Edge Computing"],
      badge: "Industry 4.0"
    },
    {
      icon: Globe,
      title: "Government Platforms",
      desc: "Secure citizen record registries, cloud identity grids, and cloud migration frameworks.",
      tags: ["Citizen Portals", "ID Platform", "Secure Cloud", "GovCloud Standards"],
      badge: "Sovereign Cloud"
    },
    {
      icon: Layers,
      title: "Cloud Engineering",
      desc: "Multi-cluster enterprise Kubernetes platforms built with automated GitOps pipelines and 99.99% system SLAs.",
      tags: ["K8s Clusters", "GitOps CI/CD", "AWS / Azure", "SLA Optimization"],
      badge: "High Availability"
    }
  ];

  return (
    <section className="relative w-full py-[120px] px-6 sm:px-12 lg:px-24 bg-white border-t border-slate-200 overflow-hidden">
      
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-16 text-center space-y-4 max-w-3xl">
          <span className="text-xs font-mono tracking-widest text-[#2E6BFF] uppercase font-semibold block">
            Trusted Across Industries
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-normal text-[#111827] leading-tight">
            Trusted Engineering Partner
          </h2>
          <p className="text-base text-[#4A5568] font-light leading-relaxed max-w-2xl mx-auto">
            We support market leaders by deploying secure enterprise operating systems, clinical engines, factory automation grids, and high-availability cloud platforms.
          </p>
        </div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-20">
          {industries.map((ind, idx) => (
            <CapabilityCard
              key={ind.title}
              icon={ind.icon}
              title={ind.title}
              desc={ind.desc}
              tags={ind.tags}
              badge={ind.badge}
              delay={idx * 0.08}
            />
          ))}
        </div>

        {/* Trust Metrics Row */}
        <div className="w-full border-t border-b border-slate-200 py-6 bg-[#F7F9FC] rounded shadow-sm grid grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatedMetric value="150+" label="Enterprise Projects" />
          <AnimatedMetric value="12+" label="Industries Served" />
          <AnimatedMetric value="99.99%" label="System Availability" />
          <AnimatedMetric value="24×7" label="Engineering Support" />
        </div>

      </div>
    </section>
  );
}

