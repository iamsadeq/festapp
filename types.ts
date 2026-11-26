
export type FestivalType = 'music' | 'art' | 'culture' | 'gastronomy' | 'technology';

export interface Festival {
  id: string;
  name: string;
  type: FestivalType;
  city: string;
  location: string;
  date: string;
  endDate: string;
  description: string;
  poster: string;
  price: number;
  currency: string;
  ticketLink: string;
  tags: string[];
}

export interface Gathering {
  id: string;
  festivalId: string;
  creatorName: string;
  creatorAvatar: string;
  title: string;
  description: string;
  time: string;
  location: string;
  membersCount: number;
  hobbies: string[];
}

export interface User {
  name: string;
  hobbies: string[];
  badges: string[];
  savedFestivals: string[];
  attendedFestivals: string[];
}
