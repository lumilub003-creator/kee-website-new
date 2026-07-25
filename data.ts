import { Product, FAQItem, Banner } from './types';

export const IMAGES = {
  hero: '/src/assets/images/hero_banner_kurti_1784964657461.jpg',
  hero_partywear: '/src/assets/images/hero_banner_partywear_1784964673253.jpg',
  hero_anarkali: '/src/assets/images/hero_banner_anarkali_1784964688810.jpg',
  hero_maxi: '/src/assets/images/hero_banner_maxi_1784964700681.jpg',
  hero_western: '/src/assets/images/hero_banner_western_1784964717489.jpg',
  hero_saree: '/src/assets/images/hero_banner_saree_1784964729971.jpg',
  kurtis: '/src/assets/images/south_indian_kurti_model_1784941767427.jpg',
  maxis: '/src/assets/images/south_indian_maxi_model_1784941785048.jpg',
  coords: '/src/assets/images/south_indian_coord_model_1784941798345.jpg',
  anarkali: '/src/assets/images/south_indian_anarkali_model_1784941810834.jpg',
  partywear: '/src/assets/images/south_indian_partywear_model_1784942848812.jpg',
  dresses: '/src/assets/images/south_indian_dresses_model_1784944671479.jpg',
  tops: '/src/assets/images/south_indian_tops_model_1784944685530.jpg',
  avatar: '/src/assets/images/south_indian_female_avatar_1784941827553.jpg',
};

