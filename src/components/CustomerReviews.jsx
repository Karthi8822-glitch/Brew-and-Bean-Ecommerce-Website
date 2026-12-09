import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, Heart, CheckCircle2 } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/coffeeData';

export const CustomerReviews = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent(prev => (prev === CUSTOMER_REVIEWS.length - 1 ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const activeReview = CUSTOMER_REVIEWS[current];

  return (
    <section
      id="reviews"
      className="py-24 sm:py-32 bg-[#24150F] text-[#FFFDF8] relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#B87945]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#593A2B]/40 border border-[#B87945]/30 text-[#B87945] text-xs font-semibold tracking-widest uppercase">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Community Stories</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FFFDF8]">
            VOICES OF OUR COFFEE LOVERS
          </h2>

          <p className="text-sm sm:text-base text-[#F5EBDD]/70 font-light">
            Real stories from artists, writers, and coffee enthusiasts who start their mornings at Brew & Bean.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-b from-[#2E1B13] to-[#24150F] rounded-3xl p-8 sm:p-12 border border-[#B87945]/30 shadow-2xl relative"
            >
              <Quote className="absolute top-6 right-8 w-16 h-16 text-[#B87945]/15 stroke-[1]" />

              {/* Star Rating */}
              <div className="flex items-center gap-1.5 text-amber-400 mb-6">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
                <span className="text-xs text-[#F5EBDD]/60 ml-2 font-mono">5.0 Verified Sip</span>
              </div>

              {/* Review Headline & Body */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FFFDF8] mb-4">
                "{activeReview.title}"
              </h3>

              <p className="text-base sm:text-lg text-[#F5EBDD]/90 font-serif italic leading-relaxed mb-8">
                {activeReview.review}
              </p>

              {/* Author Details */}
              <div className="flex items-center justify-between border-t border-[#593A2B]/60 pt-6">
                <div className="flex items-center gap-4">
                  <img
                    src={activeReview.avatar}
                    alt={activeReview.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#B87945] shadow-md"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif font-bold text-base text-[#FFFDF8]">
                        {activeReview.name}
                      </h4>
                      <CheckCircle2 className="w-4 h-4 text-[#B87945]" />
                    </div>
                    <p className="text-xs text-[#F5EBDD]/65">{activeReview.role}</p>
                  </div>
                </div>

                <span className="text-xs text-[#F5EBDD]/50 hidden sm:block">
                  {activeReview.date}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Navigation Buttons & Dots */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {CUSTOMER_REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    current === idx ? 'w-8 bg-[#B87945]' : 'w-2.5 bg-[#593A2B]'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrent(prev => (prev === 0 ? CUSTOMER_REVIEWS.length - 1 : prev - 1))}
                className="p-3 rounded-full bg-[#593A2B]/40 hover:bg-[#B87945] text-white hover:text-[#24150F] border border-[#B87945]/30 transition-colors"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrent(prev => (prev === CUSTOMER_REVIEWS.length - 1 ? 0 : prev + 1))}
                className="p-3 rounded-full bg-[#593A2B]/40 hover:bg-[#B87945] text-white hover:text-[#24150F] border border-[#B87945]/30 transition-colors"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
