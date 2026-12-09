import React from 'react';
import { motion } from 'framer-motion';
import { Award, Flame, Coffee, Sparkles, CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/coffeeData';

export const WhyChooseUs = () => {
  const getIcon = (name) => {
    switch (name) {
      case 'Bean':
        return (
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M12 2C7.58 2 4 5.58 4 10C4 14.42 7.58 18 12 18C16.42 18 20 14.42 20 10C20 5.58 16.42 2 12 2ZM12 4C14.76 4 17.18 5.76 17.82 8.24C16.32 8.64 14.22 9.5 12 12C9.78 14.5 7.68 15.36 6.18 15.76C6.82 18.24 9.24 20 12 20C15.86 20 19 16.86 19 13H17C17 15.76 14.76 18 12 18C10.22 18 8.68 17.06 7.82 15.64C9.5 15.1 11.5 14.1 13.5 11.8C15.5 9.5 17.5 8.5 19.18 7.96C18.32 6.54 16.78 5.6 15 5.6C13.82 5.6 12.78 6.04 12 6.8V4Z" />
          </svg>
        );
      case 'Award':
        return <Award className="w-7 h-7" />;
      case 'Flame':
        return <Flame className="w-7 h-7" />;
      case 'Coffee':
      default:
        return <Coffee className="w-7 h-7" />;
    }
  };

  return (
    <section className="py-24 sm:py-32 bg-[#FFFDF8] relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#F5EBDD]/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5EBDD] text-[#593A2B] text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#B87945]" />
            <span>The Brew & Bean Standard</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#24150F]">
            WHY CHOOSE US
          </h2>

          <p className="text-base sm:text-lg text-[#593A2B] font-light max-w-2xl mx-auto">
            From the volcanic soils of high-altitude estates to the ceramic demitasse on your table, 
            every detail is held to uncompromising standards.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group p-8 rounded-3xl bg-white border border-[#F5EBDD] hover:border-[#B87945]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon box */}
                <div className="w-14 h-14 rounded-2xl bg-[#24150F] text-[#B87945] flex items-center justify-center mb-6 group-hover:bg-[#B87945] group-hover:text-[#24150F] transition-all duration-300 shadow-md">
                  {getIcon(item.icon)}
                </div>

                <span className="text-[11px] uppercase tracking-wider text-[#B87945] font-semibold block mb-1">
                  {item.subtitle}
                </span>

                <h3 className="font-serif text-xl font-bold text-[#24150F] mb-3">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#593A2B] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#F5EBDD]/60 flex items-center gap-1.5 text-xs text-[#B87945] font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Guaranteed Excellence</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