export const COLLECTIONS = [
  {
    id: 'kurtis',
    name: 'Kurtis',
    tagline: 'Imperial Slub & Raw Silk',
    description: 'Expertly tailored straight-cut and A-line kurtis featuring traditional handloom raw silk, detailed with exquisite zari borders and hand-embroidery.',
    image: IMAGES.kurtis,
    path: '/collections/kurtis'
  },
  {
    id: 'maxis',
    name: 'Maxi Dresses',
    tagline: 'Sartorial Flow & Grandeur',
    description: 'Spectacular, floor-sweeping silhouettes made with heavy-gauge premium raw silk that drapes with weight and royal majesty.',
    image: IMAGES.maxis,
    path: '/collections/maxi-dresses'
  },
  {
    id: 'coords',
    name: 'Co-ord Sets',
    tagline: 'Modern Atelier Tailoring',
    description: 'Clean-lined, matching tunic and trouser ensembles tailored from crisp raw silk, perfect for the modern elite Indian woman.',
    image: IMAGES.coords,
    path: '/collections/co-ord-sets'
  },
  {
    id: 'partywear',
    name: 'Party Wear',
    tagline: 'Glamorous Evening Elegance',
    description: 'Opulent Indo-Western gowns, embroidered jacket sets, and celebratory attire crafted for high-fashion soirées.',
    image: IMAGES.partywear,
    path: '/collections/party-wear'
  }
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    title: 'Premium Kurtis',
    subtitle: 'Luxury Women\'s Fashion',
    image: IMAGES.hero,
    ctaText: 'Shop Collection',
    ctaView: 'shop',
    ctaArg: 'Kurtis',
    isActive: true
  },
  {
    id: 'banner-2',
    title: 'Party Wear',
    subtitle: 'Luxury Women\'s Fashion',
    image: IMAGES.hero_partywear,
    ctaText: 'Shop Collection',
    ctaView: 'shop',
    ctaArg: 'Party Wear',
    isActive: true
  },
  {
    id: 'banner-3',
    title: 'Anarkali',
    subtitle: 'Luxury Women\'s Fashion',
    image: IMAGES.hero_anarkali,
    ctaText: 'Shop Collection',
    ctaView: 'shop',
    ctaArg: 'Anarkali',
    isActive: true
  },
  {
    id: 'banner-4',
    title: 'Maxi Dresses',
    subtitle: 'Luxury Women\'s Fashion',
    image: IMAGES.hero_maxi,
    ctaText: 'Shop Collection',
    ctaView: 'shop',
    ctaArg: 'Maxi Dresses',
    isActive: true
  },
  {
    id: 'banner-5',
    title: 'Western Wear',
    subtitle: 'Luxury Women\'s Fashion',
    image: IMAGES.hero_western,
    ctaText: 'Shop Collection',
    ctaView: 'shop',
    ctaArg: 'Western Wear',
    isActive: true
  },
  {
    id: 'banner-6',
    title: 'Sarees',
    subtitle: 'Luxury Women\'s Fashion',
    image: IMAGES.hero_saree,
    ctaText: 'Shop Collection',
    ctaView: 'shop',
    ctaArg: 'Kurtis',
    isActive: true
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'KEE-RS01',
    name: 'Royal Emerald Hand-Embroidered Raw Silk Kurti',
    tagline: 'Gilded motifs on pristine natural slub silk',
    collection: 'Kurtis',
    price: 4899,
    originalPrice: 5999,
    images: [
      IMAGES.kurtis,
      IMAGES.hero,
      IMAGES.anarkali
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Imperial Emerald', value: '#0F52BA' },
      { name: 'Royal Gold', value: '#D4AF37' }
    ],
    fabric: '100% Premium Pure Raw Silk with fine cotton-malmal inner lining for sweat-free breathing comfort.',
    washCare: 'Dry Clean Only. Steam iron gently inside out. Store in muslin bags to protect natural slub fibers.',
    stock: 12,
    description: 'Bask in premium luxury with our signature Emerald Raw Silk Kurti. Adorned with delicate, hand-guided gold Zardosi embroidery around the split neckline and cuffs. Features a highly refined straight-cut profile that complements all body frames with absolute poise.',
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviews: [
      {
        id: 'rev-1',
        author: 'Priyah R. Iyer',
        rating: 5,
        date: '2026-07-01',
        comment: 'The slub raw silk texture is incredibly rich and premium. Drapes with a heavy weight that looks very regal!'
      },
      {
        id: 'rev-2',
        author: 'Meera Shah',
        rating: 5,
        date: '2026-07-05',
        comment: 'I requested a minor size modification over WhatsApp and the concierge team was super accommodating. Best luxury service in India.'
      }
    ]
  },
  {
    id: 'KEE-RS02',
    name: 'Gilded Amber Ivory Raw Silk Kurti',
    tagline: 'Timeless handloom heritage in pristine ivory',
    collection: 'Kurtis',
    price: 4599,
    images: [
      IMAGES.kurtis,
      IMAGES.hero
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Ivory Gold', value: '#F9F6EE' },
      { name: 'Sand Beige', value: '#E5D3B3' }
    ],
    fabric: 'Fine slub Chanderi Raw Silk blend with premium gold-weave borders.',
    washCare: 'Dry Clean Only. Hand press under damp cloth on low heat.',
    stock: 8,
    description: 'A magnificent blend of ivory raw silk slub texture and heritage Indian detailing. Detailed with subtle golden vertical pintucks and heavy silk borders, giving you a slender, dignified, and incredibly elegant presence.',
    isNew: false,
    isBestSeller: true,
    rating: 4.8,
    reviews: [
      {
        id: 'rev-3',
        author: 'Anjali Deshmukh',
        rating: 5,
        date: '2026-06-15',
        comment: 'Beautiful ivory shade, matches perfectly with gold jewelry. Fabric feels extremely high-end!'
      }
    ]
  },
  {
    id: 'KEE-RS03',
    name: 'Maharani Gold Zari Raw Silk Maxi',
    tagline: 'A breathtaking floor-sweeping modern masterpiece',
    collection: 'Maxi Dresses',
    price: 7299,
    originalPrice: 8499,
    images: [
      IMAGES.maxis,
      IMAGES.hero,
      IMAGES.anarkali
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Champagne Ivory', value: '#F4EAE1' },
      { name: 'Antique Gold', value: '#C5A059' }
    ],
    fabric: 'Heavyweight handloom mulberry raw silk with pure zari woven borders.',
    washCare: 'Dry Clean Only. Professional steam finish recommended.',
    stock: 5,
    description: 'Command immediate attention in our Maharani Maxi Dress. Crafted from heavy-gauge luxury raw silk, this dress exhibits an elegant, fluid flare that catches the light beautifully with your gait. Adorned with delicate gold zari embroidery on the waist and shoulder drapes.',
    isNew: true,
    isBestSeller: true,
    rating: 5.0,
    reviews: [
      {
        id: 'rev-4',
        author: 'Dr. Shalini Mehta',
        rating: 5,
        date: '2026-07-08',
        comment: 'This is high fashion at its peak. The drape behavior is pure luxury. Perfect for a grand reception!'
      }
    ]
  },
  {
    id: 'KEE-RS04',
    name: 'Deep Crimson Royal Raw Silk Maxi',
    tagline: 'Vibrant majesty in classic Indian hues',
    collection: 'Maxi Dresses',
    price: 6899,
    images: [
      IMAGES.anarkali,
      IMAGES.maxis
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Crimson Pink', value: '#990F02' },
      { name: 'Vermilion Red', value: '#E34234' }
    ],
    fabric: 'Premium Bhagalpuri Raw Silk slub with fine cotton lining.',
    washCare: 'Dry Clean Only. Keep away from direct perfumes.',
    stock: 0, // SOLD OUT BADGE TEST
    description: 'Inspired by royal heritage courtyards, this crimson maxi dress features a modern, structured high collar, elegant front button detailing with handcrafted potli buttons, and a tiered flared skirt.',
    isNew: false,
    isBestSeller: false,
    rating: 4.7,
    reviews: [
      {
        id: 'rev-5',
        author: 'Devika S.',
        rating: 4,
        date: '2026-06-20',
        comment: 'Stunning but sold out before I could get a second size for my cousin! Please bring back stock quickly.'
      }
    ]
  },
  {
    id: 'KEE-RS05',
    name: 'Avant-Garde Emerald Tailored Co-ord Set',
    tagline: 'Modern architectural silhouettes in raw silk',
    collection: 'Co-ord Sets',
    price: 6499,
    originalPrice: 7299,
    images: [
      IMAGES.coords,
      IMAGES.hero,
      IMAGES.anarkali
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Emerald Forest', value: '#0A5C36' },
      { name: 'Rich Charcoal', value: '#1E1E1E' }
    ],
    fabric: 'Supreme Royal Gaji Raw Silk with premium brass-coated metal buttons.',
    washCare: 'Dry Clean Only. Hand-iron on medium setting inside out.',
    stock: 7,
    description: 'An immaculate pairing of contemporary fashion and heritage raw silk. This high-end co-ord set features an asymmetrical overlapping tunic top with structured shoulders and sleek, wide-legged tailored trousers.',
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviews: [
      {
        id: 'rev-6',
        author: 'Gayatri Sen',
        rating: 5,
        date: '2026-07-09',
        comment: 'Absolutely immaculate fit. The trousers have pockets too! It has a gorgeous understated golden sheen.'
      }
    ]
  },
  {
    id: 'KEE-RS06',
    name: 'Atelier Royal Amethyst Co-ord Set',
    tagline: 'Crisp slub raw silk for effortless elegance',
    collection: 'Co-ord Sets',
    price: 5999,
    images: [
      IMAGES.coords,
      IMAGES.anarkali
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Royal Amethyst', value: '#4B0082' },
      { name: 'Liquid Ochre', value: '#CC7722' }
    ],
    fabric: '100% Traditional Handloom Slub Raw Silk',
    washCare: 'Dry Clean Only. Flat dry in shade.',
    stock: 3,
    description: 'Exude effortless prestige in our Atelier Amethyst Lounge Set. Features a crisp, high-standing collar, tailored sleeve cuffs with custom gold piping, and wide-leg trousers. Designed to keep its majestic, structured silhouette throughout the day.',
    isNew: false,
    isBestSeller: false,
    rating: 4.6,
    reviews: []
  },
  {
    id: 'KEE-PW01',
    name: 'Regal Midnight Sequin Party Wear Set',
    tagline: 'Gilded embroidery for celebratory soirées',
    collection: 'Party Wear',
    price: 8999,
    originalPrice: 10499,
    images: [
      IMAGES.partywear,
      IMAGES.anarkali,
      IMAGES.hero
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Midnight Navy', value: '#0B192C' },
      { name: 'Royal Gold', value: '#D4AF37' }
    ],
    fabric: 'Midnight blue raw silk with gold sequin and hand-guided Zardosi threadwork.',
    washCare: 'Dry Clean Only. Professional steam finish recommended.',
    stock: 6,
    description: 'Steal the spotlight in our Midnight Sequin Party Wear set. Featuring a structured jacket tunic with intricate gold sequin embellishments and fluid wide-leg trousers.',
    isNew: true,
    isBestSeller: true,
    rating: 5.0,
    reviews: [
      {
        id: 'rev-pw1',
        author: 'Kavitha Swaminathan',
        rating: 5,
        date: '2026-07-18',
        comment: 'Wore this to a festive reception in Chennai and received countless compliments! Super luxury texture.'
      }
    ]
  },
  {
    id: 'KEE-AN01',
    name: 'Imperial Crimson Zari Flared Anarkali',
    tagline: 'Royal flared silhouette with rich gold borders',
    collection: 'Anarkali',
    price: 9499,
    originalPrice: 10999,
    images: [
      IMAGES.anarkali,
      IMAGES.maxis,
      IMAGES.hero
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Royal Crimson', value: '#990F02' },
      { name: 'Antique Gold', value: '#C5A059' }
    ],
    fabric: 'Pure Mulberry Raw Silk with heavy zari brocade dupatta and cotton inner lining.',
    washCare: 'Dry Clean Only. Professional steam press.',
    stock: 5,
    description: 'Embrace timeless royalty in our Imperial Crimson Anarkali. Crafted with multi-panel flare in raw silk and highlighted with hand-embroidered Zardosi bodice and gold zari drapes.',
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviews: []
  },
  {
    id: 'KEE-DR01',
    name: 'Champagne Silk Couture Floral Dress',
    tagline: 'Haute couture elegance in soft pastel tones',
    collection: 'Dresses',
    price: 7899,
    originalPrice: 8999,
    images: [
      IMAGES.dresses,
      IMAGES.maxis
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Peach Gold', value: '#FFE5B4' },
      { name: 'Ivory Cream', value: '#FFFDD0' }
    ],
    fabric: 'Luxury organza raw silk weave with soft cotton lining.',
    washCare: 'Dry Clean Only.',
    stock: 8,
    description: 'Graceful floral couture dress with subtle gold metallic threads and a fluid tiered hemline.',
    isNew: true,
    isBestSeller: false,
    rating: 4.8,
    reviews: []
  },
  {
    id: 'KEE-TP01',
    name: 'Atelier Zari Embroidered Raw Silk Top',
    tagline: 'Sophisticated blouse tunic for festive pairing',
    collection: 'Tops',
    price: 3999,
    originalPrice: 4599,
    images: [
      IMAGES.tops,
      IMAGES.coords
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Sand Gold', value: '#E5D3B3' },
      { name: 'Emerald', value: '#0A5C36' }
    ],
    fabric: '100% Raw Silk slub with fine zari sleeve accents.',
    washCare: 'Dry Clean Only.',
    stock: 10,
    description: 'Versatile luxury raw silk top featuring structured split neckline and delicate golden embroidery.',
    isNew: true,
    isBestSeller: true,
    rating: 4.9,
    reviews: []
  },
  {
    id: 'KEE-WW01',
    name: 'Atelier Modern Raw Silk Trench Dress',
    tagline: 'Contemporary Indo-Western sartorial chic',
    collection: 'Western Wear',
    price: 6999,
    originalPrice: 7999,
    images: [
      IMAGES.hero,
      IMAGES.coords
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Champagne Ivory', value: '#F4EAE1' }
    ],
    fabric: 'Structured Slub Raw Silk with custom metal hardware buttons.',
    washCare: 'Dry Clean Only.',
    stock: 7,
    description: 'Indo-Western fusion trench dress tailored with crisp lapels, belted waist, and structured shoulders.',
    isNew: false,
    isBestSeller: false,
    rating: 4.7,
    reviews: []
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do I place an order with KEE!?',
    answer: 'Browse our luxurious raw silk collections, select your desired color and size, and click on "Order on WhatsApp". This opens WhatsApp immediately with a pre-filled message outlining your selection. Our VIP concierge team will immediately guide you through sizing confirmation and secure dispatch.'
  },
  {
    question: 'What payment options do you support?',
    answer: 'To ensure maximum trust and bespoke security, we currently support direct UPI payments (GPay, PhonePe, Paytm), Net Banking, and Bank Transfers. Simply share your confirmation on WhatsApp, and our team will guide you. We are fully prepared for card-based online payment gateways (including Razorpay) and Cash on Delivery (COD) which will be activated in our next release.'
  },
  {
    question: 'How do I determine my correct raw silk size?',
    answer: 'Raw silk has a beautiful, rich body but does not stretch. We provide an exact premium size guide from XS to XXL. If you are between sizes, we recommend sizing up, or asking our WhatsApp concierge for a custom tailored fit at no extra charge.'
  },
  {
    question: 'Do you offer custom tailoring / bespoke adjustments?',
    answer: 'Yes, absolutely. Since we are a high-fashion atelier, our design concierge can make custom modifications (e.g. kurti length, sleeve variations, waist cinch adjustments) specifically for your order. Simply initiate your order via WhatsApp.'
  },
  {
    question: 'Can I connect a custom domain like keeofficial.in?',
    answer: 'Yes! KEE! has been built with an adaptable relative-path architecture. Pointing your domain keeofficial.in to our Cloud Run container via your domain provider DNS settings will connect it immediately without requiring you to compile or rebuild any files.'
  }
];

