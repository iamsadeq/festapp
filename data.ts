
import { Festival, Gathering } from './types';

export const FESTIVALS: Festival[] = [
  {
    id: 'f1',
    name: 'Sónar Istanbul',
    type: 'music',
    city: 'Istanbul',
    location: 'Zorlu PSM',
    date: '2027-04-26',
    endDate: '2027-04-28',
    description: 'The creative crossover of music, technology and creativity.',
    poster: 'https://images.unsplash.com/photo-1514525253361-bee243870d2c?w=800&q=80',
    price: 1250,
    currency: 'TL',
    ticketLink: '#',
    tags: ['Techno', 'Digital Art', 'Nightlife']
  },
  {
    id: 'f2',
    name: 'Izmir Coffee Festival',
    type: 'gastronomy',
    city: 'Izmir',
    location: 'Izmir Arena',
    date: '2027-05-10',
    endDate: '2027-05-12',
    description: 'Celebrating the world of caffeine in the heart of the Aegean.',
    poster: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    price: 350,
    currency: 'TL',
    ticketLink: '#',
    tags: ['Coffee', 'Workshop', 'Outdoor']
  },
  {
    id: 'f3',
    name: 'Ankara Art Week',
    type: 'art',
    city: 'Ankara',
    location: 'CerModern',
    date: '2027-06-05',
    endDate: '2027-06-15',
    description: 'Bringing together local and international artists for a decade.',
    poster: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80',
    price: 0,
    currency: 'TL',
    ticketLink: '#',
    tags: ['Exhibition', 'Sculpture', 'Free']
  },
  {
    id: 'f4',
    name: 'Bodrum Jazz Days',
    type: 'music',
    city: 'Mugla',
    location: 'Antique Theatre',
    date: '2027-07-20',
    endDate: '2027-07-25',
    description: 'Jazz vibes under the summer stars and ancient stones.',
    poster: 'https://images.unsplash.com/photo-1415201375877-c999344e07b8?w=800&q=80',
    price: 850,
    currency: 'TL',
    ticketLink: '#',
    tags: ['Jazz', 'Summer', 'History']
  },
  {
    id: 'f5',
    name: 'Cappadox',
    type: 'culture',
    city: 'Nevsehir',
    location: 'Cappadocia Valleys',
    date: '2027-05-23',
    endDate: '2027-05-26',
    description: 'A transformative experience of music, contemporary art, and gastronomy.',
    poster: 'https://images.unsplash.com/photo-1507501336603-6e31db2be093?w=800&q=80',
    price: 2200,
    currency: 'TL',
    ticketLink: '#',
    tags: ['Adventure', 'Gourmet', 'Sunrise']
  }
];

export const GATHERINGS: Gathering[] = [
  {
    id: 'g1',
    festivalId: 'f1',
    creatorName: 'Arda G.',
    creatorAvatar: 'https://i.pravatar.cc/150?u=arda',
    title: 'Techno Production Geeks',
    description: 'Meeting at the digital stage to talk about synth patches.',
    time: '20:00',
    location: 'Main Hall Stairs',
    membersCount: 8,
    hobbies: ['Music Production', 'Synthesizers']
  },
  {
    id: 'g2',
    festivalId: 'f2',
    creatorName: 'Selin Y.',
    creatorAvatar: 'https://i.pravatar.cc/150?u=selin',
    title: 'Latte Art Photographers',
    description: 'Bringing our DSLRs to capture the best foam art.',
    time: '14:00',
    location: 'Brewing Station B',
    membersCount: 12,
    hobbies: ['Photography', 'Coffee']
  }
];

export const CITIES = ['All Cities', 'Istanbul', 'Izmir', 'Ankara', 'Mugla', 'Antalya', 'Nevsehir'];
export const HOBBIES = ['Rock Music', 'Techno', 'Jazz', 'Camping', 'Photography', 'Yoga', 'Coffee', 'Cycling', 'Gaming', 'Digital Art'];
