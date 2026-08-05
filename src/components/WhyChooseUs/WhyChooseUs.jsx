import React from 'react';
import { motion } from 'framer-motion';
import { Code, Shield, Users } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

export default function WhyChooseUs() {
  const strengths = [
    {
      title: "Product Engineering",
      desc: "Custom front-ends, secure back-ends, and API layers built to scale under peak demand loads.",
      icon: Code
    },
    {
      title: "Enterprise Delivery",
      desc: "Rigorous standards, thorough testing, and ISO 27001 compliant lifecycles for total reliability.",
      icon: Shield
    },
    {
      title: "Long-Term Partnership",
      desc: "Ongoing platform iterations, active advisory support, and close alignment with your core team.",
      icon: Users
    }
  ];

  return (
    <section className="relative w-full py-[120px] bg-[#FFFFFF] border-t border-[rgba(24,43,140,0.06)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20">
        
        {/* Section Header */}
        <SectionTitle 
          eyebrow="Core Strengths"
          title="Why Modern Organizations Collaborate With Us"
          align="center"
        />

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {strengths.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
                className="group bg-white border border-[rgba(24,43,140,0.08)] rounded-[16px] p-8 shadow-[0_8px_24px_rgba(24,43,140,0.04)] hover:border-[#2E6BFF] hover:-translate-y-1.5 hover:shadow-[0_8px_24px_rgba(24,43,140,0.1)] transition-all duration-250 flex flex-col items-start space-y-6"
              >
                <div className="w-12 h-12 rounded-full bg-[rgba(46,107,255,0.08)] text-[#2E6BFF] flex items-center justify-center group-hover:scale-105 group-hover:rotate-[3deg] transition-transform duration-250">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-3 text-left">
                  <h3 className="text-[20px] font-bold text-[#111827] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[15px] font-light leading-[1.6] text-[#4A5568]">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
