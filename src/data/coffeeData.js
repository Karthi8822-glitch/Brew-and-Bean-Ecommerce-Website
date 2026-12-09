export const COFFEE_MENU = [
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'hot',
    price: 120,
    tag: 'Classic',
    description: 'A concentrated shot of full-bodied coffee with a thick, golden-hazelnut crema and intense aromatic depth.',
    notes: 'Dark chocolate, toasted walnut, smoky sweetness',
    intensity: '5 / 5',
    temp: 'Hot',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'hot',
    price: 160,
    tag: 'House Special',
    description: 'Equal parts dark espresso, silky steamed milk, and a thick cushion of velvety microfoam dusted with cocoa.',
    notes: 'Sweet cream, milk chocolate, dusting of cinnamon',
    intensity: '3 / 5',
    temp: 'Hot',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'cafe-latte',
    name: 'Cafe Latte',
    category: 'hot',
    price: 180,
    tag: 'Barista Choice',
    description: 'Smooth, creamy, and gently balanced. Freshly extracted espresso poured into a warm blanket of textured steamed milk.',
    notes: 'Vanilla bean, roasted almond, velvety foam',
    intensity: '2 / 5',
    temp: 'Hot',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    id: 'mocha',
    name: 'Mocha',
    category: 'specialty',
    price: 200,
    tag: 'Indulgent',
    description: 'Artisanal single-origin cocoa ganache harmoniously blended with bold espresso and steamed milk, capped with cream.',
    notes: 'Bittersweet cacao, brown sugar, melted truffle',
    intensity: '3 / 5',
    temp: 'Hot / Iced',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'specialty',
    price: 220,
    tag: 'Best Seller',
    description: 'Freshly steamed milk marked with rich espresso shots and crowned with buttery handmade caramel drizzle.',
    notes: 'Salted caramel, buttery vanilla, golden toffee',
    intensity: '3 / 5',
    temp: 'Hot / Iced',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'cold',
    price: 190,
    tag: 'Crowd Favorite',
    description: 'Signature 18-hour cold brew blended with chilled milk and organic cane syrup over slow-melting clear ice spheres.',
    notes: 'Roasted hazelnut, honey, creamy malt',
    intensity: '4 / 5',
    temp: 'Chilled',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    category: 'specialty',
    price: 210,
    tag: 'Signature',
    description: 'A decadent combination of espresso layered over sweet condensed milk, whole milk, and a dusting of Ceylon cinnamon.',
    notes: 'Sweet condensed milk, warm spice, toasted pecans',
    intensity: '3 / 5',
    temp: 'Hot / Iced',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'hot',
    price: 140,
    tag: 'Pure & Bold',
    description: 'Two double shots of specialty espresso carefully poured over hot filtered spring water to preserve delicate top crema.',
    notes: 'Citrus zest, roasted cedar, crisp clarity',
    intensity: '4 / 5',
    temp: 'Hot / Iced',
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=800&q=80',
    featured: false
  }
];

