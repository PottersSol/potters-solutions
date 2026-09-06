import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, CloudCog, Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';

export default function Capabilities() {
  const navigate = useNavigate();
  const capabilities = [
    {
      title: "Product Engineering",
      desc: "High-throughput API structures, distributed client dashboards, microservices architecture, and scalable front-end systems.",
      icon: Code2,
      tags: ["API Architectures", "Legacy Modernization", "Zero-Downtime Migration", "Sub-Millisecond Tuning"],
      items: [
        "Distributed API Architectures",
        "Legacy Codebase Modernization",
        "Zero-Downtime Database Migration",
        "Sub-Millisecond Performance Tuning"
      ]
    },
    {
      title: "AI & Data Intelligence",
      desc: "Enterprise large language models, custom predictive analytics, real-time telemetry processing, and automated operational AI pipelines.",
      icon: BrainCircuit,
      tags: ["Cognitive Kernels", "Vector Embeddings & RAG", "Automated Workflows", "Real-Time Anomaly Detection"],
      items: [
        "Cognitive Model Integration",
        "Vector Embeddings & RAG",
        "Automated Business Workflows",
        "Real-Time Anomaly Detection"
      ]
    },
    {
      title: "Cloud & DevOps SRE",
      desc: "Multi-cluster Kubernetes platforms, automated GitOps CI/CD pipelines, cloud cost optimization, and 99.99% availability SLAs.",
      icon: CloudCog,
      tags: ["AWS & Azure Multi-Region", "Docker & Kubernetes", "Terraform IaC", "24/7 Automated SRE"],
      items: [
        "AWS & Azure Multi-Region Clusters",
        "Docker & Kubernetes Orchestration",
        "Terraform Infrastructure as Code",
        "24/7 SRE & Automated Telemetry"
      ]
    }
  ];

  return (
    <section id="capabilities-section" className="relative w-full py-24 px-6 sm:px-12 lg:px-24 bg-[#FAF9F6] border-b border-slate-900/[0.07]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <SectionTitle 
          eyebrow="Core Capabilities"
          title="Built for Enterprise. Engineered for Scale."
          description="We become your long-term engineering partner, helping enterprise organizations design, scale, and maintain mission-critical software systems."
          align="center"
          theme="light"
        />

        {/* Capabilities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="h-full"
              >
                <Card 
                  hover={true}
                  className="bg-white border border-slate-900/[0.07] p-8 flex flex-col items-start h-full justify-between shadow-[0_12px_32px_-4px_rgba(17,24,39,0.04),0_4px_12px_-2px_rgba(17,24,39,0.02)] hover:border-[#2457D6]/30 transition-all rounded-xl"
                >
                  <div className="w-full text-left space-y-5">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-lg bg-[#2457D6]/10 text-[#2457D6] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Title & Desc */}
                    <div>
                      <h3 className="text-xl font-bold text-[#111827] tracking-tight mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#536174] font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    {/* Checklist */}
                    <ul className="space-y-2.5 pt-4 border-t border-slate-900/[0.06]">
                      {item.items.map((bullet, bidx) => (
                        <li key={bidx} className="flex items-center gap-2.5 text-xs text-[#111827] font-medium">
                          <div className="p-0.5 rounded-full bg-emerald-100 text-emerald-700 shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/services')}
                    className="mt-6 pt-4 border-t border-slate-900/[0.06] w-full flex items-center justify-between text-xs font-bold text-[#2457D6] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>View Engineering Details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </Card>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
