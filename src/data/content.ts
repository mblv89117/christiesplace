import { site } from '../config/site';

export const faqItems = [
  {
    question: "Is Christie's Place an assisted living facility?",
    answer:
      "No. Christie's Place is a non-medical senior supportive living home. We provide meals, housekeeping, transportation, activities, and companionship — but we do not provide hands-on personal care, medication administration, or nursing services. Residents must be independent with daily activities and able to manage their own medications.",
  },
  {
    question: 'How many residents live at Christie\'s Place?',
    answer:
      'We intentionally keep our home small — a maximum of 6 residents. This ensures personalized attention and a true family atmosphere.',
  },
  {
    question: "What's included in the $2,500/month?",
    answer:
      'Your furnished private room, three home-cooked meals daily, housekeeping, laundry, transportation to appointments, daily activities, and 24/7 caregiver presence. It\'s all-inclusive supportive living.',
  },
  {
    question: 'Can I schedule a tour?',
    answer: `Absolutely. We welcome families and seniors to visit Christie's Place and see the home for themselves. Schedule a tour online or call ${site.phoneDisplay}.`,
  },
  {
    question: "Where is Christie's Place located?",
    answer: `We're at ${site.address.full} — conveniently located near Summerlin and west Las Vegas.`,
  },
  {
    question: "What is Christie's Place?",
    answer:
      "Christie's Place is a non-medical senior supportive living home in Las Vegas for up to 6 independent seniors. We provide home-cooked meals, housekeeping, transportation, activities, and companionship in a real home environment.",
  },
  {
    question: 'Who is a good fit for Christie\'s Place?',
    answer:
      'Independent seniors aged 55+ who can manage their own personal care, self-administer medications, and want community, meals, and support in a home-like setting.',
  },
  {
    question: 'Can residents have visitors?',
    answer:
      'Yes. Family and friends are welcome to visit. Please contact us for current visiting guidelines.',
  },
  {
    question: "What if my parent's needs change?",
    answer:
      "Christie's Place is designed for independent seniors. If a resident's care needs increase beyond what we can support, we will work with the family to explore appropriate next steps. We do not provide escalating medical care.",
  },
  {
    question: 'Do you accept Medicaid or long-term care insurance?',
    answer:
      'Please contact us directly to discuss payment options and availability.',
  },
];

export const services = [
  {
    title: 'Senior Living Home',
    description: 'A furnished private room in a real home for just 6 residents — not a facility.',
    href: '/services/senior-living-home',
    icon: '🏠',
  },
  {
    title: 'Meals & Daily Support',
    description: 'Three home-cooked meals daily, plus housekeeping and laundry.',
    href: '/services/meals-daily-support',
    icon: '🍽️',
  },
  {
    title: 'Transportation & Companionship',
    description: 'Rides to appointments, daily activities, and 24/7 caregiver presence.',
    href: '/services/transportation-companionship',
    icon: '🚗',
  },
];

export const includedServices = [
  { title: 'Furnished Private Room', description: 'Move in with just your personal belongings' },
  { title: 'Three Home-Cooked Meals Daily', description: 'Plus snacks, prepared fresh in our kitchen' },
  { title: 'Housekeeping', description: 'Regular cleaning so you can enjoy your time' },
  { title: 'Laundry Service', description: 'Linens and towels washed for you' },
  { title: 'Transportation', description: 'Rides to medical appointments and essential errands' },
  { title: 'Daily Activities', description: 'Games, conversation, and community events' },
  { title: 'Companionship', description: 'Friendly caregivers and neighbors who care' },
  { title: 'Medication Reminders', description: 'We remind you; you self-administer' },
  { title: '24/7 Caregiver Presence', description: 'Someone is always here for peace of mind' },
];

export const reviews = [
  {
    quote: '[Testimonial placeholder — add a real review from a family member with permission]',
    author: 'Family Member',
    relation: 'Adult Child',
  },
  {
    quote: '[Testimonial placeholder — add a real review from a family member with permission]',
    author: 'Family Member',
    relation: 'Adult Child',
  },
  {
    quote: '[Testimonial placeholder — add a real review from a family member with permission]',
    author: 'Family Member',
    relation: 'Adult Child',
  },
];
