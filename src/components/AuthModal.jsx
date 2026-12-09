import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Phone, Sparkles, Coffee, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const AuthModal = () => {
  const { authModalOpen, authModalMode, closeAuthModal, setAuthModalMode, signIn, signUp, resetPassword } = useAuth();
  const { showToast } = useCart();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [asAdmin, setAsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      if (authModalMode === 'login') {
        await signIn({ email, password });
        showToast('Welcome back to Brew & Bean!');
        closeAuthModal();
      } else if (authModalMode === 'signup') {
        await signUp({
          email,
          password,
          fullName,
          phone,
          role: asAdmin ? 'admin' : 'customer'
        });
        showToast(asAdmin ? 'Admin account created successfully!' : 'Account created! Welcome to Brew & Bean.');
        closeAuthModal();
      } else if (authModalMode === 'forgot') {
        await resetPassword(email);
        showToast('Password reset link sent to your email.');
        setAuthModalMode('login');
      }
    } catch (err) {
      console.error('Auth error:', err);
      setErrorMsg(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeAuthModal}
        className="absolute inset-0 bg-[#24150F]/75 backdrop-blur-sm"
      />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative z-10 w-full max-w-md bg-[#FFFDF8] rounded-3xl p-8 border border-[#F5EBDD] shadow-2xl overflow-hidden"
      >
        {/* Header decoration */}
        <div className="flex items-center justify-between pb-4 border-b border-[#F5EBDD]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#B87945] flex items-center justify-center text-[#24150F]">
              <Coffee className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#24150F]">
                {authModalMode === 'login' && 'Sign In to Your Bag'}
                {authModalMode === 'signup' && 'Create Patron Account'}
                {authModalMode === 'forgot' && 'Reset Your Password'}
              </h3>
              <p className="text-xs text-[#593A2B]/70 font-sans">
                BREW & BEAN Artisanal Roastery
              </p>
            </div>
          </div>

          <button
            onClick={closeAuthModal}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#24150F] hover:bg-[#F5EBDD]/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {authModalMode === 'signup' && (
            <>
              <div>
                <label className="text-xs font-semibold text-[#24150F] block mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aarav Mehta"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#F5EBDD] text-sm text-[#24150F] focus:outline-none focus:ring-2 focus:ring-[#B87945]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#24150F] block mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#F5EBDD] text-sm text-[#24150F] focus:outline-none focus:ring-2 focus:ring-[#B87945]"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="text-xs font-semibold text-[#24150F] block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="patron@brewandbean.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#F5EBDD] text-sm text-[#24150F] focus:outline-none focus:ring-2 focus:ring-[#B87945]"
              />
            </div>
          </div>

          {authModalMode !== 'forgot' && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-[#24150F]">Password</label>
                {authModalMode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('forgot')}
                    className="text-[11px] text-[#B87945] hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#F5EBDD] text-sm text-[#24150F] focus:outline-none focus:ring-2 focus:ring-[#B87945]"
                />
              </div>
            </div>
          )}

          {authModalMode === 'signup' && (
            <div className="pt-1 flex items-center justify-between p-2.5 rounded-xl bg-[#F5EBDD]/40 border border-[#F5EBDD]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#B87945]" />
                <span className="text-xs text-[#24150F] font-medium">Register as Barista / Admin</span>
              </div>
              <input
                type="checkbox"
                checked={asAdmin}
                onChange={(e) => setAsAdmin(e.target.checked)}
                className="w-4 h-4 accent-[#B87945] rounded cursor-pointer"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-full bg-[#24150F] hover:bg-[#B87945] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>
                  {authModalMode === 'login' && 'Sign In'}
                  {authModalMode === 'signup' && 'Create Account'}
                  {authModalMode === 'forgot' && 'Send Reset Link'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#F5EBDD] text-center text-xs text-[#593A2B]">
          {authModalMode === 'login' ? (
            <p>
              New to Brew & Bean?{' '}
              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className="font-bold text-[#B87945] hover:underline"
              >
                Create an account
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setAuthModalMode('login')}
                className="font-bold text-[#B87945] hover:underline"
              >
                Sign in here
              </button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};