export const INSTAGRAM_POSTS = [
  { id: 'insta-1', image: IMAGES.hero, likes: '3.4k' },
  { id: 'insta-2', image: IMAGES.kurtis, likes: '2.8k' },
  { id: 'insta-3', image: IMAGES.maxis, likes: '4.1k' },
  { id: 'insta-4', image: IMAGES.coords, likes: '3.9k' },
  { id: 'insta-5', image: IMAGES.anarkali, likes: '5.2k' },
  { id: 'insta-6', image: IMAGES.kurtis, likes: '3.7k' }
];

export const REVIEWS = [
  {
    id: 'r-1',
    name: 'Gayatri Sen',
    location: 'Mumbai, MH',
    rating: 5,
    text: 'KEE! has redefined raw silk luxury. The Emerald Kurti drapes with a heavy weight and gold zari detail that looks incredibly grand. Beautiful craftsmanship.',
    avatar: IMAGES.avatar
  },
  {
    id: 'r-2',
    name: 'Dr. Shalini Mehta',
    location: 'New Delhi, DL',
    rating: 5,
    text: 'The co-ord sets fit like a glove! Their natural raw silk is pure indulgence. True to their slogan, "Elegance in every thread" indeed.',
    avatar: IMAGES.avatar
  },
  {
    id: 'r-3',
    name: 'Anjali Deshmukh',
    location: 'Bangalore, KA',
    rating: 5,
    text: 'Stunning champagne maxi dress. Ordered on WhatsApp and they verified my measurements first. Impeccable designer hospitality!',
    avatar: IMAGES.avatar
  }
];

