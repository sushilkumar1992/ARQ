/**
 * SITE CONTENT
 * ----------------------------------------------------------------------------
 * All copy, navigation, and structured content for ARQ. Centralized so the
 * voice stays consistent and content is editable without touching components.
 */
import images from './images.js'

export const brand = {
  name: 'ARQ',
  tagline: 'Architecting Extraordinary Living.',
  phone: '+971 4 000 0000',
  whatsapp: '+971500000000',
  email: 'invest@arq.ae',
  address: 'Marasi Drive, Business Bay, Dubai, U.A.E.',
}

export const nav = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Developments', href: '#developments' },
  { label: 'Communities', href: '#communities' },
  { label: 'Investment', href: '#investment' },
  { label: 'Lifestyle', href: '#lifestyle' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Luxury Developments · Dubai',
  headline: ['Crafting Landmarks.', 'Creating Legacies.'],
  subheadline:
    'Luxury residences and investment opportunities designed for modern living, long-term value, and architectural excellence.',
  ctaPrimary: { label: 'Explore Properties', href: '#developments' },
  ctaSecondary: { label: 'Book Consultation', href: '#contact' },
}

export const about = {
  eyebrow: 'The ARQ Vision',
  title: 'We do not build addresses.\nWe author landmarks.',
  lead: 'For more than two decades, ARQ has shaped Dubai’s skyline with developments that endure — where architectural ambition, enduring value, and a quiet sense of luxury meet.',
  body: [
    'Every ARQ residence begins with a conviction: that great architecture should elevate the way people live, and reward those who believe in it. We partner with world-class architects, master craftsmen, and visionary engineers to deliver homes of uncompromising quality.',
    'From waterfront sanctuaries to skyline-defining towers, our philosophy is consistent — design that feels inevitable, build quality that lasts generations, and locations chosen for life today and value tomorrow.',
  ],
  pillars: [
    { title: 'Visionary Design', text: 'Architecture that defines skylines and stands beyond trend.' },
    { title: 'Enduring Quality', text: 'Materials and craftsmanship engineered for generations.' },
    { title: 'Prime Locations', text: 'Addresses chosen for lifestyle today and value tomorrow.' },
  ],
  images: { primary: images.aboutPrimary, secondary: images.aboutSecondary },
}

export const metrics = [
  { value: 22, suffix: '+', label: 'Years of Experience' },
  { value: 48, suffix: '', label: 'Properties Delivered' },
  { value: 14000, suffix: '+', label: 'Happy Families' },
  { value: 9.6, prefix: 'AED ', suffix: 'B', label: 'Investment Value Created' },
]

export const developments = [
  {
    name: 'Aurora Bay Residences',
    location: 'Dubai Harbour',
    price: 'From AED 3.2M',
    type: 'Waterfront Apartments',
    status: 'Now Selling',
    image: images.dev1,
    highlights: ['Private beach access', 'Panoramic marina views', 'Sky wellness deck'],
  },
  {
    name: 'The Monarch Tower',
    location: 'Downtown Dubai',
    price: 'From AED 5.8M',
    type: 'Signature Sky Residences',
    status: 'Off-Plan',
    image: images.dev2,
    highlights: ['Burj Khalifa frontage', 'Private elevators', 'Five-star concierge'],
  },
  {
    name: 'Selene Villas',
    location: 'Palm Jebel Ali',
    price: 'From AED 12.5M',
    type: 'Beachfront Villas',
    status: 'Final Phase',
    image: images.dev3,
    highlights: ['Private infinity pools', 'Direct beach frontage', 'Smart-home automation'],
  },
  {
    name: 'Vertex Business Suites',
    location: 'Business Bay',
    price: 'From AED 1.9M',
    type: 'Commercial & Live-Work',
    status: 'Now Selling',
    image: images.dev4,
    highlights: ['Grade-A offices', 'Canal-front address', 'High rental yield'],
  },
]

export const communities = [
  { name: 'Waterfront Living', tag: 'Marina & Beach', image: images.commWaterfront, text: 'Sea-facing sanctuaries where every horizon is yours.' },
  { name: 'Downtown Residences', tag: 'Urban Icon', image: images.commDowntown, text: 'Live at the centre of it all, above the city’s pulse.' },
  { name: 'Golf Communities', tag: 'Greens & Fairways', image: images.commGolf, text: 'Championship views from your private terrace.' },
  { name: 'Urban Business Districts', tag: 'Work & Invest', image: images.commBusiness, text: 'Address-defining commercial landmarks built to perform.' },
  { name: 'Luxury Villas', tag: 'Private Estates', image: images.commVillas, text: 'Generous estates designed for legacy and privacy.' },
  { name: 'Smart Communities', tag: 'Connected Living', image: images.commSmart, text: 'Intelligent homes within fully integrated neighbourhoods.' },
]

