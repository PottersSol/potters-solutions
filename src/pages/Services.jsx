import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Briefcase, Layers, ShieldCheck, TrendingUp, Compass, ArrowRight, ChevronRight, Check } from 'lucide-react';
import PrimaryButton from '../components/ui/PrimaryButton';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

export default function Services() {
  const serviceList = [
    {
      id: "product-engineering",
      title: "Product Engineering",
      icon: Cpu,
      tagline: "High-performance architectures built for zero-downtime operations.",
      desc: "We design multi-zone cloud architectures, configure secure database networks, and deploy automated Site Reliability Engineering (SRE) templates. We make systems robust under peak stresses.",
      deliverables: [
        "Kubernetes & RedHat OpenShift cluster configurations.",
        "Automation pipelines (Terraform IaC, Ansible modules).",
        "Legacy containerization and zero-downtime migration workflows.",
        "Infrastructure optimization and performance tuning audits."
      ],
      tech: "AWS, Azure, Docker, Kubernetes, OpenShift, Terraform, GitOps"
    },
    {
      id: "ai-intelligence",
      title: "AI & Data Intelligence",
      icon: TrendingUp,
      tagline: "Quantitative ROI calculations and tech asset valuations.",
      desc: "Strategic valuation models for digital architectures, compute resource expenditure calculations, capital allocation advisory, and SaaS pricing matrix designs.",
      deliverables: [
        "Cloud ROI projection models and amortization charts.",
        "Technology stack valuation checklists.",
        "Optimized capital allocation plans.",
        "Product pricing modeling and contract sizing."
      ],
      tech: "Financial Models, Cost Amortization, Capex Strategy, Contract Scopes"
    },
    {
      id: "cloud-engineering",
      title: "Cloud Engineering",
      icon: Briefcase,
      tagline: "Operational governance for global tech centers.",
      desc: "Supporting the planning, setup, and governance of Global Capability Centers (GCC). We deploy build-operate-transfer (BOT) execution sprints and manage throughput metrics.",
      deliverables: [
        "GCC compliance structures and setup checklists.",
        "BOT operational frameworks and milestone maps.",
        "Engineering throughput optimization and agile training.",
        "SLA/OLA governance templates for distributed nodes."
      ],
      tech: "Agile Sprints, GCC Framework, BOT execution, SLAs"
    },
    {
      id: "enterprise-applications",
      title: "Enterprise Applications",
      icon: ShieldCheck,
      tagline: "Auditing compliance vulnerabilities before they disrupt operations.",
      desc: "Continuous security evaluations, container registry audits, identity and access management (IAM) reviews, and security framework compliance configurations.",
      deliverables: [
        "FedRAMP & HIPAA security standard mapping.",
        "Vulnerability evaluations for container registries.",
        "Identity access audits and role-based access control.",
        "Disaster recovery and high availability blueprints."
      ],
      tech: "SecOps, FedRAMP, HIPAA, AWS Security, IAM audits"
    },
    {
      id: "telecom-oss-bss",
      title: "Telecom OSS/BSS",
      icon: Layers,
      tagline: "Technical due diligence for tech portfolios.",
      desc: "In-depth codebase reviews, cost configuration checks, scaling limits audits, and IP protection evaluations for venture capital and private equity teams.",
      deliverables: [
        "Code quality and technical debt checklists.",
        "Infrastructure scaling feasibility and limit maps.",
        "IP ownership validation and security posture checks.",
        "Integration viability audits."
      ],
      tech: "Venture Audits, Code Inspection, Tech Debt Sizing, IP Audits"
    },
    {
      id: "digital-transformation",
      title: "Digital Transformation",
      icon: Compass,
      tagline: "Establishing authority positioning for enterprise software.",
      desc: "Helping enterprise-grade product engineering firms build authority positioning, configure ABM lead funnels, and construct case proof systems.",
      deliverables: [
        "Account-Based Marketing (ABM) funnel structures.",
        "Case study blueprint formats and proof sheets.",
        "Technical whitepaper outline blueprints.",
        "Digital footprint authority visibility maps."
      ],
      tech: "ABM, Lead Funnels, Authority Blueprints, Case Proofs"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = serviceList[activeIndex];
  const ActiveIcon = activeService.icon;

  return (
    <div className="relative w-full min-h-screen bg-white text-[#4A5568] pt-32 pb-24 px-6 sm:px-12 lg:px-24 overflow-hidden">
      
      {/* Soft Background Decoration */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#F7F9FC] to-white pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        
        {/* Page Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[0.18em] text-[#2E6BFF] uppercase font-semibold block">
            Services Portfolio
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold font-serif tracking-normal text-[#111827] leading-tight"
          >
            Product Engineering &amp; Advisory Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#4A5568] font-light leading-relaxed text-base sm:text-lg max-w-2xl"
          >
            Deep-tier technical capabilities and strategic consultancy mapped to strict operational enterprise standards.
          </motion.p>
        </div>

        {/* Dynamic Multi-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Navigation Menu */}
          <div className="lg:col-span-4 flex flex-col space-y-3">
            {serviceList.map((svc, idx) => {
              const SvcIcon = svc.icon;
              const isActive = activeIndex === idx;
              return (
                <button
                  key={svc.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`group w-full flex items-center justify-between text-left p-4 sm:p-5 rounded border text-sm font-semibold transition-all duration-200 focus:outline-none ${
                    isActive
                      ? "bg-white border-[#182B8C] text-[#182B8C] shadow-sm font-bold"
                      : "bg-white border-slate-200 text-[#4A5568] hover:text-[#111827] hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2 rounded transition-all duration-250 ${
                      isActive ? "bg-[#182B8C] text-white" : "bg-[#182B8C]/10 text-[#182B8C]"
                    }`}>
                      <SvcIcon className="w-4 h-4 transition-transform duration-250" />
                    </div>
                    <span className="tracking-wide font-medium">{svc.title}</span>
                  </div>

                  <ChevronRight className={`w-4 h-4 text-[#4A5568] transition-all duration-200 ${
                    isActive ? "translate-x-1 text-[#182B8C]" : ""
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Details Panel */}
          <div className="lg:col-span-8 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <Card hoverLift={false} className="w-full sm:p-12 min-h-[500px] flex flex-col justify-between border-slate-200">
                  <div className="space-y-8 relative z-10">
                    {/* Category Tagline */}
                    <Badge>{activeService.tagline}</Badge>

                    {/* Header Title with Large Icon */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded bg-[#182B8C]/10 text-[#182B8C] flex items-center justify-center transition-all duration-250">
                        <ActiveIcon className="w-6 h-6" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold font-serif tracking-normal text-[#111827]">
                        {activeService.title}
                      </h2>
                    </div>

                    {/* Core Description */}
                    <p className="text-base sm:text-lg text-[#4A5568] font-light leading-relaxed max-w-3xl text-left">
                      {activeService.desc}
                    </p>

                    {/* Scope / Deliverables List */}
                    <div className="space-y-4 pt-8 border-t border-slate-100 text-left">
                      <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[#111827] font-semibold">
                        Deliverables &amp; Scope
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {activeService.deliverables.map((del, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2.5 text-sm text-[#4A5568]"
                          >
                            <div className="p-0.5 rounded bg-[#182B8C]/10 text-[#182B8C] mt-0.5 border border-[#182B8C]/20">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <span className="leading-relaxed font-light">{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer specs tag details */}
                  <div className="mt-12 pt-6 border-t border-slate-100 relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#4A5568] block">
                        Technologies &amp; Standards
                      </span>
                      <span className="text-sm font-semibold text-[#111827] tracking-wide font-sans">
                        {activeService.tech}
                      </span>
                    </div>

                    <PrimaryButton
                      onClick={() => window.location.hash = '#/contact'}
                      className="!h-[44px] px-6 w-full sm:w-auto"
                      icon={ArrowRight}
                    >
                      <span className="text-xs font-semibold">Request Integration Scoping</span>
                    </PrimaryButton>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}

