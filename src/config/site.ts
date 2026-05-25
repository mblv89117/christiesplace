export const site = {
  name: "Christie's Place",
  tagline: '55+ Non-Medical Senior Supportive Living Home',
  logo: '/images/logo.png',
  logoAlt: "Christie's Place — 55+ Non-Medical Senior Supportive Living Home",
  url: import.meta.env.SITE_URL || 'https://christiesplacevegas.com',
  phone: '7255776511',
  phoneDisplay: '(725) 577-6511',
  email: 'manny.barela2026@gmail.com',
  address: {
    street: '105 S Cimarron Rd',
    city: 'Las Vegas',
    state: 'NV',
    zip: '89145',
    full: '105 S Cimarron Rd, Las Vegas, NV 89145',
  },
  hours: 'Monday–Saturday, 9 AM – 5 PM',
  owner: {
    name: 'Christie Falk',
    title: 'Owner, Christie\'s Place LLC',
    bio: `Christie Falk is the proud owner of Christie's Place LLC, a business built on care, trust, and a commitment to serving others with excellence. With a heart for people and a strong entrepreneurial spirit, Christie created Christie's Place LLC as a place where quality service, personal attention, and genuine hospitality come first.

Known for being dependable, detail-oriented, and passionate about helping others, Christie takes pride in creating a positive experience for every client and guest. Her leadership is rooted in integrity, hard work, and the belief that every interaction should leave people feeling respected, welcomed, and valued.

At Christie's Place LLC, Christie remains focused on building a business that reflects professionalism, compassion, and a strong connection to the community.`,
  },
  pricing: {
    monthlyRate: 2500,
    maxResidents: 6,
    currentAvailability: Number(import.meta.env.CURRENT_AVAILABILITY) || 2,
  },
  geo: {
    lat: 36.0395,
    lng: -115.2247,
  },
  disclaimer:
    "Christie's Place is a non-medical senior supportive living home. We do not provide hands-on personal care, medication administration, or nursing services. Residents must be independent with daily activities and able to self-administer medications.",
  analytics: {
    ga4: import.meta.env.GA4_MEASUREMENT_ID || '',
    clarity: import.meta.env.CLARITY_PROJECT_ID || '',
  },
  formspreeId: import.meta.env.FORMSPREE_FORM_ID || '',
  gbpReviewUrl: import.meta.env.GBP_REVIEW_URL || '',
  images: {
    exterior: {
      src: '/images/exterior.png',
      alt: "Exterior of Christie's Place senior living home at 105 S Cimarron Rd, Las Vegas",
    },
    livingRoom: {
      src: '/images/living-room.png',
      alt: "Open living room and common area at Christie's Place in Las Vegas",
    },
    diningKitchen: {
      src: '/images/dining-kitchen.png',
      alt: "Dining room and kitchen at Christie's Place with table set for home-cooked meals",
    },
  },
  socialImage: '/images/exterior.png',
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Senior Living Home', href: '/services/senior-living-home' },
      { label: 'Meals & Daily Support', href: '/services/meals-daily-support' },
      { label: 'Transportation & Companionship', href: '/services/transportation-companionship' },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Location', href: '/location' },
  { label: 'Contact', href: '/contact' },
];

export const trustStrip = [
  'Only 6 Residents',
  'Home-Cooked Meals',
  '24/7 Caregiver Presence',
  '$2,500/mo',
];
