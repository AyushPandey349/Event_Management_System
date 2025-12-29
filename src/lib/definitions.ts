export type User = {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'organizer' | 'admin';
  createdAt: string;
};

export type Event = {
  id: string;
  name: string;
  description: string;
  date: string;
  location: string;
  organizer: string;
  category: string;
  price: number;
  imageUrl: string;
  imageHint: string;
};

export type Booking = {
  id: string;
  userId: string;
  eventId: string;
  bookingDate: string;
  tickets: number;
};