export const BEST_SELLERS = [
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    badge: '👑 No. 1 Best Seller',
    tagline: 'Liquid Gold in Every Sip',
    price: 220,
    description: 'Our signature espresso poured over velvet vanilla foam, cascading into a web of artisan sea-salt caramel sauce.',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=900&q=80',
    origin: 'Ethiopian Yirgacheffe & Colombian Supremo Blend',
    roast: 'Medium Dark',
    rating: 4.95,
    reviews: 640
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    badge: '✨ House Signature',
    tagline: 'Silky, Sweet & Addictive',
    price: 210,
    description: 'A luxurious pairing of caramelized condensed milk and full-bodied espresso, finished with micro-grated cinnamon.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80',
    origin: 'Guatemala Antigua Single Origin',
    roast: 'Medium Roast',
    rating: 4.92,
    reviews: 512
  },
  {
    id: 'cold-coffee',
    name: 'Artisan Cold Brew Special',
    badge: '❄️ Summer Sensation',
    tagline: 'Steeped 18 Hours to Perfection',
    price: 190,
    description: 'Brewed with zero heat for 18 hours using glacier-filtered water to eliminate bitterness and highlight natural sweetness.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80',
    origin: 'Sumatra Mandheling Micro-lot',
    roast: 'Dark French Roast',
    rating: 4.88,
    reviews: 428
  },
  {
    id: 'cappuccino',
    name: 'Classic Velvet Cappuccino',
    badge: '☕ Award Winner 2025',
    tagline: 'The Standard of True Barista Craft',
    price: 160,
    description: 'Crafted with competition-grade single origin espresso, dialed in daily for peak floral and chocolate aromatics.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80',
    origin: 'Costa Rica Tarrazú',
    roast: 'Medium City Roast',
    rating: 4.9,
    reviews: 380
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Bean',
    title: 'Premium Coffee Beans',
    subtitle: '100% Single-Origin Arabica',
    description: 'Directly ethically sourced from high-altitude estates in Ethiopia, Colombia, and Chikmagalur with strict quality grading.'
  },
  {
    icon: 'Award',
    title: 'Expert Baristas',
    subtitle: 'SCA Certified Masters',
    description: 'Our passionate artisans calibrate grinders every morning, mastering extraction pressure and silky micro-foam art.'
  },
  {
    icon: 'Flame',
    title: 'Freshly Roasted',
    subtitle: 'Small-Batch Daily Roasts',
    description: 'Roasting in precision 5kg drum roasters every 48 hours ensures that vibrant aromatic oils reach your cup at peak bloom.'
  },
  {
    icon: 'Coffee',
    title: 'Cozy Atmosphere',
    subtitle: 'Sanctuary for the Senses',
    description: 'Warm timber interiors, lo-fi vinyl beats, curated reading corners, and high-speed Wi-Fi designed for relaxed inspiration.'
  }
];

export const CUSTOMER_REVIEWS = [
  {
    id: 1,
    name: 'Aarav Mehta',
    role: 'Architect & Coffee Connoisseur',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    title: 'The Spanish Latte is unforgettable',
    review: 'Brew & Bean has ruined every other cafe for me in the best way possible. The balance of sweetness in their Spanish Latte and the aroma of freshly roasted beans in the air is magical.',
    date: '2 days ago'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Brand Strategist',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    title: 'An aesthetic sanctuary for work & coffee',
    review: 'From the warm minimalist design to the heavenly Caramel Macchiato, everything feels crafted with immense intentionality. The staff remembers my exact roast preference every visit!',
    date: '1 week ago'
  },
  {
    id: 3,
    name: 'Kabir Sengupta',
    role: 'Creative Director',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    title: 'Proper European specialty standard',
    review: 'Their double shot espresso is pure perfection — hazelnut crema, zero bitterness, vibrant fruit notes. If you genuinely care about roast science and taste profiles, this is the spot.',
    date: '2 weeks ago'
  },
  {
    id: 4,
    name: 'Ananya Deshmukh',
    role: 'Pastry Chef & Food Writer',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    title: 'The microfoam texture is art in motion',
    review: 'The velvety microfoam on the Cappuccino is like sipping silk. Paired with their warm, welcoming baristas, Brew & Bean has truly redefined coffee culture in our city.',
    date: '3 weeks ago'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Manual Pour Over Ritual',
    subtitle: 'V60 Hand Brew • Chemex',
    category: 'Brewing',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    span: 'col-span-1 md:col-span-2 row-span-1'
  },
  {
    id: 'g2',
    title: 'Silky Rosetta Latte Art',
    subtitle: 'Competition Pour',
    category: 'Latte Art',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=80',
    span: 'col-span-1 md:col-span-1 row-span-1'
  },
  {
    id: 'g3',
    title: 'Master Barista in Flow',
    subtitle: 'Dialing in the Extraction',
    category: 'Barista Craft',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80',
    span: 'col-span-1 md:col-span-1 row-span-2'
  },
  {
    id: 'g4',
    title: 'Warm Sanctuary Interiors',
    subtitle: 'Wood, Brass & Sunlight',
    category: 'Cafe Interior',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
    span: 'col-span-1 md:col-span-2 row-span-1'
  },
  {
    id: 'g5',
    title: 'Freshly Roasted Arabica',
    subtitle: 'Small-Batch Drum Roasting',
    category: 'Roastery',
    image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=900&q=80',
    span: 'col-span-1 md:col-span-1 row-span-1'
  },
  {
    id: 'g6',
    title: 'Slow Chilled Drip Infusion',
    subtitle: 'Cold Brew Laboratory',
    category: 'Cold Brew',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    span: 'col-span-1 md:col-span-2 row-span-1'
  }
];
