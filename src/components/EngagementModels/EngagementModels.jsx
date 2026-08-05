import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Users, Lightbulb, ArrowRight } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

export default function EngagementModels() {
  const models = [
    {
      icon: Rocket,
      title: "End-to-End Product Development",
      desc: "We take ownership from product strategy and UX through engineering, deployment, and long-term support.",
      highlights: [
        "Product Discovery",
        "UI/UX Design",
        "Development",
        "QA",
        "Deployment"
      ],
      cta: "Learn More"
    },
    {
      icon: Users,
      title: "Dedicated Engineering Teams",
      desc: "Extend your organization with experienced developers, architects, QA engineers, DevOps specialists, and AI experts.",
      highlights: [
        "Full-time Teams",
        "Agile Delivery",
        "Transparent Communication",
        "Scalable Resources",
        "Continuous Support"
      ],
      cta: "Explore Teams"
    },
    {
      icon: Lightbulb,
      title: "Technology Consulting",
      desc: "Accelerate digital transformation with architecture reviews, cloud modernization, AI strategy, and enterprise consulting.",
      highlights: [
        "Cloud Strategy",
        "AI Roadmap",
        "Digital Transformation",
        "Architecture Review",
        "Platform Assessment"
      ],
      cta: "Talk to an Expert"
    }
  ];

  return (
    <section className="relative w-full py-[100px] px-6 sm:px-12 lg:px-24 bg-white border-t border-slate-200 overflow-hidden">
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-16">
          <SectionTitle 
            eyebrow="Engagement Models"
            title="Flexible Engagement Models Built Around Your Business"
            description="Every organization is different. Whether you need a dedicated engineering team, end-to-end product development, or technology consulting, we adapt to your business needs."
            align="center"
          />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-16">
          {models.map((card, idx) => {
            const CardIcon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                className="group relative bg-white border border-slate-200 rounded p-8 shadow-sm hover:-translate-y-1 hover:border-[#182B8C] hover:shadow-md transition-all duration-250 flex flex-col justify-between text-left"
              >
                <div className="space-y-6">
                  {/* Icon block */}
                  <div className="w-12 h-12 rounded bg-[#182B8C]/10 group-hover:bg-[#182B8C] text-[#182B8C] group-hover:text-white flex items-center justify-center transition-all duration-250">
                    <CardIcon className="w-6 h-6 transition-transform duration-250" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-[#111827] leading-tight font-serif">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#4A5568] font-light leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  {/* Bullet list */}
                  <ul className="space-y-3 pt-6 border-t border-slate-100 text-xs sm:text-sm text-[#4A5568]">
                    {card.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2E6BFF]" />
                        <span className="font-light">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button className="flex items-center gap-1.5 text-sm font-semibold text-[#182B8C] hover:text-[#2E6BFF] transition-colors duration-250">
                    {card.cta}
                    <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Information Banner */}
        <div className="w-full bg-[#F7F9FC] rounded p-8 sm:p-12 border border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-8 shadow-sm">
          <div className="space-y-2 text-left w-full lg:max-w-2xl">
            <h3 className="text-2xl font-bold text-[#111827] font-serif">
              Need a Custom Engagement Model?
            </h3>
            <p className="text-sm sm:text-base text-[#4A5568] font-light leading-relaxed">
              Every enterprise has unique delivery requirements. We'll help you choose the right engagement model based on your business goals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto items-stretch sm:items-center sm:justify-end">
            <button className="h-[48px] px-6 bg-[#182B8C] hover:bg-[#10246F] text-white text-sm font-semibold rounded transition-all flex items-center justify-center gap-1.5 duration-200 shadow-sm">
              Schedule a Consultation
            </button>
            <button className="h-[48px] px-6 bg-white border border-[#182B8C]/30 text-[#182B8C] hover:bg-[#182B8C]/5 text-sm font-semibold rounded transition-colors duration-200 flex items-center justify-center">
              Download Company Profile
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

