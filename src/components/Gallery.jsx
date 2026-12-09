import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Maximize2, Sparkles, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/coffeeData';

export const Gallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#FFFDF8] relative overflow-hidden">
      {/* Background accents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5EBDD] text-[#593A2B] text-xs font-semibold tracking-widest uppercase">
            <Camera className="w-3.5 h-3.5 text-[#B87945]" />
            <span>Visual Atmosphere</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#24150F]">
            LIFE AT BREW & BEAN
          </h2>

          <p className="text-base text-[#593A2B] font-light">
            Glimpses into our roastery, steaming pitchers, warm light, and the gentle craft of everyday coffee rituals.
          </p>
        </div>

        {/* Masonry / Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-[#F5EBDD] aspect-[4/3] sm:aspect-[4/5] cursor-pointer bg-[#24150F]"
              onClick={() => setSelectedPhoto(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              
              {/* Overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#24150F]/90 via-[#24150F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-6">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase tracking-widest text-[#B87945] font-bold bg-[#24150F]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#B87945]/30">
                    {item.category}
                  </span>
                  <div className="p-2 rounded-full bg-white/20 text-white backdrop-blur-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[#FFFDF8]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#F5EBDD]/80 mt-1">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="absolute inset-0 bg-[#24150F]/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative z-10 max-w-4xl w-full bg-[#1C0F0A] rounded-3xl overflow-hidden border border-[#B87945]/40 shadow-2xl"
            >
              <div className="relative max-h-[75vh] overflow-hidden flex items-center justify-center bg-black">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain max-h-[75vh]"
                />
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-[#24150F]/80 hover:bg-[#B87945] text-white hover:text-[#24150F] transition-colors"
                  aria-label="Close photo preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 bg-[#24150F] text-[#FFFDF8] flex items-center justify-between border-t border-[#593A2B]/40">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#B87945] font-bold block mb-1">
                    {selectedPhoto.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {selectedPhoto.title}
                  </h3>
                  <p className="text-xs text-[#F5EBDD]/70 mt-0.5">
                    {selectedPhoto.subtitle}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-xs text-[#B87945] font-serif italic">Brew & Bean Archives</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
