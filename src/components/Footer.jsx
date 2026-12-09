import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Coffee, Heart, Sparkles, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Clean SVG Brand Icons
const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const YoutubeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useCart();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      showToast('Please enter a valid email for the Roaster’s Letter', 'info');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed! Welcome to the Brew & Bean Roasters Club.');
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#190D08] text-[#FFFDF8] pt-20 pb-12 border-t border-[#593A2B]/40 relative overflow-hidden">
      {/* Top newsletter banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#24150F] via-[#2E1B13] to-[#24150F] border border-[#B87945]/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#B87945]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B87945] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Roaster's Dispatch</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Receive 15% Off Your First Visit & Secret Cupping Invites
              </h3>
              <p className="text-xs sm:text-sm text-[#F5EBDD]/70 font-light max-w-xl">
                Get monthly harvest notes from Ethiopia & Colombia, brewing recipes, and member-only tastings.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 px-5 py-3.5 rounded-full bg-[#1C0F0A] border border-[#593A2B] text-sm text-[#FFFDF8] placeholder:text-stone-500 focus:outline-none focus:border-[#B87945]"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-full bg-[#B87945] hover:bg-[#a66837] text-[#24150F] text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md flex items-center justify-center gap-2 shrink-0"
                >
                  <span>{subscribed ? 'Subscribed!' : 'Join Club'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-[#593A2B]/40">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#B87945] flex items-center justify-center text-[#24150F] shadow-md">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2ZM12 4C14.76 4 17.18 5.76 17.82 8.24C16.32 8.64 14.22 9.5 12 12C9.78 14.5 7.68 15.36 6.18 15.76C6.82 18.24 9.24 20 12 20C15.86 20 19 16.86 19 13H17C17 15.76 14.76 18 12 18C10.22 18 8.68 17.06 7.82 15.64C9.5 15.1 11.5 14.1 13.5 11.8C15.5 9.5 17.5 8.5 19.18 7.96C18.32 6.54 16.78 5.6 15 5.6C13.82 5.6 12.78 6.04 12 6.8V4Z" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-widest text-[#FFFDF8]">
                  BREW <span className="text-[#B87945]">&</span> BEAN
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#F5EBDD]/60 font-sans uppercase block -mt-1">
                  Artisanal Roastery & Cafe
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#F5EBDD]/70 font-light leading-relaxed max-w-sm">
              Dedicated to the fine craft of specialty coffee, ethical direct-trade farm partnerships, 
              and creating warm community sanctuaries for thinkers, artists, and creators.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: InstagramIcon, href: 'https://instagram.com', label: 'Instagram' },
                { icon: TwitterIcon, href: 'https://twitter.com', label: 'Twitter' },
                { icon: FacebookIcon, href: 'https://facebook.com', label: 'Facebook' },
                { icon: YoutubeIcon, href: 'https://youtube.com', label: 'YouTube' },
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-[#24150F] hover:bg-[#B87945] text-[#F5EBDD] hover:text-[#24150F] border border-[#593A2B]/60 transition-colors flex items-center justify-center"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-[#FFFDF8] tracking-wider uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F5EBDD]/70">
              {['Home', 'Our Story', 'Menu', 'Best Sellers', 'Customer Reviews', 'Gallery', 'Contact'].map((item) => {
                const map = {
                  'Home': '#home',
                  'Our Story': '#story',
                  'Menu': '#menu',
                  'Best Sellers': '#bestsellers',
                  'Customer Reviews': '#reviews',
                  'Gallery': '#gallery',
                  'Contact': '#contact',
                };
                return (
                  <li key={item}>
                    <button
                      onClick={() => scrollTo(map[item])}
                      className="hover:text-[#B87945] transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Coffee Specialties */}
          <div>
            <h4 className="font-serif text-sm font-bold text-[#FFFDF8] tracking-wider uppercase mb-4">
              Signatures
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F5EBDD]/70">
              <li>Caramel Macchiato Reserve</li>
              <li>Spanish Cinnamon Latte</li>
              <li>18-Hour Slow Cold Brew</li>
              <li>Velvet Microfoam Cappuccino</li>
              <li>Specialty Espresso Double</li>
              <li>Pour Over V60 Single-Origin</li>
            </ul>
          </div>

          {/* Hours & Roastery */}
          <div>
            <h4 className="font-serif text-sm font-bold text-[#FFFDF8] tracking-wider uppercase mb-4">
              Cafe Hours
            </h4>
            <div className="space-y-2 text-xs text-[#F5EBDD]/70 leading-relaxed">
              <p><strong className="text-white block font-medium">Monday – Sunday</strong> 7:30 AM – 10:30 PM</p>
              <p><strong className="text-white block font-medium">Bandra Roastery Cupping</strong> Daily at 8:00 AM</p>
              <p><strong className="text-white block font-medium">Pet Friendly Patio</strong> All Day, Every Day</p>
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F5EBDD]/50 gap-4">
          <p>© {new Date().getFullYear()} BREW & BEAN Artisanal Coffee. All rights reserved.</p>
          <div className="flex items-center gap-1 text-[#F5EBDD]/60">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#B87945] fill-current" />
            <span>for coffee purists</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