export const INITIAL_COUPONS = [
  {
    id: 'coup-1',
    code: 'KEE10',
    discountType: 'percentage' as const,
    discountValue: 10,
    minOrderValue: 2000,
    expiryDate: '2026-12-31',
    usageLimit: 500,
    usedCount: 42,
    isActive: true
  },
  {
    id: 'coup-2',
    code: 'LUXURY500',
    discountType: 'flat' as const,
    discountValue: 500,
    minOrderValue: 4999,
    expiryDate: '2026-12-31',
    usageLimit: 200,
    usedCount: 18,
    isActive: true
  },
  {
    id: 'coup-3',
    code: 'WELCOMEKEE',
    discountType: 'percentage' as const,
    discountValue: 15,
    minOrderValue: 3000,
    expiryDate: '2026-12-31',
    usageLimit: 1000,
    usedCount: 125,
    isActive: true
  }
];

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-1',
    name: 'Kurtis',
    slug: 'kurtis',
    image: IMAGES.kurtis,
    description: 'Bespoke handloom raw silk kurtis with zari detailing.'
  },
  {
    id: 'cat-2',
    name: 'Party Wear',
    slug: 'party-wear',
    image: IMAGES.partywear,
    description: 'Opulent celebratory gowns and embroidered Indo-Western ensembles.'
  },
  {
    id: 'cat-3',
    name: 'Western Wear',
    slug: 'western-wear',
    image: IMAGES.hero,
    description: 'Contemporary western luxury silhouettes with heritage textiles.'
  },
  {
    id: 'cat-4',
    name: 'Maxi Dresses',
    slug: 'maxi-dresses',
    image: IMAGES.maxis,
    description: 'Floor-sweeping royal raw silk floor length gowns.'
  },
  {
    id: 'cat-5',
    name: 'Co-ord Sets',
    slug: 'co-ord-sets',
    image: IMAGES.coords,
    description: 'Modern atelier tunic and trousers ensembles.'
  },
  {
    id: 'cat-6',
    name: 'Anarkali',
    slug: 'anarkali',
    image: IMAGES.anarkali,
    description: 'Royal crimson and gold flared Anarkali suits.'
  },
  {
    id: 'cat-7',
    name: 'Dresses',
    slug: 'dresses',
    image: IMAGES.dresses,
    description: 'Elegant haute couture floral and silk modern dresses.'
  },
  {
    id: 'cat-8',
    name: 'Tops',
    slug: 'tops',
    image: IMAGES.tops,
    description: 'Designer raw silk tops and embroidered blouses.'
  }
];

