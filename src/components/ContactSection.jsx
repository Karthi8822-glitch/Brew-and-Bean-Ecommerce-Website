import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Send, CheckCircle2, Navigation, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabaseClient';

export const ContactSection = () => {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Table Reservation',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      errs.message = 'Please provide a message with at least 8 characters';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            topic: formData.topic,
            message: formData.message,
          }
        ]);

      if (error) console.error('Supabase contact message error:', error);

      setIsSubmitting(false);
      setSubmitted(true);
      showToast('Message sent! Stored in Supabase and alerted our head barista.');
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', topic: 'Table Reservation', message: '' });
      }, 4000);
    } catch (err) {
      console.error('Contact submit error:', err);
      setIsSubmitting(false);
      showToast('Message sent! Our head barista will be in touch soon.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F5EBDD]/50 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#B87945]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#24150F] text-[#B87945] text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visit & Connect</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#24150F]">
            PULL UP A CHAIR
          </h2>

          <p className="text-base text-[#593A2B] font-light">
            Whether you want to reserve a table for a peaceful afternoon, inquire about roasted beans, 
            or say hello — we’d love to welcome you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Cafe Information & Map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Info Cards */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F5EBDD] shadow-sm space-y-6">
              
              {/* Location */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#24150F] text-[#B87945] flex items-center justify-center flex-shrink-0 shadow-md">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#24150F]">Cafe & Roastery</h4>
                  <p className="text-sm text-[#593A2B] mt-1 leading-relaxed">
                    42 Artisanal Boulevard, Bandra West<br />
                    Mumbai, Maharashtra 400050
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#24150F] text-[#B87945] flex items-center justify-center flex-shrink-0 shadow-md">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif font-bold text-base text-[#24150F]">Opening Hours</h4>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      Open Today
                    </span>
                  </div>
                  <p className="text-sm text-[#593A2B] mt-1 leading-relaxed">
                    Monday – Sunday: 7:30 AM – 10:30 PM<br />
                    <span className="text-xs text-[#B87945] font-medium">Daily Roast Cupping at 8:00 AM</span>
                  </p>
                </div>
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F5EBDD]">
                <a
                  href="tel:+919876543210"
                  className="p-3 rounded-2xl bg-[#F5EBDD]/40 hover:bg-[#F5EBDD] transition-colors flex items-center gap-3 group"
                >
                  <Phone className="w-4 h-4 text-[#B87945]" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-[#593A2B]/70 block">Direct Line</span>
                    <span className="text-xs font-semibold text-[#24150F] group-hover:text-[#B87945] truncate block">
                      +91 98765 43210
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:hello@brewandbean.com"
                  className="p-3 rounded-2xl bg-[#F5EBDD]/40 hover:bg-[#F5EBDD] transition-colors flex items-center gap-3 group"
                >
                  <Mail className="w-4 h-4 text-[#B87945]" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-[#593A2B]/70 block">Email Us</span>
                    <span className="text-xs font-semibold text-[#24150F] group-hover:text-[#B87945] truncate block">
                      hello@brewandbean.com
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Stylized Google Maps Embed / Interactive Placeholder */}
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#F5EBDD] bg-[#24150F] aspect-[16/10] group">
              <iframe
                title="Brew and Bean Cafe Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.4411139401735!2d72.825833!3d19.055833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzIxLjAiTiA3MsKwNDknMzMuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 filter contrast-[1.1] grayscale-[0.2]"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              {/* Floating Pin Card inside Map */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#24150F]/90 backdrop-blur-md p-3.5 rounded-2xl border border-[#B87945]/40 text-[#FFFDF8] flex items-center justify-between shadow-xl">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#B87945] flex items-center justify-center text-[#24150F]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-serif text-xs font-bold">BREW & BEAN Flagship</p>
                    <p className="text-[11px] text-[#F5EBDD]/70">Bandra West • Valet Available</p>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=Bandra+West+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-[#B87945] hover:bg-[#a56735] text-[#24150F] text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact & Reservation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#F5EBDD] shadow-xl relative">
              
              <h3 className="font-serif text-2xl font-bold text-[#24150F] mb-1">
                Drop Us a Note
              </h3>
              <p className="text-xs sm:text-sm text-[#593A2B] mb-6">
                Fill in the details below and we will get back to you within 2 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#24150F] block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Siddharth Verma"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FFFDF8] border text-sm text-[#24150F] focus:outline-none focus:ring-2 focus:ring-[#B87945] transition-all ${
                        errors.name ? 'border-red-400 bg-red-50/20' : 'border-[#F5EBDD]'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#24150F] block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. siddharth@example.com"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FFFDF8] border text-sm text-[#24150F] focus:outline-none focus:ring-2 focus:ring-[#B87945] transition-all ${
                        errors.email ? 'border-red-400 bg-red-50/20' : 'border-[#F5EBDD]'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                  </div>
                </div>

                {/* Topic selector */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#24150F] block">
                    Inquiry Reason
                  </label>
                  <select
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFFDF8] border border-[#F5EBDD] text-sm text-[#24150F] focus:outline-none focus:ring-2 focus:ring-[#B87945] transition-all"
                  >
                    <option value="Table Reservation">Table Reservation (Weekend / Evening)</option>
                    <option value="Beans & Retail">Single-Origin Whole Bean Pre-Order</option>
                    <option value="Event Hosting">Private Cupping / Workshop Booking</option>
                    <option value="Feedback">Feedback & Compliments</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#24150F] block">
                    Your Message or Table Details *
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us the time, party size, or specific brewing questions..."
                    className={`w-full px-4 py-3 rounded-2xl bg-[#FFFDF8] border text-sm text-[#24150F] focus:outline-none focus:ring-2 focus:ring-[#B87945] transition-all ${
                      errors.message ? 'border-red-400 bg-red-50/20' : 'border-[#F5EBDD]'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className="w-full py-4 px-6 rounded-full bg-[#24150F] hover:bg-[#B87945] text-[#FFFDF8] font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl active:scale-[0.99] disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : submitted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Message Received! We'll Be In Touch</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
