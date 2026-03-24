export interface Barber {
  id: number;
  name: string;
  experience: string;
  specialties: string[];
  rating: number;
  reviews: number;
  image: string;
  portfolio: string[];
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
}

export interface Booking {
  id: number;
  customerName: string;
  serviceId: string;
  barberId: number;
  time: string;
  status: 'confirmed' | 'completed' | 'cancelled';
}

export interface QueueItem extends Booking {
  waitTime: number;
}
