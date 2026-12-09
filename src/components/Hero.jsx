import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Star, Award, ShieldCheck, Flame, Coffee } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { COFFEE_MENU } from '../data/coffeeData';

export const Hero = () => {
  const { addToCart } = useCart();
  const featuredItem = COFFEE_MENU.find(i => i.id === 'caramel-macchiato') || COFFEE_MENU[0];
  const sectionRef = useRef(null);

  // Scroll parallax for editorial depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const cupY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const cupRotate = useTransform(scrollYProgress, [0, 1], [0, 4]);
  const beansY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.4]);

  const floatingBeans = [
    { size: 28, x: '8%', y: '20%', delay: 0.2, duration: 6.5, rotate: 25 },
    { size: 22, x: '88%', y: '25%', delay: 0.8, duration: 7.2, rotate: -40 },
    { size: 34, x: '12%', y: '75%', delay: 0.5, duration: 8.0, rotate: 60 },
    { size: 26, x: '82%', y: '70%', delay: 1.2, duration: 6.8, rotate: -15 },
    { size: 18, x: '45%', y: '12%', delay: 0.4, duration: 7.5, rotate: 80 },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-br from-[#1C0F0A] via-[#24150F] to-[#361F15] text-[#FFFDF8]"
    >
      {/* Ambient background glow & atmospheric rings */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#B87945]/15 rounded-full blur-[130px]" />
        <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#593A2B]/25 rounded-full blur-[110px]" />
        <div className="absolute top-10 right-10 w-[350px] h-[350px] bg-[#B87945]/10 rounded-full blur-[100px]" />
        
        {/* Subtle grid texture overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#F5EBDD 1px, transparent 1px)`,
            backgroundSize: '36px 36px'
          }}
        />
      </div>

      {/* Floating Coffee Beans with Scroll Parallax */}
      <motion.div style={{ y: beansY }} className="absolute inset-0 pointer-events-none">
        {floatingBeans.map((bean, idx) => (
          <motion.div
            key={idx}
            className="absolute hidden md:block"
            style={{ left: bean.x, top: bean.y }}
            animate={{
              y: [0, -18, 0],
              rotate: [bean.rotate, bean.rotate + 15, bean.rotate],
            }}
            transition={{
              duration: bean.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: bean.delay,
            }}
          >
            <div
              style={{ width: bean.size, height: bean.size * 1.35 }}
              className="rounded-[45%] bg-gradient-to-b from-[#8C5324] via-[#593A2B] to-[#24150F] shadow-xl border border-[#B87945]/30 relative flex items-center justify-center opacity-70 filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
            >
              {/* Center bean seam */}
              <div className="w-[1.5px] h-[70%] bg-[#24150F] rounded-full shadow-inner" />
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div style={{ opacity: heroOpacity }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Brand Story & Headline */}
          <motion.div
            style={{ y: contentY }}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Premium Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#593A2B]/40 border border-[#B87945]/40 text-[#F5EBDD] text-xs font-medium tracking-widest uppercase shadow-sm backdrop-blur-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B87945]" />
              <span>Small Batch Artisanal Roastery</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B87945]" />
              <span>Est. 2021</span>
            </motion.div>

            {/* Main Headline with Staggered Entrance */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-[#FFFDF8] leading-[1.1]"
            >
              MORE THAN COFFEE.{' '}
              <span className="block mt-1 italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#F5EBDD] via-[#B87945] to-[#d89662]">
                IT'S AN EXPERIENCE.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl text-[#F5EBDD]/80 font-sans font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Discover the art of exceptional coffee, crafted with passion and served with love. 
              Sourced from single-estate origins, slow-roasted to sweet perfection.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={() => scrollToSection('menu')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#B87945] hover:bg-[#a36534] text-[#24150F] font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-xl shadow-[#B87945]/25 hover:shadow-2xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => addToCart(featuredItem, 1)}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-[#FFFDF8] border border-[#F5EBDD]/30 font-medium text-sm tracking-wider uppercase transition-all duration-300 backdrop-blur-sm hover:border-[#B87945] flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Coffee className="w-4 h-4 text-[#B87945] group-hover:rotate-12 transition-transform" />
                <span>Order Your Coffee</span>
              </button>
            </motion.div>

            {/* Trust Metrics & Barista Credentials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75, duration: 0.8 }}
              className="pt-8 border-t border-[#593A2B]/40 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFDF8]">100%</p>
                <p className="text-xs text-[#F5EBDD]/65 font-sans mt-0.5">Arabica Single Estate</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFDF8]">4.95 ★</p>
                <p className="text-xs text-[#F5EBDD]/65 font-sans mt-0.5">2,500+ Reviews</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFDF8]">48h</p>
                <p className="text-xs text-[#F5EBDD]/65 font-sans mt-0.5">Peak Freshness Roast</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Cinematic Coffee Cup with Rising Steam & Floating Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Glowing Backdrop behind the cup */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#B87945]/30 to-[#F5EBDD]/15 blur-2xl pointer-events-none" />

            {/* Central Cup Stage with Parallax */}
            <motion.div
              style={{ y: cupY, rotate: cupRotate }}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative z-10 w-full max-w-md"
            >
              {/* Animated Steam Plumes */}
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-36 pointer-events-none z-20 flex justify-center">
                {/* Steam stream 1 */}
                <div className="absolute bottom-4 left-6 w-3 h-24 rounded-full bg-gradient-to-t from-white/30 via-white/10 to-transparent blur-[3px] animate-steam-1" />
                {/* Steam stream 2 */}
                <div className="absolute bottom-2 left-12 w-4 h-28 rounded-full bg-gradient-to-t from-[#F5EBDD]/40 via-white/15 to-transparent blur-[4px] animate-steam-2" />
                {/* Steam stream 3 */}
                <div className="absolute bottom-6 right-6 w-3 h-20 rounded-full bg-gradient-to-t from-white/25 via-white/10 to-transparent blur-[3px] animate-steam-3" />
              </div>

              {/* Cinematic Coffee Image with soft vignette */}
              <div className="relative rounded-3xl p-3 bg-gradient-to-b from-[#593A2B]/50 via-[#24150F]/70 to-[#24150F] border border-[#B87945]/30 shadow-2xl shadow-black/60 group">
                <div className="overflow-hidden rounded-2xl relative aspect-[4/5] sm:aspect-[4/4.5]">
                  <img
                    src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=85"
                    alt="Artisanal Handcrafted Coffee at Brew & Bean"
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24150F]/90 via-[#24150F]/20 to-transparent" />
                  
                  {/* Subtle caption bottom */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F5EBDD]">
                    <span className="font-serif italic text-sm">Caramel Macchiato Reserve</span>
                    <span className="px-2.5 py-1 rounded-full bg-[#24150F]/80 border border-[#B87945]/40 text-[#B87945] font-semibold">
                      ₹220
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Coffee Product Badge / Card */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute -bottom-6 -left-6 sm:-left-10 bg-[#FFFDF8] text-[#211812] p-4 rounded-2xl shadow-2xl border border-[#F5EBDD] max-w-[230px] z-20 animate-float"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-full bg-[#B87945] text-white flex items-center justify-center">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-[#B87945]">
                    Signature Blend
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#24150F]">Caramel Macchiato</h4>
                <p className="text-[11px] text-[#593A2B] mt-0.5 line-clamp-2">
                  Layered vanilla milk with golden salted caramel drizzle.
                </p>
                <button
                  onClick={() => addToCart(featuredItem, 1)}
                  className="mt-2.5 w-full py-1.5 px-3 rounded-lg bg-[#24150F] hover:bg-[#B87945] text-white text-[11px] font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Quick Add</span>
                  <span className="text-[#B87945] font-bold">₹220</span>
                </button>
              </motion.div>

              {/* Floating Rating Pill (Top Right) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="absolute -top-6 -right-4 sm:-right-8 bg-[#24150F]/90 backdrop-blur-md text-[#FFFDF8] px-4 py-2.5 rounded-full shadow-2xl border border-[#B87945]/40 flex items-center gap-2.5 z-20 animate-float-delayed"
              >
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <div className="text-xs">
                  <span className="font-bold text-[#FFFDF8]">4.95</span>
                  <span className="text-[#F5EBDD]/60 ml-1">Rating</span>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </motion.div>

      {/* Decorative Bottom Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#FFFDF8] to-transparent pointer-events-none" />
    </section>
  );
};