export const INITIAL_SETTINGS = {
  storeName: 'KEE! Atelier',
  logoUrl: '/assets/logo.jpeg',
  faviconUrl: '/assets/logo.jpeg',
  whatsappNumber: '919999999999',
  instagramLink: 'https://instagram.com/keeofficial',
  facebookLink: 'https://facebook.com/keeofficial',
  contactEmail: 'concierge@keeofficial.in',
  address: 'KEE! Fashion Atelier, 42 Heritage Promenade, South Extension II, New Delhi - 110049',
  shippingCharges: 150,
  freeShippingLimit: 2999,
  returnPolicy: 'We offer hassle-free 7-day returns for unworn, unwashed luxury garments with original tags intact.',
  privacyPolicy: 'At KEE!, we respect your privacy. All customer data and transaction history are kept strictly confidential.',
  termsConditions: 'By placing an order with KEE!, you agree to our handcrafted production, sizing confirmation, and dispatch timelines.',
  codEnabled: true,
  razorpayEnabled: true,
  razorpayKeyId: 'rzp_live_KeeAtelier2026',
  razorpayKeySecret: 'kee_secret_2026_xyz',
  phonePeEnabled: true,
  phonePeMerchantId: 'MERCHANT_KEE_2026',
  upiEnabled: true,
  upiId: 'kee.atelier@upi',
  shippingByState: [
    { state: 'Delhi NCR', charge: 0 },
    { state: 'Maharashtra', charge: 99 },
    { state: 'Karnataka', charge: 99 },
    { state: 'Tamil Nadu', charge: 120 },
    { state: 'West Bengal', charge: 120 },
    { state: 'Gujarat', charge: 99 },
    { state: 'Rest of India', charge: 150 }
  ]
};

