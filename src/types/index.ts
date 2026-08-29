export type Role = 'admin' | 'owner' | 'customer';

export interface User {
  id: string;
  email: string;
  password: string; // demo only
  role: Role;
  fullName: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

export interface Hotel {
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  description: string;
  city: string;
  country: string;
  address: string;
  rating: number;
  reviewCount: number;
  priceFrom: number;
  category: 'luxury' | 'boutique' | 'resort' | 'business' | 'budget';
  amenities: string[];
  images: string[];
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'suspended';
  featured: boolean;
  lat: number;
  lng: number;
  policies: { checkIn: string; checkOut: string; cancellation: string };
}

export interface Room {
  id: string;
  hotelId: string;
  name: string;
  type: 'standard' | 'deluxe' | 'suite' | 'family' | 'penthouse';
  description: string;
  price: number;
  maxGuests: number;
  bedType: string;
  bedCount: number;
  sizeSqm: number;
  amenities: string[];
  images: string[];
  inventory: number;
  breakfastIncluded: boolean;
  freeCancellation: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  hotelId: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  nights: number;
  subtotal: number;
  tax: number;
  fee: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod: 'demo_card' | 'pay_at_hotel';
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  hotelId: string;
  bookingId?: string;
  rating: number;
  cleanliness: number;
  location: number;
  service: number;
  value: number;
  comment: string;
  createdAt: string;
  verified: boolean;
}

export interface Favorite { id: string; userId: string; hotelId: string; createdAt: string; }
export interface Notification { id: string; userId: string; type: string; title: string; body: string; read: boolean; createdAt: string; link?: string; }
export interface Destination { id: string; city: string; country: string; image: string; hotelCount: number; }
export interface Coupon { id: string; code: string; percent: number; active: boolean; }
export interface OwnerApplication { id: string; userId: string; businessName: string; hotelName: string; city: string; country: string; description: string; status: 'pending' | 'approved' | 'rejected'; createdAt: string; }
export interface Newsletter { id: string; email: string; createdAt: string; }
