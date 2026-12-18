import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import Logo from './Logo';

const LinkedInIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  const socialLinks = [
    { icon: LinkedInIcon, href: '#', label: 'LinkedIn' },
    { icon: GitHubIcon, href: '#', label: 'GitHub' },
    { icon: TwitterIcon, href: '#', label: 'X (Twitter)' },
  ];

  const companyLinks = [
    { label: 'About & Advisory', path: '/advisory' },
    { label: 'Services Overview', path: '/services' },
    { label: 'Products & Platforms', path: '/products' },
    { label: 'Domain Verticals', path: '/domains' },
    { label: 'Careers', path: '/careers' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'InvestorList', href: 'https://investorlist.com/' },
  ];

  const serviceLinks = [
    { label: 'Product Engineering', path: '/services' },
    { label: 'AI & Data Intelligence', path: '/services' },
    { label: 'Cloud & DevOps SRE', path: '/services' },
    { label: 'Enterprise Applications', path: '/services' },
    { label: 'Telecom OSS/BSS', path: '/services' },
    { label: 'Digital Transformation', path: '/services' },
  ];

  const productLinks = [
    { label: 'POTTERS NOVA ERP', path: '/products' },
    { label: 'POTTERS AURA AI™', path: '/products' },
    { label: 'FOTATO Commerce Platform', path: '/products' },
    { label: 'TRAXFLOW Forecourt Analytics', path: '/products' },
    { label: 'CATalytics Cylinder IoT', path: '/products' },
    { label: 'Embedded Vending Firmware', path: '/products' },
  ];

  const contactDetails = [
    { icon: Mail, label: 'Email', value: 'contact@potterssol.com', href: 'mailto:contact@potterssol.com' },
    { icon: Phone, label: 'Phone', value: '+1 (240) 351-1397', href: 'tel:+12403511397' },
    { icon: MapPin, label: 'US HQ', value: 'Odenton, Maryland, USA', href: null },
    { icon: Clock, label: 'Hours', value: 'Mon - Fri, 9 AM - 6 PM EST', href: null },
  ];

  return (
    <footer className="relative w-full overflow-hidden bg-[#050B15] border-t border-white/10 py-16 px-6 sm:px-12 lg:px-24 text-white">
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col">
        
        {/* Newsletter Section */}
        <div className="w-full max-w-[1280px] mx-auto p-8 sm:p-10 rounded-2xl border border-white/10 bg-[#07101F] shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 mb-16">
          <div className="space-y-2 max-w-xl text-left">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
              Stay Informed on Enterprise Technology
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Receive quarterly technical briefs, cloud modernization blueprints, and AI architecture analysis from Potters Solutions.
            </p>
          </div>

          <div className="w-full lg:w-auto flex flex-col space-y-2">
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:min-w-[420px]">
              <input
                type="email"
                placeholder="Enter corporate email"
                aria-label="Corporate Email Address"
                className="flex-1 h-11 bg-white/5 border border-white/15 focus:border-[#2457D6] focus:outline-none rounded-lg px-4 text-sm text-white font-light transition-all"
              />
              <button 
                type="button"
                className="group h-11 px-6 bg-[#2457D6] hover:bg-[#1D4ED8] text-white font-semibold text-sm rounded-lg shadow-sm transition-colors duration-200 flex items-center justify-center gap-1.5 shrink-0"
              >
                Subscribe
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
            <p className="text-[10px] text-slate-400 font-light text-left">
              By subscribing, you agree to our corporate privacy policy. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand Detail */}
          <div className="flex flex-col items-start text-left space-y-5">
            <Logo variant="footer" />

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light max-w-sm">
              Potters Solutions is a premier enterprise engineering firm building mission-critical software, AI platforms, and cloud architecture for global enterprise leaders.
            </p>

            <div className="flex gap-2.5 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 rounded-lg border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/30 transition-all duration-200 focus:outline-none"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="flex flex-col items-start text-left space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#93C5FD]">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300 font-light">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} (opens in new tab)`}
                      className="hover:text-white transition-colors block focus:outline-none"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <NavLink
                      to={link.path}
                      className="hover:text-white transition-colors block focus:outline-none"
                    >
                      {link.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col items-start text-left space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#93C5FD]">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300 font-light">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.path}
                    className="hover:text-white transition-colors block focus:outline-none"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Products */}
          <div className="flex flex-col items-start text-left space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#93C5FD]">
              Products
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300 font-light">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.path}
                    className="hover:text-white transition-colors block focus:outline-none"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Info */}
          <div className="flex flex-col items-start text-left space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#93C5FD]">
              Contact
            </h4>
            <ul className="space-y-3.5 text-sm font-light">
              {contactDetails.map((detail) => (
                <li key={detail.label} className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-md bg-white/10 border border-white/15 text-white mt-0.5 shrink-0">
                    <detail.icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                      {detail.label}
                    </span>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-slate-200 hover:text-white transition-colors block focus:outline-none"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-slate-200 block leading-tight">
                        {detail.value}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-xs text-slate-400 font-light gap-4">
          <p className="order-2 md:order-1">
            &copy; 2026 Potters Solutions Pvt Ltd. All Rights Reserved. Innovation @ Work.
          </p>
          <div className="flex flex-wrap justify-center gap-6 order-1 md:order-2">
            <NavLink to="/contact" className="hover:text-white transition-colors focus:outline-none">
              Privacy Policy
            </NavLink>
            <NavLink to="/contact" className="hover:text-white transition-colors focus:outline-none">
              Terms &amp; Conditions
            </NavLink>
            <NavLink to="/contact" className="hover:text-white transition-colors focus:outline-none">
              Security &amp; Compliance
            </NavLink>
          </div>
        </div>

      </div>
    </footer>
  );
}
