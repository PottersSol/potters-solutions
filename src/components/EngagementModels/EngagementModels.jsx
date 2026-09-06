import React from 'react';
import { Rocket, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../ui/PrimaryButton';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import engagementImg from '../../assets/engagement_model.jpeg';

export default function EngagementModels() {
  const navigate = useNavigate();

  const models = [
    {
      icon: Rocket,
      title: "End-to-End Product Development",
      desc: "We take complete engineering ownership from product architecture and UX through full-stack development, QA automation, and continuous cloud deployment.",
      highlights: [
        "Product Discovery & Architecture Blueprint",
        "Full-Stack Web, Cloud & Mobile Engineering",
        "Automated CI/CD & Production SLA Delivery"
      ]
    },
    {
      icon: Users,
      title: "Dedicated Engineering Teams",
      desc: "Extend your engineering capability with senior solution architects, full-stack engineers, DevOps specialists, and AI researchers working as an embedded pod.",
      highlights: [
        "Dedicated Agile Sprints & Daily Standups",
        "Rapidly Scalable Senior Engineering Talent",
        "Transparent Sprint Velocity & Code Ownership"
      ]
    }
  ];

  return (
    <section id="engagement-models" className="relative w-full py-24 px-6 sm:px-12 lg:px-24 bg-[#FAF9F6] border-b border-slate-900/[0.07] overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-14">
        
        {/* Left Side: Visual Image Layout */}
        <div className="w-full lg:w-1/2 relative">
          <div className="relative rounded-2xl overflow-hidden border border-slate-900/[0.07] shadow-[0_16px_36px_-6px_rgba(17,24,39,0.06)] bg-white">
            <img 
              src={engagementImg} 
              alt="Potters Solutions Enterprise Engagement Models" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Right Side: Information */}
        <div className="w-full lg:w-1/2 space-y-8 text-left">
          <div>
            <SectionTitle 
              eyebrow="Commercial & Delivery Models"
              title="Flexible Engagement Aligned to Your Velocity"
              description="Whether you need a dedicated engineering pod or complete product lifecycle execution, our engagement structures adapt seamlessly to your organization."
              align="left"
              theme="light"
            />
          </div>

          <div className="space-y-5">
            {models.map((model, idx) => {
              const Icon = model.icon;
              return (
                <Card 
                  key={idx} 
                  hover={true}
                  className="border border-slate-900/[0.07] bg-white p-6 sm:p-7 flex flex-col sm:flex-row gap-5 items-start shadow-[0_10px_30px_-6px_rgba(17,24,39,0.04),0_4px_10px_-2px_rgba(17,24,39,0.02)] rounded-xl"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#2457D6]/10 text-[#2457D6] flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#111827] mb-2 tracking-tight">
                      {model.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#536174] font-light mb-4 leading-relaxed">
                      {model.desc}
                    </p>
                    <ul className="space-y-2">
                      {model.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs sm:text-sm text-[#111827]">
                          <CheckCircle2 className="w-4 h-4 text-[#2457D6] shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })}
          </div>

          <PrimaryButton
            onClick={() => navigate('/contact')}
            className="!h-12 px-8 bg-[#2457D6] hover:bg-[#1D4ED8]"
            icon={ArrowRight}
          >
            Discuss Commercial Engagement
          </PrimaryButton>

        </div>

      </div>
    </section>
  );
}
