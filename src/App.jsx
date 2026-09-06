import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Advisory from './pages/Advisory';
import Products from './pages/Products';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Domains from './pages/Domains';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-[#334155] flex flex-col selection:bg-[#2563EB]/20 selection:text-[#2563EB]">
        {/* Navigation Header */}
        <Navbar />
        
        {/* Main Content Area */}
        <main id="main-content" className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/domains" element={<Domains />} />
            <Route path="/advisory" element={<Advisory />} />
            <Route path="/products" element={<Products />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}