export const investment = {
  eyebrow: 'Why Invest With ARQ',
  title: 'Returns engineered into every address.',
  lead: 'Dubai remains one of the world’s most compelling property markets — tax-free, transparent, and globally connected. ARQ developments are positioned to capture it.',
  stats: [
    { value: 8.4, suffix: '%', label: 'Average Net Rental Yield' },
    { value: 34, suffix: '%', label: 'Capital Appreciation (3 yr)', },
    { value: 100, suffix: '%', label: 'Freehold Ownership' },
    { value: 0, suffix: '%', label: 'Property & Income Tax' },
  ],
  reasons: [
    { title: 'Strong ROI', text: 'Rental yields that consistently outperform global gateway cities.' },
    { title: 'Prime Locations', text: 'Master-planned addresses in Dubai’s highest-demand districts.' },
    { title: 'Capital Appreciation', text: 'Limited-supply landmarks designed to grow in value.' },
    { title: 'Rental Yield', text: 'Turnkey, professionally managed homes ready to earn.' },
    { title: 'Architectural Excellence', text: 'Iconic design that commands premium resale and rent.' },
    { title: 'Trusted Development', text: 'Two decades of on-time, RERA-compliant delivery.' },
  ],
}

export const architecture = {
  eyebrow: 'Architectural Excellence',
  title: 'Form, function, and the future — in balance.',
  lead: 'Our design language is restrained yet expressive: honest materials, generous light, and a deep respect for how people actually live.',
  features: [
    { title: 'Design Philosophy', text: 'Timeless silhouettes over fleeting trends — architecture meant to age with grace.', image: images.arch1 },
    { title: 'Sustainability', text: 'LEED-aligned construction, passive cooling, and responsible materials by default.', image: images.arch2 },
    { title: 'Smart Living', text: 'Integrated automation, energy intelligence, and seamless connectivity.', image: images.arch3 },
  ],
}

export const lifestyle = {
  eyebrow: 'The Lifestyle',
  title: 'A life composed of\nextraordinary moments.',
  lead: 'Beyond walls and views, ARQ creates the rituals of a richer life — wellness, water, community, and calm.',
  scenes: [
    { title: 'Waterfront Experiences', text: 'Private marinas, infinity edges, and the sea at your doorstep.', image: images.lifestyle2 },
    { title: 'Wellness Amenities', text: 'Spas, sky gyms, and serenity built into every day.', image: images.lifestyle3 },
    { title: 'Community Spaces', text: 'Curated social spaces where neighbours become a circle.', image: images.lifestyle4 },
  ],
  hero: images.lifestyle1,
}

export const testimonials = [
  {
    quote: 'ARQ understood that we weren’t buying a property — we were investing in a future. Three years on, the returns and the lifestyle have exceeded everything we were promised.',
    name: 'Alexander Reed',
    role: 'International Investor · London',
    image: images.person1,
  },
  {
    quote: 'From the first viewing to handover, the experience felt genuinely bespoke. The build quality is the finest we’ve seen anywhere in the region.',
    name: 'Layla Haddad',
    role: 'Homeowner · Dubai Harbour',
    image: images.person2,
  },
  {
    quote: 'As a portfolio buyer, I value discipline and delivery. ARQ delivers on time, every time — and the assets appreciate. That is rare.',
    name: 'Marcus Whitfield',
    role: 'Private Wealth · Singapore',
    image: images.person3,
  },
  {
    quote: 'Our family home in Selene Villas is everything we dreamed of. The attention to detail and the sense of community are simply unmatched.',
    name: 'Noor Al-Farsi',
    role: 'Homeowner · Palm Jebel Ali',
    image: images.person4,
  },
]

export const partners = [
  'Foster + Partners',
  'Zaha Hadid Architects',
  'Emirates NBD',
  'HSBC',
  'Knight Frank',
  'Savills',
  'JLL',
  'Mashreq',
]

export const awards = [
  { title: 'Best Luxury Developer', org: 'Arabian Property Awards', year: '2025' },
  { title: 'Sustainable Design of the Year', org: 'MENA Real Estate Awards', year: '2024' },
  { title: 'Residential High-Rise — Gold', org: 'International Property Awards', year: '2024' },
  { title: 'Developer of the Year', org: 'Gulf Real Estate Forum', year: '2023' },
]

export const budgetOptions = [
  'AED 1M – 3M',
  'AED 3M – 6M',
  'AED 6M – 12M',
  'AED 12M+',
]

export const interestOptions = [
  'Waterfront Apartments',
  'Signature Sky Residences',
  'Beachfront Villas',
  'Commercial Investment',
  'Portfolio / Multiple Units',
]

export const footer = {
  about:
    'ARQ is a Dubai-based luxury real estate developer crafting landmark residences and investment-grade communities across the Emirates.',
  columns: [
    {
      title: 'Company',
      links: ['About ARQ', 'Our Vision', 'Leadership', 'Careers', 'Newsroom'],
    },
    {
      title: 'Developments',
      links: ['Aurora Bay', 'The Monarch Tower', 'Selene Villas', 'Vertex Suites', 'All Properties'],
    },
    {
      title: 'Communities',
      links: ['Waterfront Living', 'Downtown Residences', 'Golf Communities', 'Luxury Villas', 'Smart Communities'],
    },
    {
      title: 'Investors',
      links: ['Why Dubai', 'Investor Relations', 'Payment Plans', 'Rental Management', 'Brochures'],
    },
  ],
  socials: ['Instagram', 'LinkedIn', 'YouTube', 'X'],
  legal: ['Privacy Policy', 'Terms of Use', 'RERA Compliance', 'Sitemap'],
}
