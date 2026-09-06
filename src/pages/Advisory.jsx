import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Heart, GraduationCap, ChevronDown, Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import PrimaryButton from '../components/ui/PrimaryButton';
import EngagementModels from '../components/EngagementModels/EngagementModels';

export default function Advisory() {
  const navigate = useNavigate();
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
      text: "Redefining expectations in technology consulting through outcome-owned roadmaps, milestone integrity, and measurable business impact."
    },
    {
      title: "Our Mission",
      text: "Empowering global enterprises with mission-critical cloud architecture, AI execution engines, and battle-tested software foundations."
    },
    {
      title: "Our Vision",
      text: "To be the premier engineering advisory firm trusted by visionary executives for digital transformation and architectural excellence."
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
    <div className="relative w-full min-h-screen bg-[#FAF9F6] text-[#536174] pt-32 pb-24 overflow-hidden">
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex flex-col space-y-24">
        
        {/* ==================== SECTION 1: HEADER & CORE VISION ==================== */}
        <div>
          <div className="text-left max-w-3xl mb-14 space-y-4">
            <span className="text-xs font-mono tracking-[0.2em] text-[#2457D6] uppercase font-bold block">
              Technical Leadership
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-[#111827] leading-tight"
            >
              Advisory Framework &amp; Values
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[#536174] font-light leading-relaxed text-base sm:text-lg max-w-2xl"
            >
              Strategic roadmaps designed to help modern organizations adopt containerization, cloud infrastructure, and cognitive intelligence securely and efficiently.
            </motion.p>
          </div>

          {/* 3 Core Goals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {targets.map((tgt) => (
              <Card key={tgt.title} hover={true} className="flex flex-col justify-between text-left border-slate-900/[0.07] bg-white p-7 shadow-[0_10px_30px_-6px_rgba(17,24,39,0.04),0_4px_10px_-2px_rgba(17,24,39,0.02)] rounded-xl">
                <div className="space-y-3">
                  <span className="text-xs font-mono tracking-[0.18em] uppercase font-bold text-[#2457D6]">
                    {tgt.title}
                  </span>
                  <p className="text-sm sm:text-base text-[#536174] font-light leading-relaxed">
                    {tgt.text}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ==================== SECTION 2: SPECIALIZED DOMAIN VERTICALS ==================== */}
        <div>
          <div className="text-left max-w-3xl mb-14 space-y-4">
            <span className="text-xs font-mono tracking-[0.2em] text-[#2457D6] uppercase font-bold block">
              Target Sectors
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-[#111827]">
              Specialized Domain Verticals
            </h2>
            <p className="text-[#536174] font-light leading-relaxed text-base sm:text-lg max-w-2xl">
              Industries where regulatory compliance, high availability, and scalability are critical business requirements.
            </p>
          </div>

          {/* Vertical Domain Rows */}
          <div className="flex flex-col gap-6">
            {sectors.map((sec, idx) => {
              const SecIcon = sec.icon;
              return (
                <motion.div
                  key={sec.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="w-full"
                >
                  <Card hover={false} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start sm:p-10 text-left w-full border-slate-900/[0.07] bg-white shadow-[0_12px_32px_-4px_rgba(17,24,39,0.04),0_4px_12px_-2px_rgba(17,24,39,0.02)] rounded-xl">
                    {/* Left side info */}
                    <div className="lg:col-span-4 flex flex-col items-start space-y-4">
                      <div className="w-12 h-12 rounded-lg bg-[#2457D6]/10 text-[#2457D6] flex items-center justify-center">
                        <SecIcon className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xl font-bold tracking-tight text-[#111827]">
                          {sec.title}
                        </h3>
                        <span className="text-[10px] font-mono tracking-widest text-[#7A8493] block uppercase font-semibold">
                          {sec.subtitle}
                        </span>
                      </div>
                    </div>

                    {/* Right side points */}
                    <div className="lg:col-span-8 space-y-5">
                      <p className="text-base text-[#536174] font-light leading-relaxed">
                        {sec.desc}
                      </p>

                      <div className="space-y-3 pt-5 border-t border-slate-900/[0.06]">
                        <h4 className="text-[10px] font-mono tracking-[0.18em] text-[#111827] font-semibold uppercase">
                          Compliance &amp; Implementation Blueprint
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {sec.points.map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2.5 text-sm text-[#536174]">
                              <div className="p-0.5 rounded-full bg-emerald-100 text-emerald-700 mt-0.5 shrink-0">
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
        </div>

      </div>

      {/* Embedded Engagement Models Section */}
      <div className="mt-24">
        <EngagementModels />
      </div>

      {/* ==================== SECTION 3: FAQ CHECKLIST ACCORDION ==================== */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 mt-24">
        <div className="text-left max-w-3xl mb-12 space-y-4">
          <span className="text-xs font-mono tracking-[0.2em] text-[#2457D6] uppercase font-bold block">
            FAQ Checklist
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-[#111827]">
            Frequently Asked Questions
          </h2>
          <p className="text-[#536174] font-light leading-relaxed text-base sm:text-lg max-w-2xl">
            Common questions regarding our security configurations, auditing standards, and technical governance protocols.
          </p>
        </div>

        {/* Accordion List */}
        <div className="w-full max-w-4xl space-y-3.5 mb-16">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-900/[0.07] overflow-hidden transition-all duration-200 shadow-[0_4px_12px_-2px_rgba(17,24,39,0.02)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-6 text-left text-base font-bold text-[#111827] transition-all hover:bg-slate-50 focus:outline-none"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-250 ${
                    isOpen ? 'rotate-180 text-[#2457D6]' : ''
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
                      <div className="p-6 pt-0 text-sm text-[#536174] leading-relaxed font-light border-t border-slate-900/[0.06] bg-[#F5F4EF]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Advisory CTA */}
        <div className="bg-[#F5F4EF] border border-slate-900/[0.07] rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-left shadow-sm">
          <div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#111827] mb-2">
              Ready to schedule an executive advisory audit?
            </h3>
            <p className="text-sm text-[#536174] font-light">
              Our principal architects provide comprehensive technical scoping and architectural reviews.
            </p>
          </div>
          <PrimaryButton
            onClick={() => navigate('/contact')}
            className="!h-12 px-8 shrink-0 bg-[#2457D6] hover:bg-[#1D4ED8]"
            icon={ArrowRight}
          >
            Schedule Advisory Call
          </PrimaryButton>
        </div>

      </div>
    </div>
  );
}