export const INITIAL_CUSTOMERS = [
  {
    id: 'cust-1',
    fullName: 'Priyah R. Iyer',
    email: 'priyah.iyer@example.com',
    phone: '+91 98765 43210',
    address: 'Flat 402, Sea Crest Apartments, Worli',
    city: 'Mumbai',
    state: 'Maharashtra',
    zipCode: '400018',
    totalSpent: 18500,
    ordersCount: 3
  },
  {
    id: 'cust-2',
    fullName: 'Meera Shah',
    email: 'meera.shah@example.com',
    phone: '+91 98112 33445',
    address: 'B-14, Vasant Vihar',
    city: 'New Delhi',
    state: 'Delhi',
    zipCode: '110057',
    totalSpent: 12400,
    ordersCount: 2
  },
  {
    id: 'cust-3',
    fullName: 'Anjali Deshmukh',
    email: 'anjali.d@example.com',
    phone: '+91 99001 12233',
    address: '78 Indiranagar 100ft Road',
    city: 'Bangalore',
    state: 'Karnataka',
    zipCode: '560038',
    totalSpent: 8900,
    ordersCount: 1
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'New VIP Order Received',
    message: 'Order #KEE-9842 placed by Priyah R. Iyer for ₹8,898',
    type: 'order' as const,
    read: false,
    createdAt: '10 mins ago',
    link: 'orders'
  },
  {
    id: 'notif-2',
    title: 'Low Stock Alert',
    message: 'Royal Amethyst Lounge Set is running low (3 items remaining)',
    type: 'stock' as const,
    read: false,
    createdAt: '1 hour ago',
    link: 'inventory'
  },
  {
    id: 'notif-3',
    title: 'New Customer Review',
    message: 'Gayatri Sen submitted a 5-star review for Emerald Silk Kurti',
    type: 'review' as const,
    read: true,
    createdAt: '3 hours ago',
    link: 'reviews'
  }
];

