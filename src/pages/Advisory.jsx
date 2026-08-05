import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Heart, GraduationCap, ChevronDown, Check } from 'lucide-react';
import Card from '../components/ui/Card';

export default function Advisory() {
  const sectors = [
    {
      title: "Government Sector Services",
      icon: Shield,
      subtitle: "Secure Platforms & Compliant Architectures",
      desc: "Delivering sovereign cloud architectures, modern database gates, and verified identity systems to state and federal agencies. Fully mapped to security validation checklists.",
      points: [
        "FedRAMP compliance validation for public platforms.",
        "Secure APIs and microservices for database access.",
        "Role-based authorization and encrypted storage layers.",
        "Continuous auditing and logging for system safety."
      ]
    },
    {
      title: "Healthcare Digital Platforms",
      icon: Heart,
      subtitle: "HIPAA Compliant EHR Integrations & Dashboards",
      desc: "Architecting high-availability databases, remote dashboard panels, and telemetry software to aggregate clinical and diagnostic datasets safely.",
      points: [
        "HIPAA data governance frameworks.",
        "Secure cloud telemetry for diagnostic nodes.",
        "EHR/EMR standard platform integrations.",
        "Medical analytics panels with active threat monitoring."
      ]
    },
    {
      title: "Education & Academic Portals",
      icon: GraduationCap,
      subtitle: "High-Concurrency Learning Management Systems",
      desc: "Developing billing gateways, enrollment portals, and database repositories to manage large student directories and digital commerce systems.",
      points: [
        "PCI-DSS compliant student billing systems.",
        "Scalable database architectures handling peak enrollment loads.",
        "Student record management gateways.",
        "LMS systems integration with secure APIs."
      ]
    }
  ];

  const targets = [
    {
      title: "Our Goal",
      text: "Redefining the expectations associated with business consulting. We deliver structured milestone plans mapped to direct growth."
    },
    {
      title: "Our Mission",
      text: "Empowering individuals and institutions with cloud strategies, custom automation systems, and outcome-owned roadmaps."
    },
    {
      title: "Our Vision",
      text: "To be the premier technical advisory firm, pioneering innovation and container integrations in every industry."
    }
  ];

  const faqs = [
    {
      q: "What standards are used to validate your cloud migrations?",
      a: "Our cloud migrations are governed by AWS Well-Architected Framework and CIS Benchmarks. We secure clusters with strict RBAC rules, isolated network namespaces, and automated DevSecOps validation pipelines."
    },
    {
      q: "Are the advisory architects certified?",
      a: "Yes. Our advisory leads hold principal status in SRE architectures and possess certifications in Kubernetes systems management (CKA, CKAD) and advanced cloud security architecture."
    },
    {
      q: "How do you ensure HIPAA compliance?",
      a: "HIPAA compliance is implemented through end-to-end data encryption (AES-256 at rest, TLS 1.3 in transit), strict IAM policies, automatic logging of database edits, and audited host nodes."
    }
  ];

  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  return (
    <div className="relative w-full min-h-screen bg-white text-[#4A5568] pt-32 pb-24 px-6 sm:px-12 lg:px-24 overflow-hidden">
      
      {/* Soft Background Decoration */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#F7F9FC] to-white pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        
        {/* ==================== SECTION 1: HEADER & CORE VISION ==================== */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[0.18em] text-[#2E6BFF] uppercase font-semibold block">
            Technical Leadership
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold font-serif tracking-normal text-[#111827] leading-tight"
          >
            Advisory Framework &amp; Values
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#4A5568] font-light leading-relaxed text-base sm:text-lg max-w-2xl"
          >
            Strategic roadmaps designed to help modern enterprises adopt containerization, cloud systems, and cognitive intelligence securely and scaling efficiently.
          </motion.p>
        </div>

        {/* 3 Core Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {targets.map((tgt) => (
            <Card key={tgt.title} className="flex flex-col justify-between text-left border-slate-200">
              <div className="space-y-4">
                <span className="text-xs font-mono tracking-[0.18em] uppercase font-semibold text-[#182B8C]">
                  {tgt.title}
                </span>
                <p className="text-sm sm:text-base text-[#4A5568] font-light leading-relaxed">
                  {tgt.text}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* ==================== SECTION 2: SPECIALIZED DOMAIN VERTICALS ==================== */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[0.18em] text-[#2E6BFF] uppercase font-semibold block">
            Target Sectors
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif tracking-normal text-[#111827]">
            Specialized Domain Verticals
          </h2>
          <p className="text-[#4A5568] font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Industries where regulatory compliance, high availability, security, and scalability are absolute requirements.
          </p>
        </div>

        {/* Vertical Domain Rows */}
        <div className="flex flex-col gap-8 mb-24">
          {sectors.map((sec, idx) => {
            const SecIcon = sec.icon;
            return (
              <motion.div
                key={sec.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="w-full"
              >
                <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start sm:p-12 text-left w-full border-slate-200">
                  {/* Left side brand info inside card */}
                  <div className="lg:col-span-4 flex flex-col items-start space-y-4 relative z-10">
                    <div className="w-12 h-12 rounded bg-[#182B8C]/10 text-[#182B8C] flex items-center justify-center transition-all duration-250">
                      <SecIcon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold tracking-normal text-[#111827] font-serif">
                        {sec.title}
                      </h3>
                      <span className="text-[10px] font-mono tracking-widest text-[#4A5568] block uppercase font-semibold">
                        {sec.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Right side scope and points */}
                  <div className="lg:col-span-8 space-y-6 relative z-10">
                    <p className="text-base sm:text-lg text-[#4A5568] font-light leading-relaxed">
                      {sec.desc}
                    </p>

                    <div className="space-y-3.5 pt-6 border-t border-slate-100">
                      <h4 className="text-[10px] font-mono tracking-[0.18em] text-[#111827] font-semibold uppercase">
                        Compliance &amp; Implementation Blueprint
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {sec.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-sm text-[#4A5568]">
                            <div className="p-0.5 rounded bg-[#182B8C]/10 text-[#182B8C] mt-0.5 border border-[#182B8C]/20">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <span className="leading-relaxed font-light">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* ==================== SECTION 3: FAQ CHECKLIST ACCORDION ==================== */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[0.18em] text-[#2E6BFF] uppercase font-semibold block">
            FAQ Checklist
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif tracking-normal text-[#111827]">
            Frequently Asked Questions
          </h2>
          <p className="text-[#4A5568] font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Common questions regarding our security configurations, auditing standards, and technical governance protocols.
          </p>
        </div>

        {/* Accordion List container */}
        <div className="w-full max-w-4xl space-y-4 mb-16">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded border border-slate-200 overflow-hidden transition-all duration-200 hover:border-[#182B8C] shadow-sm"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-6 text-left text-sm sm:text-base font-bold font-serif text-[#111827] transition-all hover:bg-[#F7F9FC] focus:outline-none focus:bg-[#F7F9FC]"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#4A5568] transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[#182B8C]' : ''
                  }`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-6 pt-0 text-sm text-[#4A5568] leading-relaxed font-light border-t border-slate-100 bg-[#F7F9FC]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

