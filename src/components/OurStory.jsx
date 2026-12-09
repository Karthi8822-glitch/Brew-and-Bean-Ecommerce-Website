import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Compass, Sparkles, Check, Coffee, Droplets } from 'lucide-react';

export const OurStory = () => {
  const pillars = [
    {
      title: 'Direct Trade Origins',
      desc: 'We partner directly with high-altitude organic farms, paying above fair-trade premiums for microlot beans.',
      icon: Compass
    },
    {
      title: 'Science & Artisanal Heat',
      desc: 'Small-batch 5kg roasting profiles meticulously calibrated to unlock floral sweetness without acrid smoke.',
      icon: Droplets
    },
    {
      title: 'Poured with Passion',
      desc: 'Every espresso shot is weighed to 0.1g precision and milk is micro-textured to 65°C perfection.',
      icon: Coffee
    }
  ];

  return (
    <section id="story" className="py-24 sm:py-32 bg-[#FFFDF8] relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#F5EBDD]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Storytelling & Imagery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative">
              {/* Main Primary Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=80"
                  alt="Barista carefully pouring handcrafted brew at Brew & Bean"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24150F]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-xs uppercase tracking-widest text-[#B87945] font-semibold">
                    The Art of Slow Drip
                  </div>
                  <p className="font-serif text-lg font-medium text-[#FFFDF8] mt-1">
                    "Precision is not just a method; it is our deepest respect for the coffee bean."
                  </p>
                </div>
              </div>

              {/* Overlapping Secondary Image Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-8 -right-6 sm:-right-8 w-44 sm:w-56 rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white hidden sm:block"
              >
                <img
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
                  alt="Freshly roasted specialty coffee beans"
                  className="w-full h-40 object-cover"
                />
                <div className="p-3 bg-[#24150F] text-[#FFFDF8] text-center">
                  <span className="text-xs font-serif font-bold text-[#B87945] block">Small-Batch</span>
                  <span className="text-[11px] text-[#F5EBDD]/80">Drum Roasted Daily</span>
                </div>
              </motion.div>

              {/* Decorative Pill Badge */}
              <div className="absolute -top-4 -left-4 bg-[#B87945] text-[#24150F] px-4 py-2 rounded-full font-serif font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>Crafted by Hand</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B87945] font-bold">
              <span className="w-8 h-px bg-[#B87945]" />
              <span>Our Philosophy & Heritage</span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#24150F] leading-tight">
              A LITTLE LOVE IN EVERY CUP
            </h2>

            {/* Editorial Body */}
            <p className="text-base sm:text-lg text-[#593A2B] leading-relaxed font-light">
              Founded on a simple obsession for exceptional taste, <strong className="font-medium text-[#24150F]">BREW & BEAN</strong> was born to slow down the rush of everyday life. We believe coffee isn't merely fuel for your morning routine — it is an intimate sensory celebration of soil, altitude, sunshine, and human patience.
            </p>

            <p className="text-sm sm:text-base text-[#593A2B]/85 leading-relaxed font-light">
              Every bean begins its journey on shaded volcanic mountain slopes before landing in our heritage drum roasters. We taste test each crop with obsessive devotion, ensuring notes of wild berries, velvet caramel, and rich cacao awaken your palate with every pour.
            </p>

            {/* Three Pillar Cards */}
            <div className="pt-4 space-y-4">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 * idx, duration: 0.5 }}
                    className="flex gap-4 p-4 rounded-2xl bg-[#F5EBDD]/30 border border-[#F5EBDD] hover:bg-[#F5EBDD]/60 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#24150F] text-[#B87945] flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-base text-[#24150F]">{pillar.title}</h3>
                      <p className="text-xs sm:text-sm text-[#593A2B] mt-1 leading-snug">{pillar.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Roaster signature block */}
            <div className="pt-4 flex items-center gap-4 border-t border-[#F5EBDD]">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#B87945]">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                  alt="Karan Singhania, Head Roaster"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-serif font-bold text-sm text-[#24150F]">Karan Singhania</p>
                <p className="text-xs text-[#593A2B]/80">Founder & SCA Master Roaster</p>
              </div>
              <div className="ml-auto font-serif italic text-xl text-[#B87945]/70 pr-2">
                "Brewed with honor."
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
