import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, ShoppingBag, Flame, Sparkles, Award } from 'lucide-react';
import { BEST_SELLERS, COFFEE_MENU } from '../data/coffeeData';
import { useCart } from '../context/CartContext';

export const BestSellers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { addToCart } = useCart();

  const currentItem = BEST_SELLERS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? BEST_SELLERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === BEST_SELLERS.length - 1 ? 0 : prev + 1));
  };

  const handleOrder = (item) => {
    // Find matching item in COFFEE_MENU or format item
    const baseItem = COFFEE_MENU.find(c => c.id === item.id) || {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      notes: item.tagline
    };
    addToCart(baseItem, 1);
  };

  return (
    <section id="bestsellers" className="py-24 sm:py-32 bg-[#24150F] text-[#FFFDF8] relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#B87945]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-[#593A2B]/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B87945] font-bold">
              <Award className="w-4 h-4" />
              <span>Curated Signatures</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FFFDF8]">
              OUR BEST SELLERS
            </h2>
            <p className="text-sm sm:text-base text-[#F5EBDD]/70 max-w-xl font-light">
              The coffees our patrons travel across the city for. Meticulously pulled and praised by over 2,500 daily guests.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-xs text-[#F5EBDD]/60 mr-2 font-mono">
              0{currentIndex + 1} / 0{BEST_SELLERS.length}
            </span>
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-[#593A2B]/40 hover:bg-[#B87945] text-[#FFFDF8] hover:text-[#24150F] border border-[#B87945]/30 transition-all duration-300"
              aria-label="Previous best seller"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-[#593A2B]/40 hover:bg-[#B87945] text-[#FFFDF8] hover:text-[#24150F] border border-[#B87945]/30 transition-all duration-300"
              aria-label="Next best seller"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Big Spotlight Card with Touch/Mouse Swipe Gestures */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, { offset }) => {
                if (offset.x > 80) {
                  handlePrev();
                } else if (offset.x < -80) {
                  handleNext();
                }
              }}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-gradient-to-br from-[#2D1B13] via-[#24150F] to-[#1F110B] rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#B87945]/30 shadow-2xl cursor-grab active:cursor-grabbing select-none"
            >
              {/* Product Visual */}
              <div className="lg:col-span-6 relative group">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] shadow-2xl border border-[#593A2B]/60">
                  <img
                    src={currentItem.image}
                    alt={currentItem.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24150F]/70 via-transparent to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-[#24150F]/90 backdrop-blur-md text-[#B87945] text-xs font-bold border border-[#B87945]/40 shadow-lg">
                    {currentItem.badge}
                  </div>
                </div>
              </div>

              {/* Product Information */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B87945] font-semibold">
                    {currentItem.tagline}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFFDF8] mt-1">
                    {currentItem.name}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#F5EBDD]/80 leading-relaxed font-light">
                  {currentItem.description}
                </p>

                {/* Details Breakdown */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#593A2B]/50 text-xs">
                  <div>
                    <span className="text-[#F5EBDD]/50 block uppercase tracking-wider text-[10px]">
                      Origin & Estate
                    </span>
                    <span className="font-medium text-[#FFFDF8] mt-0.5 block">
                      {currentItem.origin}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#F5EBDD]/50 block uppercase tracking-wider text-[10px]">
                      Roast Profile
                    </span>
                    <span className="font-medium text-[#FFFDF8] mt-0.5 block">
                      {currentItem.roast}
                    </span>
                  </div>
                </div>

                {/* Price and Rating Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-3xl sm:text-4xl font-bold text-[#B87945]">
                      ₹{currentItem.price}
                    </span>
                    <span className="text-xs text-[#F5EBDD]/60">all taxes included</span>
                  </div>

                  <div className="flex items-center gap-2 bg-[#593A2B]/40 px-3.5 py-1.5 rounded-full border border-[#B87945]/20">
                    <div className="flex text-amber-400">
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <span className="text-xs font-bold text-white">{currentItem.rating}</span>
                    <span className="text-[11px] text-[#F5EBDD]/60">({currentItem.reviews})</span>
                  </div>
                </div>

                {/* CTA Action */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleOrder(currentItem)}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#B87945] hover:bg-[#a56735] text-[#24150F] font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-xl shadow-[#B87945]/20 flex items-center justify-center gap-2 active:scale-95"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Order Now</span>
                  </button>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnail Selector Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {BEST_SELLERS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setCurrentIndex(idx)}
              className={`p-3 rounded-2xl border text-left transition-all duration-300 flex items-center gap-3 ${
                currentIndex === idx
                  ? 'bg-[#593A2B]/60 border-[#B87945] shadow-lg'
                  : 'bg-[#24150F]/50 border-[#593A2B]/30 hover:border-[#B87945]/40 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="font-serif text-xs font-bold text-[#FFFDF8] truncate">
                  {item.name}
                </p>
                <p className="text-[11px] text-[#B87945] font-semibold mt-0.5">
                  ₹{item.price}
                </p>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
