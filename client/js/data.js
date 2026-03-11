// ─────────────────────────────────────────
// PRODUCTS DATA
// ─────────────────────────────────────────
const products = [
  {
    id: 1,
    name: 'Samsung Galaxy A55',
    brand: 'Samsung',
    cat: 'phones',
    img: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop&auto=format',
    bg: '#EFF6FF',
    price: 28999,
    old: 34999,
    badge: 'sale',
    rating: 4.6,
    reviews: 312,
    desc: '6.6" Super AMOLED display, 50MP camera, 5000mAh battery, 8GB RAM. Perfect for everyday use.',
    colors: ['Navy', 'Lilac', 'Ice Blue'],
    storage: ['128GB', '256GB']
  },
  {
    id: 2,
    name: 'Redmi Note 13 Pro',
    brand: 'Xiaomi',
    cat: 'phones',
    img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop&auto=format',
    bg: '#F0FDF4',
    price: 22999,
    old: null,
    badge: 'new',
    rating: 4.5,
    reviews: 189,
    desc: '200MP camera, 120Hz AMOLED, 67W fast charging, IP54 splash resistant. Great value phone.',
    colors: ['Midnight Black', 'Forest Green'],
    storage: ['128GB', '256GB']
  },
  {
    id: 3,
    name: 'Acer Aspire Lite',
    brand: 'Acer',
    cat: 'laptops',
    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop&auto=format',
    bg: '#F8FAFC',
    price: 39999,
    old: 46999,
    badge: 'sale',
    rating: 4.4,
    reviews: 97,
    desc: 'Intel Core i5 12th Gen, 8GB RAM, 512GB SSD, Windows 11. Thin, light and fast for students.',
    colors: ['Silver'],
    storage: ['512GB SSD']
  },
  {
    id: 4,
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    cat: 'audio',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&auto=format',
    bg: '#FFF7ED',
    price: 24999,
    old: 31990,
    badge: 'sale',
    rating: 4.9,
    reviews: 541,
    desc: 'Industry-leading noise cancellation, 30hr battery, crystal clear calls. Best ANC headphones.',
    colors: ['Black', 'Platinum Silver'],
    storage: ['N/A']
  },
  {
    id: 5,
    name: 'boAt Airdopes 141',
    brand: 'boAt',
    cat: 'audio',
    img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop&auto=format',
    bg: '#F0FDF4',
    price: 999,
    old: 2499,
    badge: 'sale',
    rating: 4.3,
    reviews: 4210,
    desc: '42H total playtime, ENx mic, Type-C charging, IPX4 water resistance. Budget king.',
    colors: ['Black', 'Blue', 'White'],
    storage: ['N/A']
  },
  {
    id: 6,
    name: 'Apple Watch SE (2nd Gen)',
    brand: 'Apple',
    cat: 'wearables',
    img: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop&auto=format',
    bg: '#F8FAFC',
    price: 29900,
    old: null,
    badge: 'new',
    rating: 4.7,
    reviews: 228,
    desc: 'Crash detection, heart rate, sleep tracking, Water resistant 50m. Best smartwatch under ₹30k.',
    colors: ['Midnight', 'Starlight', 'Silver'],
    storage: ['N/A']
  },
  {
    id: 7,
    name: 'Anker 65W GaN Charger',
    brand: 'Anker',
    cat: 'accessories',
    img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop&auto=format',
    bg: '#FFFBEB',
    price: 1799,
    old: 2299,
    badge: 'sale',
    rating: 4.8,
    reviews: 1120,
    desc: 'Charges laptop, phone and tablet simultaneously. Compact and travel-friendly. Universal compatibility.',
    colors: ['Black', 'White'],
    storage: ['N/A']
  },
  {
    id: 8,
    name: 'HP Victus 15 Gaming',
    brand: 'HP',
    cat: 'laptops',
    img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop&auto=format',
    bg: '#FFF1F2',
    price: 62999,
    old: 72000,
    badge: 'hot',
    rating: 4.6,
    reviews: 143,
    desc: 'AMD Ryzen 5 7535HS, RTX 3050, 16GB RAM, 512GB SSD. Affordable gaming laptop.',
    colors: ['Mica Silver', 'Performance Blue'],
    storage: ['512GB SSD']
  },
  {
    id: 9,
    name: 'OnePlus Nord Buds 3',
    brand: 'OnePlus',
    cat: 'audio',
    img: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=400&h=400&fit=crop&auto=format',
    bg: '#F0F9FF',
    price: 2299,
    old: 2999,
    badge: 'sale',
    rating: 4.4,
    reviews: 678,
    desc: '49dB ANC, 44H battery, IP55, Fast charging. Premium earbuds at budget price.',
    colors: ['Dew White', 'Vibe Green'],
    storage: ['N/A']
  },
  {
    id: 10,
    name: 'Logitech MX Master 3S',
    brand: 'Logitech',
    cat: 'accessories',
    img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&auto=format',
    bg: '#F8FAFC',
    price: 7495,
    old: 8995,
    badge: 'sale',
    rating: 4.9,
    reviews: 892,
    desc: '8K DPI sensor, ultra-quiet clicks, USB-C charging, works on any surface. Best productivity mouse.',
    colors: ['Black', 'Pale Grey'],
    storage: ['N/A']
  },
  {
    id: 11,
    name: 'Noise ColorFit Pro 5',
    brand: 'Noise',
    cat: 'wearables',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&auto=format',
    bg: '#F0FDF4',
    price: 3499,
    old: 4999,
    badge: 'hot',
    rating: 4.3,
    reviews: 2340,
    desc: '1.85" AMOLED, Bluetooth calling, SpO2 and HR monitor, 110+ sports modes. Budget smartwatch.',
    colors: ['Black', 'Rose Gold', 'Blue'],
    storage: ['N/A']
  },
  {
    id: 12,
    name: 'USB-C Hub 7-in-1',
    brand: 'UrbanX',
    cat: 'accessories',
    img: 'https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=400&h=400&fit=crop&auto=format',
    bg: '#FFFBEB',
    price: 1299,
    old: null,
    badge: 'new',
    rating: 4.2,
    reviews: 456,
    desc: 'HDMI 4K, 3x USB-A 3.0, SD/TF card reader, USB-C PD 100W. Perfect for laptops.',
    colors: ['Space Grey'],
    storage: ['N/A']
  }
];

