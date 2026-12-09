import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Toast = () => {
  const { toastMessage, hideToast } = useCart();

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        hideToast();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="pointer-events-auto flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#24150F] text-[#FFFDF8] border border-[#B87945]/40 shadow-2xl shadow-[#24150F]/50 backdrop-blur-md"
          >
            {toastMessage.type === 'info' ? (
              <Info className="w-5 h-5 text-[#B87945] flex-shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-[#B87945] flex-shrink-0" />
            )}
            <span className="text-sm font-medium tracking-wide font-sans">{toastMessage.text}</span>
            <button
              onClick={hideToast}
              className="ml-2 p-1 rounded-full text-[#F5EBDD]/60 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
