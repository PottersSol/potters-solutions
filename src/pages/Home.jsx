import React from 'react';
import Hero from '../components/Hero/Hero';
import TrustedBy from '../components/TrustedBy/TrustedBy';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Statistics from '../components/Statistics/Statistics';
import Capabilities from '../components/Capabilities/Capabilities';
import Products from '../components/Products/Products';
import Industries from '../components/Industries/Industries';
import Technology from '../components/Technology/Technology';
import SolutionEstimator from '../components/Estimator/SolutionEstimator';
import DeliveryProcess from '../components/DeliveryProcess/DeliveryProcess';
import CaseStudies from '../components/CaseStudies/CaseStudies';
import EngagementModels from '../components/EngagementModels/EngagementModels';
import GlobalPresence from '../components/GlobalPresence/GlobalPresence';
import CTA from '../components/CTA/CTA';

export default function Home() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#4A5568] flex flex-col selection:bg-[#163035]/20 selection:text-[#163035]">
      {/* 1. Hero Section (White) */}
      <Hero />

      {/* 2. Trusted By (#F8FAFC) */}
      <TrustedBy />

      {/* 3. Core Strengths / Why Choose Us (White) */}
      <WhyChooseUs />

      {/* 4. Statistics (#1E3A8A) */}
      <Statistics />

      {/* 5. Capabilities (White) */}
      <Capabilities />

      {/* 6. Products (#F8FAFC) */}
      <Products />

      {/* 7. Interactive IT Estimator (#0F172A) */}
      <SolutionEstimator />

      {/* 8. Industries (White) */}
      <Industries />

      {/* 9. Technologies (#1E3A8A) */}
      <Technology />

      {/* 10. Process (White) */}
      <DeliveryProcess />

      {/* 11. Case Studies (#F8FAFC) */}
      <CaseStudies />

      {/* 12. Engagement Models (White) */}
      <EngagementModels />

      {/* 13. Global Delivery (#1E3A8A) */}
      <GlobalPresence />

      {/* 14. Final CTA (White) */}
      <CTA />
    </div>
  );
}

