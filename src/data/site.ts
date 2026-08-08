export type Project = {
  id: string
  slug: string
  niche: string
  title: string
  client: string
  tagline: string
  description: string
  image: string
  tags: string[]
  result: string
  accent: string
}

export const PROJECTS: Project[] = [
  {
    id: 'ecommerce',
    slug: 'ecommerce',
    niche: 'E-Commerce',
    title: 'Thread & Co. Clothing Store',
    client: 'Thread & Co.',
    tagline: 'A full online fashion store',
    description:
      'Product listing with filters, product detail pages, a working cart, and a checkout flow — built to convert browsers into buyers.',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80&auto=format&fit=crop',
    tags: ['React', 'Cart', 'Checkout', 'Responsive'],
    result: 'Designed to lift conversions',
    accent: 'border-neon',
  },
  {
    id: 'billing',
    slug: 'billing',
    niche: 'Billing & Invoicing',
    title: 'Ledgerly Billing Dashboard',
    client: 'Ledgerly',
    tagline: 'Invoicing for small businesses',
    description:
      'A dashboard with revenue summary, client directory, invoice list, and an invoice creation flow — paperless billing made simple.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=80&auto=format&fit=crop',
    tags: ['Dashboard', 'Invoices', 'Charts', 'Admin'],
    result: 'Automates monthly billing',
    accent: 'border-neon',
  },
  {
    id: 'restaurant',
    slug: 'restaurant',
    niche: 'Restaurant & Cafe',
    title: 'Spice Junction Restaurant',
    client: 'Spice Junction',
    tagline: 'Menu, gallery & location',
    description:
      'A mouth-watering website with a categorized menu, photo gallery, and location/contact pages — built to fill tables.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80&auto=format&fit=crop',
    tags: ['Menu', 'Gallery', 'Google Maps', 'Responsive'],
    result: 'Brings customers through the door',
    accent: 'border-neon',
  },
  {
    id: 'salon',
    slug: 'salon',
    niche: 'Salon & Bridal',
    title: 'Glow & Vows Bridal Studio',
    client: 'Glow & Vows',
    tagline: 'Salon services & appointment booking',
    description:
      'A services page, bridal portfolio gallery, and an appointment booking form — polished for a premium salon brand.',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=80&auto=format&fit=crop',
    tags: ['Booking', 'Gallery', 'Services', 'Responsive'],
    result: 'Online bookings 24/7',
    accent: 'border-neon',
  },
]

export const SERVICES = [
  {
    title: 'Website Design & Development',
    desc: 'Custom websites designed and coded from scratch — fast, responsive, and tailored to your business.',
    icon: '< >',
  },
  {
    title: 'Landing Pages for Ads',
    desc: 'High-converting single-page sites for your ad campaigns, built around one clear call-to-action.',
    icon: '~_~',
  },
  {
    title: 'E-Commerce Setup',
    desc: 'Online stores with product listings, cart, checkout, and payment integration ready to sell.',
    icon: '$_$',
  },
  {
    title: 'Google Business Profile Setup',
    desc: 'Get found on Google Maps and Search with a fully optimized business profile.',
    icon: 'G+',
  },
  {
    title: 'Basic Branding',
    desc: 'Logo concepts, color palettes, and fonts that make your business look professional.',
    icon: '©',
  },
  {
    title: 'Booking Integration',
    desc: 'Appointment and booking systems so clients can reserve your services anytime.',
    icon: '●▷',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Riya Sharma',
    role: 'Owner, Thread & Co.',
    quote:
      'The Pixel Corner built our entire online store from scratch. The design is clean, loads fast, and customers love it. Highly recommended.',
    initials: 'RS',
  },
  {
    name: 'Arjun Mehta',
    role: 'Founder, Ledgerly',
    quote:
      'Professional, quick, and detail-obsessed. Our billing dashboard looks like it came from a big agency at a fraction of the cost.',
    initials: 'AM',
  },
  {
    name: 'Fatima Khan',
    role: 'Director, Glow & Vows',
    quote:
      'My bridal studio finally has a website as beautiful as our work. The booking form brings in clients every single day.',
    initials: 'FK',
  },
]

export const STATS = [
  { value: '10+', label: 'Projects Delivered' },
  { value: '10+', label: 'Happy Clients' },
  { value: '6', label: 'Niches Covered' },
  { value: '100%', label: 'Client Satisfaction' },
]

export const TECH_STACK = [
  'React',
  'TypeScript',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'MySQL',
  'MongoDB',
  'Vite',
  'Git',
]

export const CONTACT = {
  email: 'svigneshvicky229@gmail.com',
  whatsapp: '+91 82485 56097',
  whatsappLink:
    'https://wa.me/918248556097?text=Hi%20The%20Pixel%20Corner!%20I%20want%20to%20discuss%20a%20website%20project.',
  formspreeEndpoint: 'https://formspree.io/f/mvkpzayo',
}
