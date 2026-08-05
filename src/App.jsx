import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Advisory from './pages/Advisory';
import Products from './pages/Products';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-[#0F172A] flex flex-col selection:bg-[#163035]/20 selection:text-[#163035]">
        {/* Navigation Header */}
        <Navbar />
        
        {/* Main Content Area */}
        <main id="main-content" className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/advisory" element={<Advisory />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}