import type { User, Event, Booking } from './definitions';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return {
    imageUrl: image?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400',
    imageHint: image?.imageHint || 'event placeholder'
  };
};

export const users: User[] = [
  { id: '1', name: 'Aarav Sharma', email: 'aarav@example.com', role: 'user', createdAt: '2023-10-01T10:00:00Z' },
  { id: '2', name: 'Diya Patel', email: 'diya@example.com', role: 'user', createdAt: '2023-10-02T11:30:00Z' },
  { id: '3', name: 'Rohan Mehta', email: 'rohan@example.com', role: 'organizer', createdAt: '2023-09-15T09:00:00Z' },
  { id: '4', name: 'Priya Singh', email: 'admin@example.com', role: 'admin', createdAt: '2023-09-01T08:00:00Z' },
];

export const events: Event[] = [
  {
    id: '1',
    name: 'Future of AI Conference',
    description: 'Join industry leaders to discuss the future of Artificial Intelligence and its impact on various sectors. A full day of talks, panels, and networking in the heart of India\'s tech hub.',
    date: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString(),
    location: 'Bangalore International Exhibition Centre, Bengaluru',
    organizer: 'TechGigs India',
    category: 'Technology',
    price: 4999,
    ...getImage('tech-conference'),
  },
  {
    id: '2',
    name: 'Sunburn Music Festival',
    description: 'Experience three days of non-stop music from world-renowned DJs and artists. Enjoy the vibrant atmosphere on the beautiful beaches of Goa.',
    date: new Date(new Date().setDate(new Date().getDate() + 25)).toISOString(),
    location: 'Vagator Beach, Goa',
    organizer: 'Vibes Entertainment',
    category: 'Music',
    price: 7999,
    ...getImage('music-festival'),
  },
  {
    id: '3',
    name: 'Jaipur Literature Festival',
    description: 'A curated collection of talks, debates, and readings from authors and thinkers from across the globe. The greatest literary show on Earth.',
    date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString(),
    location: 'Diggi Palace, Jaipur',
    organizer: 'Teamwork Arts',
    category: 'Literature',
    price: 500,
    ...getImage('book-fair'),
  },
  {
    id: '4',
    name: 'Mumbai Street Food Tour',
    description: 'Learn the secrets of Mumbai\'s famous street food. A hands-on tour where you will taste everything from Vada Pav to Pav Bhaji.',
    date: new Date(new Date().setDate(new Date().getDate() + 12)).toISOString(),
    location: 'Multiple Locations, Mumbai',
    organizer: 'Rohan Mehta',
    category: 'Food & Drink',
    price: 1500,
    ...getImage('food-workshop'),
  },
  {
    id: '5',
    name: 'Rishikesh Yoga & Meditation Retreat',
    description: 'A weekend retreat to rejuvenate your mind, body, and soul in the yoga capital of the world. Disconnect from the hustle and connect with your inner self.',
    date: new Date(new Date().setDate(new Date().getDate() + 40)).toISOString(),
    location: 'Parmarth Niketan Ashram, Rishikesh',
    organizer: 'ZenLife',
    category: 'Health & Wellness',
    price: 12000,
    ...getImage('yoga-retreat'),
  },
  {
    id: '6',
    name: 'Kala Ghoda Arts Festival',
    description: 'Meet your favorite artists, discover new forms of art, and attend insightful workshops. A paradise for all art lovers in Mumbai\'s art district.',
    date: new Date(new Date().setDate(new Date().getDate() + 18)).toISOString(),
    location: 'Kala Ghoda, Mumbai',
    organizer: 'Kala Ghoda Association',
    category: 'Arts',
    price: 250,
    ...getImage('art-exhibition'),
  },
  {
    id: '7',
    name: 'Delhi Charity Marathon 2024',
    description: 'Run for a cause! Join thousands of runners in the annual city marathon to support local charities. All fitness levels are welcome.',
    date: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString(),
    location: 'Jawaharlal Nehru Stadium, Delhi',
    organizer: 'Delhi Runners Foundation',
    category: 'Sports',
    price: 1000,
    ...getImage('charity-run'),
  },
  {
    id: '8',
    name: 'Canvas Laugh Club',
    description: 'Get ready for a night of endless laughter with a lineup of the funniest comedians in the business. A perfect way to unwind in the heart of Delhi.',
    date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString(),
    location: 'The People & Co, Delhi',
    organizer: 'Rohan Mehta',
    category: 'Entertainment',
    price: 800,
    ...getImage('comedy-night'),
  },
];

export const bookings: Booking[] = [
  { id: '1', userId: '1', eventId: '3', bookingDate: '2023-10-05T14:00:00Z', tickets: 2 },
  { id: '2', userId: '1', eventId: '4', bookingDate: '2023-10-10T18:00:00Z', tickets: 1 },
  { id: '3', userId: '2', eventId: '1', bookingDate: '2023-10-12T09:00:00Z', tickets: 1 },
  { id: '4', userId: '2', eventId: '2', bookingDate: '2023-10-20T20:00:00Z', tickets: 4 },
  { id: '5', userId: '1', eventId: '8', bookingDate: '2023-11-01T19:30:00Z', tickets: 2 },
];