// ─────────────────────────────────────────
// REVIEWS DATA
// ─────────────────────────────────────────
const reviewsData = [
  {
    name: 'Arjun Mehta',
    rating: 5,
    text: 'Got the Sony headphones — absolute game changer. The noise cancellation is insane for WFH.',
    product: 'Sony WH-1000XM5',
    date: '3 days ago'
  },
  {
    name: 'Priya Nair',
    rating: 5,
    text: 'boAt earbuds for ₹999 are unbelievable. Sound is clear and battery lasts forever. Ordered 2 more.',
    product: 'boAt Airdopes 141',
    date: '1 week ago'
  },
  {
    name: 'Rohit Sharma',
    rating: 4,
    text: 'HP Victus handles all my games smoothly. Delivery was fast and packaging was solid.',
    product: 'HP Victus 15 Gaming',
    date: '2 weeks ago'
  },
  {
    name: 'Anjali Singh',
    rating: 5,
    text: 'The Anker charger is so compact yet powerful. Charges my MacBook AND phone at the same time!',
    product: 'Anker 65W GaN Charger',
    date: '3 weeks ago'
  },
  {
    name: 'Dev Patel',
    rating: 4,
    text: 'Samsung A55 camera quality surprised me at this price. Very snappy and great battery backup.',
    product: 'Samsung Galaxy A55',
    date: '1 month ago'
  },
  {
    name: 'Simran Kaur',
    rating: 5,
    text: 'TechZone customer service helped me pick the right laptop. Quick and honest advice. Will shop again!',
    product: 'Acer Aspire Lite',
    date: '1 month ago'
  }
];

// ─────────────────────────────────────────
// ORDER TRACKER DATA
// ─────────────────────────────────────────
const orderData = {
  'TZ-20240192': { status: 'Out for Delivery 🚚', step: 3 },
  'TZ-20240085': { status: 'Delivered ✅',         step: 4 },
  'TZ-20240310': { status: 'Packed 📦',            step: 1 }
};

const stepLabels = ['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
