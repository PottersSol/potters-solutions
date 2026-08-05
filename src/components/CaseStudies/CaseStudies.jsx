import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { caseStudies } from '../../data/caseStudies';
import SectionTitle from '../ui/SectionTitle';

export default function CaseStudies() {
  return (
    <section className="relative w-full py-[100px] px-6 sm:px-12 lg:px-24 bg-[#F7F9FC] border-t border-slate-200 overflow-hidden">
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-16">
          <SectionTitle 
            eyebrow="Client Success"
            title="Delivering Business Impact Through Engineering"
            description="Every solution we build is designed to solve real business problems, improve operational efficiency, and create long-term value."
            align="center"
          />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-16">
          {caseStudies.map((caseStudy, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="group relative bg-white border border-slate-200 rounded p-8 shadow-sm hover:-translate-y-1 hover:border-[#182B8C] hover:shadow-md transition-all duration-250 flex flex-col justify-between min-h-[440px] text-left"
            >
              <div className="space-y-6">
                {/* Industry Badge */}
                <span className="text-[10px] font-mono tracking-widest text-[#2E6BFF] uppercase bg-[#F7F9FC] border border-[rgba(24,43,140,0.08)] px-2.5 py-1 rounded inline-block font-semibold">
                  {caseStudy.industry}
                </span>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#111827] leading-tight font-serif">
                    {caseStudy.project}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5568] font-light leading-relaxed">
                    {caseStudy.desc}
                  </p>
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {caseStudy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono text-[#4A5568] bg-[#F7F9FC] border border-slate-200 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <button className="flex items-center gap-1.5 text-sm font-semibold text-[#182B8C] hover:text-[#2E6BFF] transition-colors duration-250">
                  Read Case Study
                  <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Panel CTA */}
        <div className="w-full bg-[#182B8C] rounded p-8 sm:p-12 border border-white/10 flex flex-col lg:flex-row justify-between items-center gap-8 shadow-md">
          <div className="space-y-2 text-left w-full lg:max-w-2xl">
            <h3 className="text-2xl font-bold text-white font-serif">
              Let's Build Your Next Success Story
            </h3>
            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
              From product strategy to enterprise deployment, we partner with organizations to deliver measurable business outcomes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto items-stretch sm:items-center sm:justify-end">
            <button className="h-[48px] px-6 bg-[#2E6BFF] hover:bg-[#1C36B3] text-white text-sm font-semibold rounded border border-white/20 transition-all flex items-center justify-center gap-1.5 duration-200 shadow-sm">
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="h-[48px] px-6 bg-transparent border border-white/30 hover:border-white text-white text-sm font-semibold rounded transition-all duration-200 flex items-center justify-center">
              View All Case Studies
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

