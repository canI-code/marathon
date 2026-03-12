// ─────────────────────────────────────────────────────────────────────────────
//  ATAL RUN — Central Content Data (v2)
// ─────────────────────────────────────────────────────────────────────────────

export const siteConfig = {
  name:        'ATAL RUN',
  fullName:    'ATAL MARATHON',
  tagline:     'Run for Pride. Run for Community.',
  description: 'Join the Atal Marathon — 10 KM & 5 KM races through the heart of Srivijayapuram. Chip timing, medals, full hydration, and pure community spirit.',
  location:    'Srivijayapuram, Tamil Nadu, India',
  email:       'atalrun@gmail.com',
  phone:       '+91 00000 00000',
  whatsapp:    '910000000000',
  instagram:   'https://instagram.com/atalrun',
  facebook:    'https://facebook.com/atalrun',
  mapboxToken: import.meta.env.VITE_MAPBOX_TOKEN ?? '',
  coordinates: { lat: 10.7732, lng: 79.8424 },
  // ← SET this to your actual event date (ISO 8601)
  eventDate:   '2026-08-15T06:00:00+05:30',
};

export const navLinks = [
  { label: 'Home',     href: '#hero'      },
  { label: 'About',    href: '#about'     },
  { label: 'Races',    href: '#races'     },
  { label: 'Gallery',  href: '#gallery'   },
  { label: 'Register', href: '#register'  },
  { label: 'Contact',  href: '#contact'   },
];

export const heroContent = {
  eyebrow:     'Annual Marathon · Srivijayapuram',
  heading:     'ATAL RUN',
  year:        '2026',
  tagline:     'Push your limits. Unite your community.',
  description: 'An annual celebration of grit and community. Two distances. One purpose. Everyone belongs at the start line.',
  cta:         { label: 'Register Now',  href: '#register' },
  ctaAlt:      { label: 'Explore Races', href: '#races'    },
  stats: [
    { value: 500,  suffix: '+', label: 'Runners',         icon: '🏃' },
    { value: 2,    suffix: '',  label: 'Race Categories',  icon: '🏁' },
    { value: 10,   suffix: 'K', label: 'Max Distance',     icon: '📍' },
    { value: 100,  suffix: '%', label: 'Community Spirit', icon: '🤝' },
  ],
};

export const aboutContent = {
  eyebrow:    'Our Story',
  heading:    'More Than a Race.',
  subheading: 'A Movement.',
  body: [
    'ATAL RUN began as a simple dream — to gather our community on the streets of Srivijayapuram for one shared purpose: to run, connect, and celebrate health.',
    'Named in honour of Shri Atal Bihari Vajpayee, every edition embodies perseverance, unity, and public service. Whether you are a first-timer or a seasoned athlete, your finish line moment belongs to you.',
  ],
  highlights: [
    { icon: '🏃', title: 'All Levels Welcome',  desc: 'Beginners to veterans, everyone starts together.' },
    { icon: '💧', title: 'Full Support',          desc: 'Hydration stations every 1 KM. Medical crew on standby.' },
    { icon: '🏅', title: 'Medals & Prizes',      desc: 'Finisher medals for all. Category prizes for top runners.' },
    { icon: '❤️', title: 'Community Impact',     desc: 'Proceeds support local schools and health initiatives.' },
  ],
};

export const races = [
  {
    id:          '10k',
    distance:    '10',
    unit:        'KM',
    title:       'Full Challenge',
    category:    'Competitive',
    emoji:       '🏆',
    description: 'The flagship race for serious runners. A measured 10 KM route through Srivijayapuram with chip timing, age-group prizes, and a full finisher medal.',
    features:    ['Chip Timing', 'Category Prizes', 'Finisher Medal', 'Hydration Every 1 KM', 'First Aid on Route', 'Race Bib'],
    price:        350,
    priceLabel:  '₹ 350',
    badge:       'Most Popular',
    color:       '#1B4965',
  },
  {
    id:          '5k',
    distance:    '5',
    unit:        'KM',
    title:       'Fun Run',
    category:    'Open to All',
    emoji:       '🌟',
    description: 'Perfect for families, first-timers, and casual runners. A scenic 5 KM loop — no pressure, just great vibes and community energy.',
    features:    ['Finisher Certificate', 'Hydration Points', 'Family-Friendly', 'Safe Marshalled Route', 'Race Bib', 'Goodies Bag'],
    price:        150,
    priceLabel:  '₹ 150',
    badge:       'Great for Families',
    color:       '#CAA968',
  },
];

