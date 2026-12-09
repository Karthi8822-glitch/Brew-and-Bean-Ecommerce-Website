import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, Activity } from 'lucide-react';

/**
 * Test animation component verifying the 'motion' package (motion/react).
 */
export const MotionTestBadge = () => {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
      <motion.button
        onClick={() => setClicked(!clicked)}
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#24150F]/90 hover:bg-[#24150F] text-[#FFFDF8] border border-[#B87945]/40 shadow-xl backdrop-blur-md text-xs font-medium cursor-pointer group"
        title="Motion animation library verified and active"
      >
        {/* Animated pulse dot */}
        <span className="relative flex h-2.5 w-2.5">
          <motion.span
            animate={{ scale: [1, 2, 1], opacity: [0.75, 0, 0.75] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
          />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>

        <span className="font-sans tracking-wide">
          Motion Active
        </span>

        <motion.div
          animate={{ rotate: clicked ? 360 : 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-[#B87945]"
        >
          <Sparkles className="w-3.5 h-3.5" />
        </motion.div>

        <AnimatePresence>
          {clicked && (
            <motion.span
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-[10px] text-emerald-400 font-mono overflow-hidden whitespace-nowrap pl-1"
            >
              ✓ spring physics OK
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};
