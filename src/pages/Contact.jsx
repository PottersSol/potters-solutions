import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Card from '../components/ui/Card';
import PrimaryButton from '../components/ui/PrimaryButton';

export default function Contact() {
  const location = useLocation();
  const [selectedOffice, setSelectedOffice] = useState('na'); // 'na' or 'in'
  
  const offices = {
    na: {
      title: "North America Office",
      subtitle: "Headquarters",
      address: "1306 Tenbrook Rd, Odenton, Maryland, United States 21113",
      phone: "+1 (240) 351-1397",
      email: "contact@potterssol.com",
      hours: "Monday - Friday, 9:00 AM - 6:00 PM EST",
      mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3096.3989397686524!2d-76.70295112349141!3d39.097371571683416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7e3e7fde8b1e9%3A0xc39f8f2b7b51b3f!2s1306%20Tenbrook%20Rd%2C%20Odenton%2C%20MD%2021113%2C%20USA!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
    },
    in: {
      title: "India Office",
      subtitle: "Development Center",
      address: "26-45 & 26-45/1, Manjeera Grand, Chanikyapuri Co Madhapur, Hyderabad, Telangana, India 500 081",
      phone: "+1 (240) 351-1397",
      email: "contact@potterssol.com",
      hours: "Monday - Friday, 9:00 AM - 6:00 PM IST",
      mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.827236594247!2d78.38421867597148!3d17.42006790186175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93fb57aef9eb%3A0x6bd6bfdb2534a781!2sManjeera%20Grand%2C%20Chanakyapuri%20Co%20Op%20Society%2C%20Madhapur%2C%20Hyderabad%2C%20Telangana%20500081!5e0!3m2!1sen!2sin!4v1700000000001!5m2!1sen!2sin"
    }
  };

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    projectBrief: '',
    inquiryType: 'Cloud Innovation',
    otherTechArea: '',
    connectDate: ''
  });

  useEffect(() => {
    if (location.state && location.state.projectType) {
      setFormData((prev) => ({
        ...prev,
        inquiryType: location.state.projectType,
        projectBrief: `Requested consultation for ${location.state.projectType}. Estimated Budget: $${location.state.estimatedCost?.toLocaleString()} over ~${location.state.estimatedWeeks} weeks.`
      }));
    }
  }, [location.state]);

  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    let errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Full Name is required";
    
    if (!formData.email.trim()) {
      errors.email = "Email Address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
    }
    
    if (!formData.connectDate) errors.connectDate = "Connect Date is required";
    
    if (!formData.projectBrief.trim()) errors.projectBrief = "Project Brief is required";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setSubmitError('');

      try {
        // Generate a detailed Google Calendar link for the selected date
        const cleanDate = formData.connectDate.replace(/-/g, '');
        const nextDate = new Date(formData.connectDate);
        nextDate.setDate(nextDate.getDate() + 1);
        const cleanNextDate = nextDate.toISOString().split('T')[0].replace(/-/g, '');
        
        const techArea = formData.inquiryType === 'Other' ? formData.otherTechArea : formData.inquiryType;
        const eventTitle = `Client Meeting: ${formData.fullName}`;
        const eventDetails = `Client Details:
Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}
Tech Area: ${techArea}

Project Brief:
${formData.projectBrief}`;

        const calendarLink = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${cleanDate}/${cleanNextDate}&details=${encodeURIComponent(eventDetails)}`;

        const payload = {
          access_key: '50ab9089-9f49-4fef-90b4-277fa62794b1',
          subject: `New Scoping Inquiry from ${formData.fullName}`,
          from_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          "Technical Area": formData.inquiryType === 'Other' ? formData.otherTechArea : formData.inquiryType,
          "Preferred Connect Date": formData.connectDate,
          "Project Brief": formData.projectBrief,
          "Action": calendarLink
        };

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();
        
        if (response.status === 200) {
          setFormSubmitted(true);
          setFormData({
            fullName: '',
            email: '',
            phone: '',
            projectBrief: '',
            inquiryType: 'Cloud Innovation',
            otherTechArea: '',
            connectDate: ''
          });
          setTimeout(() => {
            setFormSubmitted(false);
          }, 5000);
        } else {
          setSubmitError(result.message || 'Something went wrong. Please try again.');
        }
      } catch (error) {
        setSubmitError('Failed to send request. Please check your connection.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-white text-[#4A5568] pt-32 pb-24 px-6 sm:px-12 lg:px-24 overflow-hidden">
      
      {/* Soft Background Decoration */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#F7F9FC] to-white pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        
        {/* Page Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-[0.18em] text-[#2E6BFF] uppercase font-semibold block">
            Reach Out
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold font-serif tracking-normal text-[#111827] leading-tight"
          >
            Connect with Our Engineers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#4A5568] font-light leading-relaxed text-base sm:text-lg max-w-2xl"
          >
            Initiate a strategic scoping audit or discuss deployment timelines with our product engineers.
          </motion.p>
        </div>

        {/* Two Columns Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-start">
          
          {/* Left Panel: Location Switcher & Info */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            
            {/* Card wrapper */}
            <Card hoverLift={false} className="relative overflow-hidden flex flex-col space-y-8 text-left border-slate-200">
              {/* Office Switcher Tabs */}
              <div className="flex gap-2 bg-[#F7F9FC] border border-slate-200 p-1 rounded w-full">
                <button
                  onClick={() => setSelectedOffice('na')}
                  className={`flex-1 text-center py-2.5 rounded text-xs font-semibold font-mono tracking-wider uppercase transition-all duration-200 ${
                    selectedOffice === 'na'
                      ? "bg-[#182B8C] text-white"
                      : "text-[#4A5568] hover:text-[#111827]"
                  }`}
                >
                  North America HQ
                </button>
                <button
                  onClick={() => setSelectedOffice('in')}
                  className={`flex-1 text-center py-2.5 rounded text-xs font-semibold font-mono tracking-wider uppercase transition-all duration-200 ${
                    selectedOffice === 'in'
                      ? "bg-[#182B8C] text-white"
                      : "text-[#4A5568] hover:text-[#111827]"
                  }`}
                >
                  India Operations
                </button>
              </div>

              {/* Selected Office Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedOffice}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-bold tracking-normal text-[#111827] font-serif">
                      {offices[selectedOffice].title}
                    </h3>
                    <span className="text-[10px] font-mono tracking-widest text-[#4A5568] uppercase mt-1 block font-semibold">
                      {offices[selectedOffice].subtitle}
                    </span>
                  </div>

                  <ul className="space-y-4">
                    <li className="flex items-start gap-3.5 text-sm text-[#4A5568]">
                      <div className="p-1 rounded bg-[#182B8C]/10 text-[#182B8C] mt-0.5 border border-[#182B8C]/20">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <span className="leading-relaxed font-light">{offices[selectedOffice].address}</span>
                    </li>
                    <li className="flex items-start gap-3.5 text-sm text-[#4A5568]">
                      <div className="p-1 rounded bg-[#182B8C]/10 text-[#182B8C] mt-0.5 border border-[#182B8C]/20">
                        <Phone className="w-4 h-4" />
                      </div>
                      <span className="leading-relaxed font-light">{offices[selectedOffice].phone}</span>
                    </li>
                    <li className="flex items-start gap-3.5 text-sm text-[#4A5568]">
                      <div className="p-1 rounded bg-[#182B8C]/10 text-[#182B8C] mt-0.5 border border-[#182B8C]/20">
                        <Mail className="w-4 h-4" />
                      </div>
                      <a href={`mailto:${offices[selectedOffice].email}`} className="leading-relaxed font-light hover:text-[#2E6BFF] transition-colors">
                        {offices[selectedOffice].email}
                      </a>
                    </li>
                    <li className="flex items-start gap-3.5 text-sm text-[#4A5568]">
                      <div className="p-1 rounded bg-[#182B8C]/10 text-[#182B8C] mt-0.5 border border-[#182B8C]/20">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="leading-relaxed font-light">{offices[selectedOffice].hours}</span>
                    </li>
                  </ul>
                </motion.div>
              </AnimatePresence>
            </Card>

            {/* Embedded Google Maps container */}
            <div className="w-full h-[260px] rounded border border-slate-200 overflow-hidden relative shadow-sm">
              <iframe
                src={offices[selectedOffice].mapSrc}
                title={`${offices[selectedOffice].title} Map`}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-none opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
            </div>

          </div>

          {/* Right Panel: Project Scoping Form */}
          <div className="lg:col-span-7 w-full">
            <Card hoverLift={false} className="relative overflow-hidden sm:p-10 text-left border-slate-200">
              {/* Form Success Alert */}
              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-6 bg-[#182B8C]/10 border border-[#182B8C]/20 rounded text-center space-y-3 mb-8"
                  >
                    <CheckCircle className="w-8 h-8 text-[#182B8C] mx-auto" />
                    <h3 className="text-base font-bold text-[#111827] font-serif">Scoping Inquiry Logged</h3>
                    <p className="text-xs text-[#4A5568] font-light leading-relaxed">
                      Your architecture specifications have been captured. A systems engineer will reach out within 24 hours.
                    </p>
                  </motion.div>
                )}
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-6 bg-red-50 border border-red-200 rounded text-center space-y-3 mb-8"
                  >
                    <h3 className="text-base font-bold text-red-600 font-serif">Submission Failed</h3>
                    <p className="text-xs text-red-500 font-light leading-relaxed">
                      {submitError}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-[#4A5568] tracking-wider uppercase font-semibold">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleFormChange}
                      className="bg-transparent border border-slate-200 hover:border-slate-300 focus:border-[#182B8C] focus:outline-none rounded px-4 py-3 text-sm text-[#111827] font-light transition-all"
                    />
                    {formErrors.fullName && <span className="text-[10px] text-red-500 font-mono mt-1">{formErrors.fullName}</span>}
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-[#4A5568] tracking-wider uppercase font-semibold">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleFormChange}
                      className="bg-transparent border border-slate-200 hover:border-slate-300 focus:border-[#182B8C] focus:outline-none rounded px-4 py-3 text-sm text-[#111827] font-light transition-all"
                    />
                    {formErrors.email && <span className="text-[10px] text-red-500 font-mono mt-1">{formErrors.email}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-[#4A5568] tracking-wider uppercase font-semibold">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (240) 351-1397"
                      value={formData.phone}
                      onChange={handleFormChange}
                      className="bg-transparent border border-slate-200 hover:border-slate-300 focus:border-[#182B8C] focus:outline-none rounded px-4 py-3 text-sm text-[#111827] font-light transition-all"
                    />
                    {formErrors.phone && <span className="text-[10px] text-red-500 font-mono mt-1">{formErrors.phone}</span>}
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-[#4A5568] tracking-wider uppercase font-semibold">Primary Technical Area</label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleFormChange}
                      className="bg-white border border-slate-200 hover:border-slate-300 focus:border-[#182B8C] focus:outline-none rounded px-4 py-3 text-sm text-[#4A5568] focus:text-[#111827] font-light transition-all"
                    >
                      <option value="Cloud Innovation">Cloud Transformation &amp; DevOps/SRE</option>
                      <option value="AI Platforms">AI &amp; Intelligent Platforms</option>
                      <option value="IT Advisory">IT Strategic Advisory &amp; Audit</option>
                      <option value="GCC Incubation">GCC Incubation (BOT)</option>
                      <option value="Cybersecurity">Cybersecurity &amp; Risk Management</option>
                      <option value="Data Engineering">Data Engineering &amp; Analytics</option>
                      <option value="Other">Other (Please Specify)</option>
                    </select>
                    <AnimatePresence>
                      {formData.inquiryType === 'Other' && (
                        <motion.input
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          type="text"
                          name="otherTechArea"
                          placeholder="Type your technical area here..."
                          value={formData.otherTechArea}
                          onChange={handleFormChange}
                          className="bg-transparent border border-slate-200 hover:border-slate-300 focus:border-[#182B8C] focus:outline-none rounded px-4 py-3 text-sm text-[#111827] font-light transition-all overflow-hidden"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-[#4A5568] tracking-wider uppercase font-semibold">Preferred Connect Date *</label>
                  <input
                    type="date"
                    name="connectDate"
                    value={formData.connectDate}
                    onChange={handleFormChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="bg-transparent border border-slate-200 hover:border-slate-300 focus:border-[#182B8C] focus:outline-none rounded px-4 py-3 text-sm text-[#111827] font-light transition-all cursor-pointer"
                  />
                  {formErrors.connectDate && <span className="text-[10px] text-red-500 font-mono mt-1">{formErrors.connectDate}</span>}
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-[#4A5568] tracking-wider uppercase font-semibold">Project Brief / Scoping Details *</label>
                  <textarea
                    rows="5"
                    name="projectBrief"
                    placeholder="Specify system loads, target deployment speeds, scale metrics, or tech roadmap timelines..."
                    value={formData.projectBrief}
                    onChange={handleFormChange}
                    className="bg-transparent border border-slate-200 hover:border-slate-300 focus:border-[#182B8C] focus:outline-none rounded px-4 py-3 text-sm text-[#111827] font-light transition-all resize-none"
                  />
                  {formErrors.projectBrief && <span className="text-[10px] text-red-500 font-mono mt-1">{formErrors.projectBrief}</span>}
                </div>

                <PrimaryButton
                  type="submit"
                  className="w-full"
                  icon={ArrowRight}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting Inquiry..." : "Request Scoping Consultation"}
                </PrimaryButton>
              </form>

            </Card>
          </div>

        </div>

      </div>
    </div>
  );
}

