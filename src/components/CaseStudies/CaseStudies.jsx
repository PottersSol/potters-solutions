import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { caseStudies } from '../../data/caseStudies';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import caseStudyVisual from '../../assets/case_study_visual.jpeg';

export default function CaseStudies() {
  const navigate = useNavigate();

  return (
    <section id="case-studies" className="relative w-full py-24 px-6 sm:px-12 lg:px-24 bg-[#0C1628] text-white border-b border-white/10 overflow-hidden">
      
      {/* Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none opacity-30" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-16 w-full">
          <SectionTitle 
            eyebrow="Case Studies"
            title="Measurable Business Impact Through Engineering"
            description="Every platform we build is engineered to solve complex operational challenges, increase system throughput, and generate long-term ROI."
            align="center"
            theme="dark"
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8 w-full mb-12 items-stretch">
          
          {/* Left Side: Dominant Featured Case Study Visual */}
          <div className="w-full lg:w-5/12 relative group rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#07101F] flex flex-col justify-end min-h-[420px]">
            <img 
              src={caseStudyVisual} 
              alt="Global Logistics Cloud Transformation Case Study" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07101F] via-[#07101F]/70 to-transparent z-10 pointer-events-none" />
            
            <div className="relative z-20 p-8 text-left text-white">
              <span className="text-[10px] font-mono tracking-widest text-[#93C5FD] uppercase bg-[#2457D6]/30 border border-[#2457D6]/50 backdrop-blur-md px-3 py-1 rounded-md mb-3 inline-block font-semibold">
                Featured Case Study
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-tight mb-2">
                Global Logistics Cloud Transformation
              </h3>
              <p className="text-xs text-slate-300 font-light mb-4 leading-relaxed">
                Modernizing multi-region supply chain telemetry with microsecond event pipelines, automated Kubernetes failovers, and 99.999% uptime.
              </p>
              
              <div className="space-y-1.5 mb-5 pt-3 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#159EBA] shrink-0" />
                  <span>Reduced processing latency from 450ms to 12ms</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#159EBA] shrink-0" />
                  <span>Zero-downtime cutover across 14 global warehouses</span>
                </div>
              </div>

              <button 
                type="button"
                onClick={() => navigate('/contact')}
                className="flex items-center gap-2 text-xs font-bold text-[#93C5FD] hover:text-white transition-colors"
              >
                Read Technical Scoping &rarr;
              </button>
            </div>
          </div>

          {/* Right Side: Supporting Case Studies Grid */}
          <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {caseStudies.slice(0, 4).map((caseStudy, idx) => (
              <motion.div
                key={caseStudy.project}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="h-full"
              >
                <Card
                  theme="dark"
                  hover={true}
                  className="bg-[#07101F] border-white/10 p-6 flex flex-col justify-between h-full text-left rounded-xl shadow-lg"
                >
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono tracking-wider text-[#93C5FD] uppercase bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md inline-block font-semibold">
                      {caseStudy.industry}
                    </span>

                    <div>
                      <h3 className="text-base font-bold text-white leading-snug">
                        {caseStudy.project}
                      </h3>
                      <p className="text-xs text-slate-300 font-light leading-relaxed mt-1.5 line-clamp-3">
                        {caseStudy.desc}
                      </p>
                    </div>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {caseStudy.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-auto border-t border-white/10">
                    <button 
                      type="button"
                      onClick={() => navigate('/contact')}
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] hover:text-white transition-colors"
                    >
                      <span>Request Case Architecture</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          
        </div>

      </div>
    </section>
  );
}
