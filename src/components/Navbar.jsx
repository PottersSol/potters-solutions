import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Globe, Menu, X, Box, Layers, AlertOctagon } from 'lucide-react';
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
    { label: 'About', path: '/advisory' },
    { label: 'Products', path: '/products', isDropdown: true },
    { label: 'Services', path: '/services' },
    { label: 'Industries', path: '/services#industries' },
    { label: 'Contact', path: '/contact' },
  ];

  const productDropdownItems = [
    {
      name: 'FOTATO',
      desc: 'Real-time logistics & execution engine.',
      icon: Box,
      path: '/products#fotato',
    },
    {
      name: 'Potters ERP',
      desc: 'Ledger-first resource planning platform.',
      icon: Layers,
      path: '/products#erp',
    },
    {
      name: 'India Analytics Error System',
      desc: 'Enterprise observability & debugger.',
      icon: AlertOctagon,
      path: '/products#iaes',
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center bg-[#182B8C] border-b border-white/10 transition-all duration-200 overflow-visible ${
        isScrolled ? 'shadow-md shadow-black/20' : ''
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between overflow-visible">
        
        {/* Left: Wireframe Logo */}
        <Logo />

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-2 xl:gap-4 ml-14 xl:ml-24" role="menubar">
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
                    aria-haspopup="true"
                    aria-expanded={isProductsDropdownOpen}
                    className={`px-3.5 py-2 text-[15px] font-medium text-white/80 hover:text-white flex items-center gap-1 transition-colors focus:outline-none ${
                      isProductsDropdownOpen ? 'text-white font-semibold' : ''
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5 text-white/60" />
                  </button>

                  <AnimatePresence>
                    {isProductsDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-72 rounded-md border border-white/15 bg-[#10246F] shadow-xl p-2 z-50"
                        role="menu"
                      >
                        {productDropdownItems.map((item) => (
                          <NavLink
                            key={item.name}
                            to={item.path}
                            className="flex items-start gap-3 p-3 rounded hover:bg-white/10 transition-colors focus:outline-none"
                            role="menuitem"
                            onClick={() => setIsProductsDropdownOpen(false)}
                          >
                            <div className="p-2 rounded bg-[#0B132B] border border-white/10 text-white mt-0.5">
                              <item.icon className="w-4 h-4" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-semibold text-white">
                                {item.name}
                              </span>
                              <span className="text-[10px] text-white/60 font-light mt-0.5">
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
                className={({ isActive }) => `px-3.5 py-2 text-[15px] transition-colors focus:outline-none ${
                  isActive 
                    ? 'text-white font-semibold' 
                    : 'font-medium text-white/80 hover:text-white'
                }`}
                role="menuitem"
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right: Utility Actions (Matching Reference Website Navbar: Search, Login, Globe, Menu) */}
        <div className="hidden lg:flex items-center gap-6 text-white/90 text-sm font-medium shrink-0">
          
          {/* Search Trigger */}
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="flex items-center gap-1.5 hover:text-white transition-colors focus:outline-none text-white/80"
            aria-label="Search site"
          >
            <Search className="w-4 h-4 text-white/70" />
            <span className="text-sm">Search</span>
          </button>

          <span className="text-white/20">|</span>

          {/* Login Link */}
          <NavLink 
            to="/contact" 
            className="hover:text-white transition-colors text-white/80 font-medium"
          >
            Login
          </NavLink>

          {/* Language Selector */}
          <button 
            className="flex items-center gap-1 hover:text-white transition-colors focus:outline-none text-white/80"
            aria-label="Select language"
          >
            <Globe className="w-4 h-4 text-white/70" />
          </button>

          {/* Nav menu icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-white/80 hover:text-white transition-colors focus:outline-none"
            aria-label="Toggle navigation drawer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-white/90 hover:text-white focus:outline-none"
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
            className="absolute top-20 left-0 right-0 bg-[#10246F] border-b border-white/10 p-4 shadow-xl z-50"
          >
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-white/50" />
              <input
                type="text"
                placeholder="Search solutions, products, industries..."
                autoFocus
                className="w-full bg-transparent text-white placeholder-white/40 focus:outline-none text-base font-light"
              />
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="text-xs text-white/60 hover:text-white uppercase font-mono tracking-wider px-2 py-1 border border-white/20 rounded"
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
            className="fixed inset-0 top-20 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.2 }}
              className="absolute top-0 right-0 w-80 h-[calc(100vh-80px)] bg-[#182B8C] border-l border-white/10 p-6 flex flex-col space-y-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => {
                  if (link.isDropdown) {
                    return (
                      <div key={link.label} className="flex flex-col">
                        <div className="px-3 py-2 text-xs font-mono uppercase tracking-wider text-white/50">
                          {link.label}
                        </div>
                        <div className="pl-4 flex flex-col space-y-1 border-l border-white/10 ml-3">
                          {productDropdownItems.map((item) => (
                            <NavLink
                              key={item.name}
                              to={item.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center gap-3 p-2.5 text-sm font-medium text-white/80 hover:text-white transition-colors"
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
                      className={({ isActive }) => `px-3 py-2.5 text-[15px] rounded transition-colors ${
                        isActive 
                          ? 'bg-white/10 text-white font-semibold' 
                          : 'text-white/80 hover:text-white hover:bg-white/5'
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
                  className="flex items-center justify-center w-full py-3 bg-[#2E6BFF] hover:bg-[#1C36B3] text-white font-semibold text-sm rounded border border-white/20 transition-colors"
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