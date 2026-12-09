import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu as MenuIcon, X, Coffee, ChevronRight, PhoneCall, User, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ onOpenDashboard, onOpenAdmin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const { user, profile, isAdmin, openAuthModal } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Story', href: '#story' },
    { name: 'Menu', href: '#menu' },
    { name: 'Best Sellers', href: '#bestsellers' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#24150F]/95 backdrop-blur-md shadow-lg shadow-[#24150F]/20 py-3.5 border-b border-[#593A2B]/30'
            : 'bg-gradient-to-b from-[#24150F]/80 via-[#24150F]/30 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-10 h-10 rounded-full bg-[#B87945] flex items-center justify-center text-[#24150F] shadow-md group-hover:scale-105 transition-transform duration-300">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2ZM12 4C14.76 4 17.18 5.76 17.82 8.24C16.32 8.64 14.22 9.5 12 12C9.78 14.5 7.68 15.36 6.18 15.76C6.82 18.24 9.24 20 12 20C15.86 20 19 16.86 19 13H17C17 15.76 14.76 18 12 18C10.22 18 8.68 17.06 7.82 15.64C9.5 15.1 11.5 14.1 13.5 11.8C15.5 9.5 17.5 8.5 19.18 7.96C18.32 6.54 16.78 5.6 15 5.6C13.82 5.6 12.78 6.04 12 6.8V4Z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-[#FFFDF8] group-hover:text-[#B87945] transition-colors">
                BREW <span className="text-[#B87945]">&</span> BEAN
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#F5EBDD]/70 font-sans uppercase -mt-1">
                Artisanal Roastery
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium tracking-wide text-[#F5EBDD]/90 hover:text-[#B87945] transition-colors relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#B87945] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions: Auth + Admin + Cart + Order CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            
            {/* Admin Console shortcut button if user is Admin */}
            {isAdmin && (
              <button
                onClick={onOpenAdmin}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40 text-xs font-bold transition-colors shadow-sm"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-purple-300" />
                <span>Admin</span>
              </button>
            )}

            {/* Auth / Patron Portal Button */}
            {user ? (
              <button
                onClick={onOpenDashboard}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#593A2B]/40 hover:bg-[#593A2B]/80 text-[#FFFDF8] border border-[#B87945]/30 text-xs transition-colors"
                title="Open Patron Dashboard"
              >
                <div className="w-5 h-5 rounded-full bg-[#B87945] text-[#24150F] flex items-center justify-center font-bold text-[10px]">
                  {profile?.full_name ? profile.full_name.charAt(0).toUpperCase() : 'P'}
                </div>
                <span className="hidden sm:inline font-medium max-w-[90px] truncate">
                  {profile?.full_name?.split(' ')[0] || 'Patron'}
                </span>
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-[#F5EBDD] border border-[#F5EBDD]/30 text-xs font-medium transition-colors"
              >
                <User className="w-3.5 h-3.5 text-[#B87945]" />
                <span>Sign In</span>
              </button>
            )}

            {/* Shopping Cart Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#593A2B]/40 hover:bg-[#593A2B]/80 text-[#FFFDF8] border border-[#B87945]/30 transition-colors"
              aria-label={`View shopping cart with ${totalItems} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  key={totalItems}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#B87945] text-[#24150F] text-xs font-bold flex items-center justify-center shadow-md border-2 border-[#24150F]"
                >
                  {totalItems}
                </motion.span>
              )}
            </motion.button>

            {/* Order Now button desktop */}
            <a
              href="#menu"
              onClick={(e) => handleNavClick(e, '#menu')}
              className="hidden md:inline-flex items-center justify-center px-4.5 py-2 rounded-full bg-[#B87945] hover:bg-[#a66837] text-[#24150F] font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Order Online
            </a>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#F5EBDD] hover:text-white hover:bg-[#593A2B]/50 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[70px] z-30 lg:hidden bg-[#24150F]/98 backdrop-blur-xl border-b border-[#593A2B]/40 shadow-2xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between text-base font-medium text-[#F5EBDD] hover:text-[#B87945] py-2 border-b border-[#593A2B]/20"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#B87945]" />
                  </a>
                ))}
              </nav>

              <div className="pt-2 flex flex-col gap-2">
                {isAdmin && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdmin();
                    }}
                    className="w-full text-center py-2.5 rounded-full bg-purple-900 text-purple-200 border border-purple-500/40 font-bold text-xs uppercase"
                  >
                    Open Admin Console
                  </button>
                )}

                {user ? (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenDashboard();
                    }}
                    className="w-full text-center py-2.5 rounded-full bg-[#593A2B] text-white font-bold text-xs uppercase"
                  >
                    My Orders & Patron Portal
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal('login');
                    }}
                    className="w-full text-center py-2.5 rounded-full border border-[#B87945] text-[#B87945] font-bold text-xs uppercase"
                  >
                    Sign In / Register
                  </button>
                )}

                <a
                  href="#menu"
                  onClick={(e) => handleNavClick(e, '#menu')}
                  className="w-full text-center py-3 rounded-full bg-[#B87945] text-[#24150F] font-bold text-sm tracking-wider uppercase shadow-lg"
                >
                  Explore Full Menu
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
