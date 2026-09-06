import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Menu, X, Box, Layers, AlertOctagon } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const productsHoverTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsProductsDropdownOpen(false);
        setIsMobileMenuOpen(false);
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleProductsMouseEnter = () => {
    if (productsHoverTimeoutRef.current) {
      clearTimeout(productsHoverTimeoutRef.current);
    }
    setIsProductsDropdownOpen(true);
  };

  const handleProductsMouseLeave = () => {
    productsHoverTimeoutRef.current = setTimeout(() => {
      setIsProductsDropdownOpen(false);
    }, 150);
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About & Advisory', path: '/advisory' },
    { label: 'Products', path: '/products', isDropdown: true },
    { label: 'Services', path: '/services' },
    { label: 'Domains', path: '/domains' },
    { label: 'Careers', path: '/careers' },
    { label: 'Contact', path: '/contact' },
  ];

  const productDropdownItems = [
    {
      name: 'POTTERS NOVA',
      desc: 'AI-native enterprise ERP & operations platform.',
      icon: Layers,
      path: '/products#nova',
    },
    {
      name: 'POTTERS AURA AI™',
      desc: 'Intelligent data control & anomaly telemetry.',
      icon: AlertOctagon,
      path: '/products#aura',
    },
    {
      name: 'FOTATO',
      desc: 'Multi-vendor digital commerce & marketplace ecosystem.',
      icon: Box,
      path: '/products#fotato',
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center bg-[#07101F] border-b border-white/10 transition-all duration-200 overflow-visible ${
        isScrolled ? 'shadow-xl shadow-black/40 bg-[#07101F]/95 backdrop-blur-md' : ''
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between overflow-visible">
        
        {/* Left: Logo */}
        <Logo isScrolled={isScrolled} />

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-3 ml-14 xl:ml-20" role="menubar">
          {navLinks.map((link) => {
            if (link.isDropdown) {
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={handleProductsMouseEnter}
                  onMouseLeave={handleProductsMouseLeave}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isProductsDropdownOpen}
                    className={`px-3.5 py-2 text-[14px] font-medium text-slate-300 hover:text-white flex items-center gap-1 transition-colors focus:outline-none ${
                      isProductsDropdownOpen ? 'text-white font-semibold' : ''
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <AnimatePresence>
                    {isProductsDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-76 rounded-xl border border-white/15 bg-[#111E36] shadow-2xl p-2 z-50 text-left"
                        role="menu"
                      >
                        {productDropdownItems.map((item) => (
                          <NavLink
                            key={item.name}
                            to={item.path}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors focus:outline-none"
                            role="menuitem"
                            onClick={() => setIsProductsDropdownOpen(false)}
                          >
                            <div className="p-2 rounded-md bg-[#07101F] border border-white/10 text-[#93C5FD] mt-0.5 shrink-0">
                              <item.icon className="w-4 h-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-white">
                                {item.name}
                              </span>
                              <span className="text-[11px] text-slate-400 font-light mt-0.5 leading-snug">
                                {item.desc}
                              </span>
                            </div>
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={link.label}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `px-3 py-2 text-[14px] transition-colors focus:outline-none ${
                  isActive 
                    ? 'text-white font-semibold' 
                    : 'font-medium text-slate-300 hover:text-white'
                }`}
                role="menuitem"
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right: Quick Utility Actions */}
        <div className="hidden lg:flex items-center gap-5 text-white text-sm font-medium shrink-0">
          
          {/* Search Trigger */}
          <button 
            type="button"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="flex items-center gap-1.5 hover:text-white transition-colors focus:outline-none text-slate-300"
            aria-label="Search site"
          >
            <Search className="w-4 h-4 text-slate-400" />
            <span className="text-xs">Search</span>
          </button>

          <span className="text-white/20">|</span>

          {/* Contact Scoping CTA */}
          <NavLink 
            to="/contact" 
            className="px-4 py-2 rounded-lg bg-[#2457D6] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-sm transition-all"
          >
            Get in Touch
          </NavLink>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-slate-200 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Quick Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-0 right-0 bg-[#07101F] border-b border-white/10 p-4 shadow-xl z-50"
          >
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search solutions, products, architectures, domains..."
                autoFocus
                className="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-base font-light"
              />
              <button 
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="text-xs text-slate-400 hover:text-white uppercase font-mono tracking-wider px-2 py-1 border border-white/20 rounded"
              >
                ESC
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-In Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-20 bg-black/70 backdrop-blur-xs z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.2 }}
              className="absolute top-0 right-0 w-80 h-[calc(100vh-80px)] bg-[#07101F] border-l border-white/10 p-6 flex flex-col space-y-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => {
                  if (link.isDropdown) {
                    return (
                      <div key={link.label} className="flex flex-col">
                        <div className="px-3 py-2 text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                          {link.label}
                        </div>
                        <div className="pl-4 flex flex-col space-y-1 border-l border-white/10 ml-3">
                          {productDropdownItems.map((item) => (
                            <NavLink
                              key={item.name}
                              to={item.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center gap-3 p-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                            >
                              {item.name}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={link.label}
                      to={link.path}
                      end={link.path === '/'}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) => `px-3 py-2.5 text-[15px] rounded-md transition-colors ${
                        isActive 
                          ? 'bg-white/10 text-white font-semibold' 
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </NavLink>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-white/10 mt-auto flex flex-col gap-3">
                <NavLink
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center w-full py-3 bg-[#2457D6] hover:bg-[#1D4ED8] text-white font-semibold text-sm rounded-lg shadow-sm transition-colors"
                >
                  Contact Enterprise Team
                </NavLink>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}