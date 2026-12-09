import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ShoppingBag, Sparkles, Flame, Check, Droplets, RefreshCw } from 'lucide-react';
import { COFFEE_MENU } from '../data/coffeeData';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabaseClient';

export const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [quantities, setQuantities] = useState({});
  const [products, setProducts] = useState(COFFEE_MENU);
  const [loading, setLoading] = useState(false);
  const { addToCart } = useCart();

  const categories = [
    { id: 'all', label: 'All Creations' },
    { id: 'hot', label: 'Hot Coffee' },
    { id: 'cold', label: 'Cold Coffee' },
    { id: 'specialty', label: 'Specialty Brews' },
  ];

  useEffect(() => {
    fetchLiveProducts();

    // Subscribe to realtime product changes in Supabase
    const channel = supabase
      .channel('public:products')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        fetchLiveProducts();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchLiveProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('price', { ascending: true });

      if (error) {
        console.warn('Falling back to local menu dataset:', error.message);
        return;
      }

      if (data && data.length > 0) {
        const mapped = data.map(item => ({
          ...item,
          id: item.id,
          tag: item.is_featured ? 'Featured' : (item.category === 'specialty' ? 'Specialty' : 'House Favorite'),
          temp: item.category === 'cold' ? 'Chilled' : 'Hot',
          image: item.image_url || COFFEE_MENU[0].image
        }));
        setProducts(mapped);
      }
    } catch (err) {
      console.warn('Supabase fetch error, using local fallback:', err);
    }
  };

  const filteredItems = activeCategory === 'all'
    ? products
    : products.filter(item => item.category === activeCategory);

  const getQuantity = (id) => quantities[id] || 1;

  const handleQtyChange = (id, delta) => {
    setQuantities(prev => {
      const current = prev[id] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const handleAdd = (item) => {
    const qty = getQuantity(item.id);
    addToCart(item, qty);
    setQuantities(prev => ({ ...prev, [item.id]: 1 }));
  };

  return (
    <section id="menu" className="py-24 sm:py-32 bg-[#F5EBDD]/40 relative overflow-hidden">
      {/* Decorative background blurbs */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-[#B87945]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#593A2B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#24150F] text-[#B87945] text-xs font-semibold tracking-widest uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Artisanal Barista Selection • Supabase Live</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#24150F]">
            FIND YOUR PERFECT BREW
          </h2>
          
          <p className="text-base sm:text-lg text-[#593A2B] font-light max-w-2xl mx-auto">
            Each coffee is custom extracted from small-batch roasted single-origin beans, 
            steeped and textured to elevate your daily ritual.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'bg-[#24150F] text-[#FFFDF8] shadow-md scale-105'
                      : 'bg-white/80 text-[#593A2B] hover:bg-white hover:text-[#24150F] border border-[#F5EBDD]'
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterIndicator"
                      className="absolute inset-0 rounded-full border-2 border-[#B87945] pointer-events-none"
                      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Coffee Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group bg-white rounded-3xl overflow-hidden border border-[#F5EBDD] hover:border-[#B87945]/50 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Zoom effect */}
                  <div className="relative aspect-square overflow-hidden bg-[#24150F]">
                    <img
                      src={item.image || item.image_url}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                    {/* Tag Badge */}
                    <div className="absolute top-3 left-3 bg-[#24150F]/85 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-medium text-[#FFFDF8] border border-[#B87945]/30">
                      {item.tag || item.notes?.split(',')[0] || 'Artisan Special'}
                    </div>

                    {/* Temperature Pill */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-[#593A2B]">
                      {item.temp || 'Fresh Brew'}
                    </div>

                    {/* Price Tag in Image */}
                    <div className="absolute bottom-3 right-3 bg-[#B87945] text-[#24150F] px-3.5 py-1 rounded-full font-serif font-bold text-sm shadow-lg">
                      ₹{item.price}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-serif text-xl font-bold text-[#24150F] group-hover:text-[#B87945] transition-colors">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-xs text-[#593A2B] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    {/* Flavor Notes Pill */}
                    <div className="pt-1">
                      <span className="text-[10px] uppercase tracking-wider text-[#B87945] font-semibold block mb-0.5">
                        Tasting Profile
                      </span>
                      <p className="text-xs text-[#24150F]/80 italic font-serif truncate">
                        {item.notes || 'Velvet cream, aromatic cocoa, honey'}
                      </p>
                    </div>

                    {/* Intensity meter */}
                    <div className="flex items-center justify-between text-[11px] text-[#593A2B]/80 pt-1 border-t border-[#F5EBDD]">
                      <span>Roast Intensity</span>
                      <span className="font-semibold text-[#24150F]">{item.intensity || '4 / 5'}</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-5 pt-0">
                  <div className="flex items-center gap-2">
                    {/* Quantity Selector */}
                    <div className="flex items-center bg-[#F5EBDD]/60 rounded-full border border-[#F5EBDD] p-1">
                      <button
                        onClick={() => handleQtyChange(item.id, -1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[#24150F] hover:bg-white transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-semibold text-[#24150F] w-6 text-center">
                        {getQuantity(item.id)}
                      </span>
                      <button
                        onClick={() => handleQtyChange(item.id, 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[#24150F] hover:bg-white transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Add to Cart CTA */}
                    <button
                      onClick={() => handleAdd(item)}
                      className="flex-1 py-2.5 px-4 rounded-full bg-[#24150F] hover:bg-[#B87945] text-[#FFFDF8] text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Menu Notice */}
        <div className="mt-14 text-center">
          <p className="text-xs text-[#593A2B]/80 inline-flex items-center gap-2 bg-white/70 px-5 py-2.5 rounded-full border border-[#F5EBDD]">
            <span>🌱 Oat Milk, Almond Milk, Soy, and Decaf options available upon request</span>
          </p>
        </div>

      </div>
    </section>
  );
};