export const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=900&q=85', alt: 'Start line',         caption: 'The Starting Charge' },
  { id: 2, src: 'https://images.unsplash.com/photo-1538565756-7ff699dc0e3b?w=600&q=85',   alt: 'Marathon crowd',    caption: 'Community in Motion' },
  { id: 3, src: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=600&q=85', alt: 'Finish line',       caption: 'Glory at the Finish' },
  { id: 4, src: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=85', alt: 'Medal ceremony',   caption: 'Medals & Memories'   },
  { id: 5, src: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=85', alt: 'Runners on route', caption: 'Miles of Smiles'      },
  { id: 6, src: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=900&q=85', alt: 'Hydration station', caption: 'Fueling the Journey' },
];

export const testimonials = [
  {
    id:     1,
    name:   'Arun Karthik',
    role:   '10 KM Finisher',
    avatar: 'AK',
    quote:  'The energy at ATAL RUN is unlike anything I have experienced. The route was well-organised and crossing that finish line was a moment I will never forget.',
    rating: 5,
  },
  {
    id:     2,
    name:   'Priya Lakshmi',
    role:   '5 KM Fun Runner',
    avatar: 'PL',
    quote:  'I ran with my daughter for the first time ever. The organisers made it so welcoming. We are already signed up for next year!',
    rating: 5,
  },
  {
    id:     3,
    name:   'Vijayaraj M.',
    role:   'Age-Group Winner',
    avatar: 'VM',
    quote:  'A professionally organised event with a beautiful cause behind it. Chip timing, medical support, great crowd — ATAL RUN has everything a serious runner needs.',
    rating: 5,
  },
  {
    id:     4,
    name:   'Saranya Devi',
    role:   'First-Time Runner',
    avatar: 'SD',
    quote:  'I had never run more than 2 km in my life. ATAL RUN gave me the confidence to finish 5 km. The support from volunteers was extraordinary.',
    rating: 5,
  },
];

export const faqItems = [
  {
    q: 'When and where is ATAL RUN 2026?',
    a: 'ATAL RUN 2026 takes place on 15 August 2026 at 6:00 AM, starting from Srivijayapuram Central Ground, Tamil Nadu.',
  },
  {
    q: 'What is included in my registration fee?',
    a: 'Your registration includes a race bib, chip timing (10 KM), finisher medal or certificate, t-shirt, hydration at all points, and post-run celebration access.',
  },
  {
    q: 'What is the cut-off time for the 10 KM?',
    a: 'The cut-off is 90 minutes from gun start. The 5 KM Fun Run has no cut-off — finish at your own pace!',
  },
  {
    q: 'Can I run with my family / bring children?',
    a: 'Absolutely! The 5 KM Fun Run is open to all ages. Children under 12 must be accompanied by a registered adult.',
  },
  {
    q: 'Is there a baggage drop?',
    a: 'Yes. A secure baggage drop is available at the start/finish area from 5:00 AM. Changing rooms and restrooms are also available.',
  },
  {
    q: 'How do I complete payment?',
    a: 'After submitting your registration form, you will receive our UPI ID. Send the payment and share the screenshot via WhatsApp to confirm your spot.',
  },
  {
    q: 'Can I get a refund if I cannot attend?',
    a: 'Registrations are non-refundable but transferable. Email us at least 7 days before the event to transfer your bib to another participant.',
  },
];

export const sponsors = [
  { name: 'Tamil Nadu Sports Dev.',      tier: 'gold'   },
  { name: 'Srivijayapuram Municipality', tier: 'gold'   },
  { name: 'Health First Clinic',         tier: 'silver' },
  { name: 'RunFit Stores',               tier: 'silver' },
  { name: 'Sri Murugan Bakery',          tier: 'bronze' },
  { name: 'City Radio 98.3',             tier: 'bronze' },
];



