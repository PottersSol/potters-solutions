import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Briefcase, Layers, ShieldCheck, TrendingUp, Compass, ArrowRight, ChevronRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/ui/PrimaryButton';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Technology from '../components/Technology/Technology';
import DeliveryProcess from '../components/DeliveryProcess/DeliveryProcess';

export default function Services() {
  const navigate = useNavigate();
  const serviceList = [
    {
      id: "product-engineering",
      title: "Product Engineering",
      icon: Cpu,
      tagline: "High-performance architectures built for zero-downtime operations.",
      desc: "We design multi-zone cloud architectures, configure secure database networks, and deploy automated Site Reliability Engineering (SRE) templates. We make systems robust under peak enterprise loads.",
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
    <div className="relative w-full min-h-screen bg-[#FAF9F6] text-[#536174] pt-32 pb-24 overflow-hidden">
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 mb-24">
        
        {/* Page Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[0.2em] text-[#2457D6] uppercase font-bold block">
            Services Portfolio
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-[#111827] leading-tight"
          >
            Product Engineering &amp; Architecture Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#536174] font-light leading-relaxed text-base sm:text-lg max-w-2xl"
          >
            Deep technical capabilities, platform modernization, and cloud engineering mapped to rigorous enterprise security standards.
          </motion.p>
        </div>

        {/* Dynamic Multi-Column Interactive Services Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Navigation Menu */}
          <div className="lg:col-span-4 flex flex-col space-y-2.5">
            {serviceList.map((svc, idx) => {
              const SvcIcon = svc.icon;
              const isActive = activeIndex === idx;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group w-full flex items-center justify-between text-left p-4 rounded-xl border text-sm font-semibold transition-all duration-200 focus:outline-none ${
                    isActive
                      ? "bg-white border-[#2457D6] text-[#2457D6] shadow-sm ring-1 ring-[#2457D6]"
                      : "bg-[#F5F4EF] border-slate-900/[0.07] text-[#536174] hover:text-[#111827] hover:bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg transition-all duration-200 ${
                      isActive ? "bg-[#2457D6] text-white" : "bg-slate-200 text-[#536174]"
                    }`}>
                      <SvcIcon className="w-4 h-4" />
                    </div>
                    <span className="tracking-tight font-medium">{svc.title}</span>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-all duration-200 ${
                    isActive ? "translate-x-1 text-[#2457D6]" : "text-slate-400"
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
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="w-full"
              >
                <Card hover={false} className="w-full sm:p-10 min-h-[480px] flex flex-col justify-between border-slate-900/[0.07] bg-white shadow-[0_12px_32px_-4px_rgba(17,24,39,0.04),0_4px_12px_-2px_rgba(17,24,39,0.02)]">
                  <div className="space-y-6 relative z-10 text-left">
                    <Badge theme="light" variant="brand">{activeService.tagline}</Badge>

                    {/* Title with Icon */}
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-lg bg-[#2457D6]/10 text-[#2457D6] flex items-center justify-center">
                        <ActiveIcon className="w-6 h-6" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#111827]">
                        {activeService.title}
                      </h2>
                    </div>

                    {/* Description */}
                    <p className="text-base text-[#536174] font-light leading-relaxed max-w-3xl">
                      {activeService.desc}
                    </p>

                    {/* Scope / Deliverables List */}
                    <div className="space-y-3.5 pt-6 border-t border-slate-900/[0.06]">
                      <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[#111827] font-semibold">
                        Core Deliverables &amp; Scope
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeService.deliverables.map((del, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2.5 text-sm text-[#536174]"
                          >
                            <div className="p-0.5 rounded-full bg-emerald-100 text-emerald-700 mt-0.5 shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <span className="leading-relaxed font-light">{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer specs tag details */}
                  <div className="mt-8 pt-6 border-t border-slate-900/[0.06] relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#7A8493] block">
                        Technologies &amp; Frameworks
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#111827] tracking-tight">
                        {activeService.tech}
                      </span>
                    </div>

                    <PrimaryButton
                      onClick={() => navigate('/contact', { state: { projectType: activeService.title } })}
                      className="w-full sm:w-auto bg-[#2457D6] hover:bg-[#1D4ED8]"
                      icon={ArrowRight}
                    >
                      Request Architecture Scoping
                    </PrimaryButton>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>

      {/* Embedded Deep Specialized Sections */}
      <Technology />
      <DeliveryProcess />

      {/* Services Bottom Action Banner */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 mt-20 text-center">
        <div className="bg-[#F5F4EF] border border-slate-900/[0.07] rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-left shadow-sm">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#111827] mb-2">
              Ready to scope your engineering roadmap?
            </h3>
            <p className="text-sm text-[#536174] font-light">
              Connect directly with our principal architects for a technical consultation.
            </p>
          </div>
          <PrimaryButton
            onClick={() => navigate('/contact')}
            className="!h-12 px-8 shrink-0 bg-[#2457D6] hover:bg-[#1D4ED8]"
            icon={ArrowRight}
          >
            Schedule Consultation
          </PrimaryButton>
        </div>
      </div>

    </div>
  );
}
