import React from 'react';
import Hero from '../components/Hero/Hero';
import TrustedBy from '../components/TrustedBy/TrustedBy';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Products from '../components/Products/Products';
import CaseStudies from '../components/CaseStudies/CaseStudies';
import GlobalPresence from '../components/GlobalPresence/GlobalPresence';
import CTA from '../components/CTA/CTA';

export default function Home() {
  return (
    <div className="w-full bg-[#FAF9F6] text-[#536174] flex flex-col selection:bg-[#2457D6]/20 selection:text-[#2457D6]">
      {/* 1. Hero (DARK — Neural Video & Editorial Headline) */}
      <Hero />

      {/* 2. Trust / Credibility (100% Full-Width Brand Marquee + Metrics Cards) */}
      <TrustedBy />

      {/* 3. What We Do / Core Engineering Pillars (WARM IVORY + WHITE SURFACES) */}
      <WhyChooseUs />

      {/* 4. Products & Platforms (WARM CREAM #F5F4EF — FOTATO, Potters ERP, Analytics) */}
      <Products />

      {/* 5. Case Studies & Measurable Outcomes (DARK #0C1628 — Real Proof & Metrics) */}
      <CaseStudies />

      {/* 6. Global Delivery Infrastructure (DARK #07101F — Rotating Globe & Regional Hubs HUD) */}
      <GlobalPresence />

      {/* 7. Final Action CTA (WARM IVORY #FAF9F6 — Conversation Trigger) */}
      <CTA />
    </div>
  );
}
