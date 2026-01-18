
import { Service, PortfolioItem, Testimonial } from './types';

export const BRAND = {
  name: "Honeycomb Event Design",
  since: "2011",
  location: "R40, Adenta – Dodowa Road, Accra, Ghana",
  phone: "+233 242 442 064",
  secondaryPhone: "+44 7547 650211",
  instagram: "@honeycombeventdesign",
  facebook: "Honeycomb Event Design GH",
  email: "hello@honeycombevents.com",
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Luxury Weddings',
    category: 'Weddings',
    description: 'Breathtaking floral designs and sophisticated decor for your most special day.',
    image: 'https://picsum.photos/seed/wedding1/800/600',
  },
  {
    id: '2',
    title: 'Corporate Galas',
    category: 'Corporate',
    description: 'Impeccable execution for conferences, launches, and annual dinners.',
    image: 'https://picsum.photos/seed/corporate1/800/600',
  },
  {
    id: '3',
    title: 'Social Celebrations',
    category: 'Social',
    description: 'Unforgettable birthday parties, baby showers, and anniversary events.',
    image: 'https://picsum.photos/seed/social1/800/600',
  },
  {
    id: '4',
    title: 'Floral Design',
    category: 'Floral',
    description: 'Artisanal arrangements and centerpieces tailored to your color palette.',
    image: 'https://picsum.photos/seed/floral1/800/600',
  },
  {
    id: '5',
    title: 'Premium Rentals',
    category: 'Rentals',
    description: 'Chiavari chairs, banquet tables, tents, and luxurious drapery.',
    image: 'https://picsum.photos/seed/rental1/800/600',
  },
  {
    id: '6',
    title: 'Bespoke Themes',
    category: 'Social',
    description: 'Unique theme parties designed from concept to final execution.',
    image: 'https://picsum.photos/seed/theme1/800/600',
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  { id: 'p1', title: 'Garden Romance Wedding', category: 'Weddings', image: 'https://picsum.photos/seed/p1/600/800' },
  { id: 'p2', title: 'Tech Innovation Summit', category: 'Corporate', image: 'https://picsum.photos/seed/p2/800/600' },
  { id: 'p3', title: 'Golden Anniversary Gala', category: 'Social', image: 'https://picsum.photos/seed/p3/600/800' },
  { id: 'p4', title: 'Floral Paradise Reception', category: 'Floral', image: 'https://picsum.photos/seed/p4/800/600' },
  { id: 'p5', title: 'Summer White Party', category: 'Social', image: 'https://picsum.photos/seed/p5/600/800' },
  { id: 'p6', title: 'Royal Banquet Setup', category: 'Rentals', image: 'https://picsum.photos/seed/p6/800/600' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Abeena Mensah',
    role: 'Bride',
    text: 'Honeycomb transformed my wedding into a dream. The attention to detail in the floral arrangements was stunning.',
    rating: 5,
    image: 'https://picsum.photos/seed/t1/100/100'
  },
  {
    id: 't2',
    name: 'Kwame Osei',
    role: 'CEO, Accra Tech',
    text: 'Extremely professional team. Our product launch was sophisticated and perfectly executed.',
    rating: 5,
    image: 'https://picsum.photos/seed/t2/100/100'
  },
  {
    id: 't3',
    name: 'Sarah Jenkins',
    role: 'Event Manager, London',
    text: 'The most creative floral designs I have seen. Their work in both Ghana and London is world-class.',
    rating: 5,
    image: 'https://picsum.photos/seed/t3/100/100'
  }
];
