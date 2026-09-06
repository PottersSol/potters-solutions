import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Users, Zap, Globe, Heart, Copy, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import Card from '../components/ui/Card';

const benefits = [
  {
    icon: Globe,
    title: 'Global Flexibility',
    desc: 'Remote and hybrid working models across continents with flexible scheduling.'
  },
  {
    icon: Heart,
    title: 'Comprehensive Coverage',
    desc: 'Health, wellness, and family support benefits tailored to each regional hub.'
  },
  {
    icon: Zap,
    title: 'Continuous Mastery',
    desc: 'Annual stipend for cloud certifications, architecture seminars, and advanced research.'
  },
  {
    icon: Users,
    title: 'Engineering Culture',
    desc: 'Transparent sprint velocities, code ownership, peer reviews, and technical hackathons.'
  }
];

export default function Careers() {
  const [copied, setCopied] = useState(false);
  const hrEmail = 'hr@potterssol.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(hrEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const getApplyMailto = () => {
    const subject = encodeURIComponent(`Job Application / Resume Submission - Potters Solutions`);
    const body = encodeURIComponent(
      `Dear HR Team at Potters Solutions,\n\nI am interested in exploring engineering opportunities at Potters Solutions.\n\nPlease find my resume, portfolio links, and summary of experience attached for your review.\n\nFull Name:\nPhone Number:\nPrimary Domain / Tech Stack:\nYears of Experience:\nPreferred Location (Remote / Hybrid / On-site):\nLinkedIn / GitHub Profile:\n\nBest regards,`
    );
    return `mailto:${hrEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="w-full bg-[#FAF9F6] text-[#536174] min-h-screen pt-32 pb-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header Section */}
        <div className="max-w-3xl text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#2457D6]/10 border border-[#2457D6]/20 text-[#2457D6] text-xs font-mono tracking-widest uppercase mb-4"
          >
            Careers at Potters Solutions
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-[#111827] mb-6 leading-tight"
          >
            Build the future of <span className="text-[#2457D6]">enterprise systems</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#536174] font-light max-w-2xl leading-relaxed"
          >
            We are always looking for passionate engineers, architects, and innovators. If you are interested in joining our team, send your resume directly to our HR recruitment desk.
          </motion.p>
        </div>

        {/* Primary Direct Resume Submission Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full bg-white border border-slate-900/[0.07] rounded-2xl p-8 sm:p-12 shadow-[0_16px_40px_-8px_rgba(17,24,39,0.05),0_4px_16px_-4px_rgba(17,24,39,0.02)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-left"
        >
          <div className="space-y-4 max-w-2xl">
            <div className="w-12 h-12 rounded-xl bg-[#2457D6]/10 text-[#2457D6] flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#111827] tracking-tight mb-2">
                Submit Your Resume Directly to HR
              </h2>
              <p className="text-sm sm:text-base text-[#536174] font-light leading-relaxed">
                Send your updated CV, portfolio links, and preferred domain directly to <span className="font-mono font-bold text-[#111827]">{hrEmail}</span>. Our recruitment team reviews every profile and reaches out directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF9F6] border border-slate-900/[0.07] text-xs font-mono text-[#111827]">
                <Mail className="w-3.5 h-3.5 text-[#2457D6]" />
                <span>{hrEmail}</span>
              </div>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-900/[0.07] hover:bg-slate-50 text-xs font-medium text-[#111827] transition-colors"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full lg:w-auto shrink-0">
            <a
              href={getApplyMailto()}
              className="inline-flex items-center justify-center gap-2 h-12 px-8 bg-[#2457D6] hover:bg-[#1D4ED8] text-white font-semibold text-sm rounded-lg shadow-sm transition-all duration-200"
            >
              <Mail className="w-4 h-4" />
              <span>Email Resume to HR</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Benefits & Culture Grid */}
        <div className="text-left">
          <div className="mb-8">
            <span className="text-xs font-mono tracking-widest text-[#2457D6] uppercase font-bold block mb-1">
              Why Potters Solutions
            </span>
            <h2 className="text-3xl font-serif font-bold tracking-tight text-[#111827]">
              Engineering Culture &amp; Growth
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <Card
                key={benefit.title}
                hover={true}
                className="p-6 text-left border-slate-900/[0.07] bg-white shadow-[0_10px_30px_-6px_rgba(17,24,39,0.04),0_4px_10px_-2px_rgba(17,24,39,0.02)] rounded-xl"
              >
                <div className="w-10 h-10 rounded-lg bg-[#2457D6]/10 flex items-center justify-center mb-4 text-[#2457D6]">
                  <benefit.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-[#111827] mb-1.5">{benefit.title}</h3>
                <p className="text-xs sm:text-sm text-[#536174] font-light leading-relaxed">{benefit.desc}</p>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
