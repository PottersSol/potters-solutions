import React from 'react';
import { motion } from 'framer-motion';
import { Code2, CloudCog, BrainCircuit, ShieldCheck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../ui/Card';

export default function WhyChooseUs() {
  const navigate = useNavigate();

  const services = [
    {
      icon: Code2,
      title: "Digital & Product Engineering",
      desc: "High-performance software platforms built with modern architectures and enterprise-grade security."
    },
    {
      icon: CloudCog,
      title: "Cloud & Platform Engineering",
      desc: "Secure, scalable, and resilient cloud platforms across multi-cloud environments."
    },
    {
      icon: BrainCircuit,
      title: "AI & Data Engineering",
      desc: "AI-driven automation, predictive intelligence, and real-time analytics at enterprise scale."
    },
    {
      icon: ShieldCheck,
      title: "Managed Engineering Services",
      desc: "Dedicated engineering teams delivering continuous innovation and operational excellence."
    }
  ];

  return (
    <section id="what-we-do" className="relative w-full py-24 px-6 sm:px-12 lg:px-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto space-y-14">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono tracking-[0.2em] text-[#2457D6] font-bold uppercase block">
              WHAT WE DO
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#111827] tracking-tight leading-[1.18]">
              Engineering Excellence for<br className="hidden sm:block" /> Enterprise Outcomes
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#536174] font-light max-w-md leading-relaxed lg:pb-1">
            We combine deep domain expertise with advanced engineering practices to build secure, scalable, and intelligent solutions.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="h-full"
              >
                <Card
                  hover={true}
                  className="bg-white border border-slate-900/[0.07] p-7 flex flex-col justify-between h-full text-left rounded-xl shadow-[0_10px_30px_-6px_rgba(17,24,39,0.04),0_4px_10px_-2px_rgba(17,24,39,0.02)]"
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-lg bg-[#2457D6] text-white flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-lg font-bold text-[#111827] leading-snug">
                      {svc.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#536174] font-light leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/services')}
                    className="mt-6 pt-4 border-t border-slate-900/[0.06] flex items-center gap-1.5 text-xs font-bold text-[#2457D6] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>Learn more</span>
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
