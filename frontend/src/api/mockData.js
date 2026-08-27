export const mockCategories = [
  { id: 'cat-1', name: 'Electronics & Gadgets', slug: 'electronics', icon: 'Smartphone', productCount: 142, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80' },
  { id: 'cat-2', name: 'Audio & Acoustics', slug: 'audio', icon: 'Headphones', productCount: 89, image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80' },
  { id: 'cat-3', name: 'Fashion & Apparel', slug: 'fashion', icon: 'Shirt', productCount: 310, image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&auto=format&fit=crop&q=80' },
  { id: 'cat-4', name: 'Wearables & Tech', slug: 'wearables', icon: 'Watch', productCount: 64, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80' },
  { id: 'cat-5', name: 'Gaming & Setup', slug: 'gaming', icon: 'Gamepad2', productCount: 95, image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80' },
  { id: 'cat-6', name: 'Home & Workspace', slug: 'home-living', icon: 'Home', productCount: 120, image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop&q=80' },
];

export const mockBrands = [
  { id: 'b-1', name: 'Apple', slug: 'apple', logo: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=100&auto=format&fit=crop&q=80' },
  { id: 'b-2', name: 'Sony', slug: 'sony', logo: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=100&auto=format&fit=crop&q=80' },
  { id: 'b-3', name: 'Nike', slug: 'nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&auto=format&fit=crop&q=80' },
  { id: 'b-4', name: 'Bose', slug: 'bose', logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&auto=format&fit=crop&q=80' },
  { id: 'b-5', name: 'Logitech', slug: 'logitech', logo: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100&auto=format&fit=crop&q=80' },
  { id: 'b-6', name: 'Samsung', slug: 'samsung', logo: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100&auto=format&fit=crop&q=80' },
];

export const mockBanners = [
  {
    id: 'ban-1',
    title: 'Spatial Studio Sound 3.0',
    subtitle: 'Next-Gen Wireless Noise Cancelling',
    description: 'Immerse in ultra-high fidelity audio with acoustic beamforming and 40-hour continuous battery life.',
    tag: 'FLAGSHIP LAUNCH',
    ctaText: 'Explore Acoustics',
    ctaLink: '/product/sony-wh-1000xm5-wireless-headphones',
    bgGradient: 'from-slate-900 via-indigo-950 to-slate-900',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop&q=80',
    accentColor: 'indigo',
  },
  {
    id: 'ban-2',
    title: 'Titanium Performance Engineered',
    subtitle: 'MacBook Pro M3 Max Architecture',
    description: 'Unleash unprecedented compute efficiency with next-generation unified architecture and Liquid Retina XDR.',
    tag: 'CREATOR ESSENTIAL',
    ctaText: 'Shop MacBook Pro',
    ctaLink: '/product/apple-macbook-pro-16-m3-max',
    bgGradient: 'from-zinc-950 via-neutral-900 to-zinc-950',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&auto=format&fit=crop&q=80',
    accentColor: 'violet',
  },
  {
    id: 'ban-3',
    title: 'Minimal Precision Timepiece',
    subtitle: 'Titanium Ceramic Connected Watch',
    description: 'Sapphire crystal display, ECG biosensors, and 100m water resistance for modern pioneers.',
    tag: 'LIMITED EDITION',
    ctaText: 'Discover Wearables',
    ctaLink: '/products?category=wearables',
    bgGradient: 'from-stone-900 via-emerald-950 to-stone-900',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&auto=format&fit=crop&q=80',
    accentColor: 'emerald',
  },
];

export const mockProducts = [
  {
    id: 'prod-1',
    name: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones',
    slug: 'sony-wh-1000xm5-wireless-headphones',
    brand: 'Sony',
    category: 'audio',
    categoryName: 'Audio & Acoustics',
    price: 399.99,
    originalPrice: 449.99,
    rating: 4.9,
    reviewCount: 328,
    stock: 45,
    isFeatured: true,
    isTrending: true,
    badge: 'BESTSELLER',
    seller: { id: 'seller-1', name: 'Apex Sound Labs', verified: true, rating: 4.9 },
    description: 'Industry-leading noise cancellation optimized with two processors and 8 microphones. Enjoy crystal clear hands-free calling and up to 30-hour battery life with fast charging.',
    features: [
      'Auto NC Optimizer dynamically adjusts sound isolation',
      'Ultra-comfortable, lightweight design with soft fit leather',
      '30-hour battery life (3 min charge gives 3 hours playback)',
      'Multipoint connection allows switching between two devices instantly',
      'Precise Voice Pickup Technology with AI noise reduction'
    ],
    variants: {
      colors: [
        { name: 'Silver Platinum', value: '#E5E5EA', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80', inStock: true },
        { name: 'Midnight Black', value: '#1C1C1E', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80', inStock: true },
        { name: 'Midnight Blue', value: '#1E293B', image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80', inStock: true },
      ],
      editions: [
        { name: 'Standard Edition', priceOffset: 0 },
        { name: 'Creator Bundle (+ Case & Cable)', priceOffset: 49.99 },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1000&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'prod-2',
    name: 'Apple MacBook Pro 16" (M3 Max, 36GB RAM, 1TB SSD)',
    slug: 'apple-macbook-pro-16-m3-max',
    brand: 'Apple',
    category: 'electronics',
    categoryName: 'Electronics & Gadgets',
    price: 3499.00,
    originalPrice: 3799.00,
    rating: 4.95,
    reviewCount: 184,
    stock: 18,
    isFeatured: true,
    isTrending: true,
    badge: 'NEW',
    seller: { id: 'seller-2', name: 'Silicon Core Direct', verified: true, rating: 5.0 },
    description: 'The 16-inch MacBook Pro blasts forward with M3 Max, an extraordinarily advanced chip that brings massive performance and capabilities for the most extreme workflows.',
    features: [
      '16-core CPU and 40-core GPU for insane rendering speeds',
      '16.2-inch Liquid Retina XDR display with 1600 nits peak brightness',
      'Up to 22 hours of battery life with extreme power efficiency',
      'Six-speaker sound system with force-cancelling woofers',
      'Three Thunderbolt 4 ports, HDMI port, SDXC card slot, MagSafe 3'
    ],
    variants: {
      colors: [
        { name: 'Space Black', value: '#1E1E24', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80', inStock: true },
        { name: 'Silver', value: '#E2E8F0', image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80', inStock: true },
      ],
      storage: [
        { name: '1TB SSD', priceOffset: 0 },
        { name: '2TB SSD', priceOffset: 400 },
        { name: '4TB SSD', priceOffset: 1000 },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=1000&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'prod-3',
    name: 'Nike Air Max Pulse Roam - Performance Edition',
    slug: 'nike-air-max-pulse-roam',
    brand: 'Nike',
    category: 'fashion',
    categoryName: 'Fashion & Apparel',
    price: 169.99,
    originalPrice: 199.99,
    rating: 4.7,
    reviewCount: 92,
    stock: 60,
    isFeatured: true,
    isTrending: false,
    badge: 'HOT',
    seller: { id: 'seller-3', name: 'Urban Athletics', verified: true, rating: 4.8 },
    description: 'Pulling inspiration from the London music scene, the Air Max Pulse brings a tough, utilitarian edge to the iconic Air Max lineage.',
    features: [
      'Point-loaded cushioning with responsive plastic clip',
      'Textile-wrapped midsole with vacuum-sealed accents',
      'Durable rubber Waffle outsole for multi-surface traction',
      'Foam midsole provides cloud-like all-day comfort'
    ],
    variants: {
      colors: [
        { name: 'Obsidian Pulse', value: '#1E293B', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80', inStock: true },
        { name: 'Pure Platinum', value: '#F1F5F9', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80', inStock: true },
      ],
      sizes: [
        { name: 'US 8', inStock: true },
        { name: 'US 9', inStock: true },
        { name: 'US 10', inStock: true },
        { name: 'US 11', inStock: true },
        { name: 'US 12', inStock: false },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'prod-4',
    name: 'Logitech MX Master 3S Wireless Performance Mouse',
    slug: 'logitech-mx-master-3s-mouse',
    brand: 'Logitech',
    category: 'electronics',
    categoryName: 'Electronics & Gadgets',
    price: 99.99,
    originalPrice: 119.99,
    rating: 4.88,
    reviewCount: 412,
    stock: 85,
    isFeatured: false,
    isTrending: true,
    badge: 'POPULAR',
    seller: { id: 'seller-2', name: 'Silicon Core Direct', verified: true, rating: 5.0 },
    description: 'An icon remastered. Feel every single moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor.',
    features: [
      'Quiet clicks deliver satisfying tactile feel with 90% less noise',
      'MagSpeed electromagnetic scrolling - 1,000 lines in 1 second',
      '8,000 DPI optical sensor tracks anywhere, even on glass',
      'Ergonomic silhouette crafted to support your palm and fingers'
    ],
    variants: {
      colors: [
        { name: 'Graphite', value: '#334155', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80', inStock: true },
        { name: 'Pale Grey', value: '#E2E8F0', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80', inStock: true },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=1000&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'prod-5',
    name: 'Bose QuietComfort Ultra Wireless Earbuds',
    slug: 'bose-quietcomfort-ultra-earbuds',
    brand: 'Bose',
    category: 'audio',
    categoryName: 'Audio & Acoustics',
    price: 299.00,
    originalPrice: 329.00,
    rating: 4.75,
    reviewCount: 145,
    stock: 22,
    isFeatured: true,
    isTrending: false,
    badge: 'PREMIUM',
    seller: { id: 'seller-1', name: 'Apex Sound Labs', verified: true, rating: 4.9 },
    description: 'Groundbreaking spatialized audio for more immersive listening that makes your music feel realer than ever before. World-class noise cancellation tuned specifically to you.',
    features: [
      'Bose Immersive Audio pushes boundaries of sound perception',
      'CustomTune technology auto-adjusts cancellation to ears',
      'Up to 6 hours listening (up to 24 hours with charging case)',
      'IPX4 water-resistant rating handles sweat and splashes'
    ],
    variants: {
      colors: [
        { name: 'Black', value: '#0F172A', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80', inStock: true },
        { name: 'White Smoke', value: '#F8FAFC', image: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=800&auto=format&fit=crop&q=80', inStock: true },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=1000&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'prod-6',
    name: 'Apple Watch Ultra 2 (GPS + Cellular, 49mm Titanium)',
    slug: 'apple-watch-ultra-2-titanium',
    brand: 'Apple',
    category: 'wearables',
    categoryName: 'Wearables & Tech',
    price: 799.00,
    originalPrice: 849.00,
    rating: 4.92,
    reviewCount: 260,
    stock: 14,
    isFeatured: true,
    isTrending: true,
    badge: 'TITANIUM',
    seller: { id: 'seller-2', name: 'Silicon Core Direct', verified: true, rating: 5.0 },
    description: 'The ultimate sports and adventure watch. Powered by S9 SiP with Double Tap gesture control, precision dual-frequency GPS, and 3000 nits display brightness.',
    features: [
      'Rugged 49mm aerospace-grade titanium case',
      'Dual-frequency GPS provides exceptional accuracy in dense cities',
      'Water resistance to 100m with EN13319 dive certification',
      'Up to 36 hours normal use (72 hours in Low Power Mode)'
    ],
    variants: {
      bands: [
        { name: 'Alpine Loop (Blue)', priceOffset: 0 },
        { name: 'Trail Loop (Orange/Beige)', priceOffset: 0 },
        { name: 'Ocean Band (Navy)', priceOffset: 49 },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=1000&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'prod-7',
    name: 'Keychron Q1 Pro Custom Wireless Mechanical Keyboard',
    slug: 'keychron-q1-pro-wireless-keyboard',
    brand: 'Logitech',
    category: 'gaming',
    categoryName: 'Gaming & Setup',
    price: 199.99,
    originalPrice: 229.99,
    rating: 4.85,
    reviewCount: 78,
    stock: 35,
    isFeatured: false,
    isTrending: true,
    badge: 'HOT',
    seller: { id: 'seller-4', name: 'MechKeyboards Global', verified: true, rating: 4.7 },
    description: 'Full aluminum CNC machined 75% layout custom keyboard with QMK/VIA programmable knobs, hot-swappable switches, and Bluetooth 5.1.',
    features: [
      'Full CNC aluminum body with double-gasket acoustic mounting',
      'Hot-swappable design compatible with 3-pin & 5-pin MX switches',
      'South-facing RGB backlighting with 22 dynamic lighting modes',
      'KSA double-shot PBT keycaps'
    ],
    variants: {
      switches: [
        { name: 'K Pro Red (Linear, Silent)', priceOffset: 0 },
        { name: 'K Pro Brown (Tactile)', priceOffset: 0 },
        { name: 'K Pro Banana (Heavy Tactile)', priceOffset: 15 },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=1000&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: 'prod-8',
    name: 'Samsung Odyssey Neo G9 49" Dual QHD Curved Gaming Monitor',
    slug: 'samsung-odyssey-neo-g9-monitor',
    brand: 'Samsung',
    category: 'gaming',
    categoryName: 'Gaming & Setup',
    price: 1299.99,
    originalPrice: 1599.99,
    rating: 4.78,
    reviewCount: 110,
    stock: 8,
    isFeatured: true,
    isTrending: false,
    badge: 'SAVE $300',
    seller: { id: 'seller-2', name: 'Silicon Core Direct', verified: true, rating: 5.0 },
    description: 'Quantum Mini-LED curved 1000R gaming monitor with 240Hz refresh rate, 1ms response time, and Quantum HDR2000.',
    features: [
      '49-inch Dual QHD 5120x1440 resolution ultra-wide screen',
      'Quantum Mini-LED with 2,048 local dimming zones',
      '240Hz refresh rate with AMD FreeSync Premium Pro',
      'CoreSync futuristic rear ambient lighting technology'
    ],
    variants: {
      options: [
        { name: 'Standard Stand', priceOffset: 0 },
        { name: 'Heavy-Duty Ergonomic Arm Included', priceOffset: 150 },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=1000&auto=format&fit=crop&q=80',
    ],
  }
];

export const mockUser = {
  id: 'usr-customer-01',
  name: 'Alex Vance',
  email: 'alex.vance@aurora.io',
  role: 'CUSTOMER',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  phone: '+1 (555) 234-8901',
  addresses: [
    {
      id: 'addr-1',
      isDefault: true,
      name: 'Alex Vance',
      street: '742 Evergreen Terrace, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94107',
      country: 'United States',
      phone: '+1 (555) 234-8901'
    },
    {
      id: 'addr-2',
      isDefault: false,
      name: 'Alex Vance (Work)',
      street: '500 Howard Street, Fl 12',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'United States',
      phone: '+1 (555) 998-1122'
    }
  ]
};

export const mockSellerUser = {
  id: 'usr-seller-01',
  name: 'Marcus Vance',
  email: 'marcus@apexsoundlabs.com',
  role: 'SELLER',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
  phone: '+1 (555) 304-9912',
  sellerProfile: {
    id: 'seller-1',
    storeName: 'Apex Sound Labs',
    status: 'VERIFIED',
    balance: 42890.50,
    rating: 4.9,
    totalSales: 1420
  }
};

export const mockAdminUser = {
  id: 'usr-admin-01',
  name: 'Sarah Connor',
  email: 'admin@aurora.io',
  role: 'ADMIN',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
  phone: '+1 (555) 900-0001'
};

export const mockOrders = [
  {
    id: 'ORD-98214',
    createdAt: '2026-08-22T14:32:00Z',
    status: 'SHIPPED',
    trackingNumber: 'TRK-99018472US',
    carrier: 'FedEx Express Next Day',
    estimatedDelivery: '2026-08-26',
    paymentMethod: 'Razorpay / UPI',
    paymentId: 'pay_Nq98xK198aLm',
    shippingAddress: mockUser.addresses[0],
    subtotal: 799.00,
    tax: 63.92,
    shippingFee: 0.00,
    discount: 79.90,
    totalAmount: 783.02,
    items: [
      {
        id: 'item-1',
        productId: 'prod-6',
        name: 'Apple Watch Ultra 2 (GPS + Cellular, 49mm Titanium)',
        slug: 'apple-watch-ultra-2-titanium',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=80',
        variant: 'Trail Loop (Orange/Beige)',
        unitPrice: 799.00,
        quantity: 1,
        status: 'SHIPPED'
      }
    ],
    timeline: [
      { status: 'Order Placed', timestamp: '2026-08-22 14:32', description: 'Order received and payment verified via Razorpay.' },
      { status: 'Confirmed', timestamp: '2026-08-22 15:05', description: 'Seller Silicon Core Direct confirmed inventory allocation.' },
      { status: 'Shipped', timestamp: '2026-08-23 09:15', description: 'Package handed over to FedEx Express facility.' },
      { status: 'Out for Delivery', timestamp: 'Pending', description: 'Package arrival at local distribution center.' },
      { status: 'Delivered', timestamp: 'Pending', description: 'Delivered and signature captured.' },
    ]
  },
  {
    id: 'ORD-94110',
    createdAt: '2026-08-10T10:14:00Z',
    status: 'DELIVERED',
    trackingNumber: 'TRK-88129033US',
    carrier: 'DHL Express',
    estimatedDelivery: '2026-08-13',
    paymentMethod: 'Credit Card (Visa ending in 4242)',
    paymentId: 'pay_Kp8182937aBc',
    shippingAddress: mockUser.addresses[0],
    subtotal: 499.98,
    tax: 39.99,
    shippingFee: 0.00,
    discount: 50.00,
    totalAmount: 489.97,
    items: [
      {
        id: 'item-2',
        productId: 'prod-1',
        name: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones',
        slug: 'sony-wh-1000xm5-wireless-headphones',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80',
        variant: 'Midnight Black',
        unitPrice: 399.99,
        quantity: 1,
        status: 'DELIVERED'
      },
      {
        id: 'item-3',
        productId: 'prod-4',
        name: 'Logitech MX Master 3S Wireless Performance Mouse',
        slug: 'logitech-mx-master-3s-mouse',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&auto=format&fit=crop&q=80',
        variant: 'Graphite',
        unitPrice: 99.99,
        quantity: 1,
        status: 'DELIVERED'
      }
    ],
    timeline: [
      { status: 'Order Placed', timestamp: '2026-08-10 10:14', description: 'Order created.' },
      { status: 'Confirmed', timestamp: '2026-08-10 11:00', description: 'Order confirmed.' },
      { status: 'Shipped', timestamp: '2026-08-11 08:30', description: 'Dispatched via DHL.' },
      { status: 'Out for Delivery', timestamp: '2026-08-13 07:45', description: 'Courier on the way.' },
      { status: 'Delivered', timestamp: '2026-08-13 13:20', description: 'Delivered to front door.' },
    ]
  }
];

export const mockReturns = [
  {
    id: 'RET-40192',
    orderId: 'ORD-94110',
    itemId: 'item-3',
    productName: 'Logitech MX Master 3S Wireless Performance Mouse',
    productImage: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&auto=format&fit=crop&q=80',
    reason: 'Bought by mistake / Changed mind',
    status: 'REFUNDED',
    refundAmount: 99.99,
    requestedAt: '2026-08-15T09:30:00Z',
    refundedAt: '2026-08-18T16:20:00Z',
    trackingNumber: 'RET-UPS-1928374'
  }
];

export const mockAdminStats = {
  totalRevenue: 248920.80,
  monthlyGrowth: 18.4,
  totalOrders: 3840,
  activeUsers: 12450,
  totalSellers: 148,
  pendingSellerApprovals: 4,
  revenueSeries: [
    { month: 'Jan', revenue: 18500, orders: 290 },
    { month: 'Feb', revenue: 22400, orders: 340 },
    { month: 'Mar', revenue: 28900, orders: 410 },
    { month: 'Apr', revenue: 34100, orders: 490 },
    { month: 'May', revenue: 39800, orders: 580 },
    { month: 'Jun', revenue: 47200, orders: 670 },
    { month: 'Jul', revenue: 58120, orders: 810 },
  ]
};

export const mockSellerStats = {
  totalSales: 42890.50,
  growthRate: 24.2,
  orderCount: 412,
  activeProducts: 28,
  lowStockCount: 3,
  pendingReturns: 1,
  recentOrders: mockOrders,
  revenueSeries: [
    { day: 'Mon', revenue: 1420 },
    { day: 'Tue', revenue: 2150 },
    { day: 'Wed', revenue: 1890 },
    { day: 'Thu', revenue: 3200 },
    { day: 'Fri', revenue: 2800 },
    { day: 'Sat', revenue: 4100 },
    { day: 'Sun', revenue: 3650 },
  ]
};
