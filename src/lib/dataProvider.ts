import { getAll, getOne, put, remove } from './db';
import { seedIfEmpty, USERS } from '../data/seed';
import type { User, Hotel, Room, Booking, Review, Favorite, Notification, Destination, Coupon } from '../types';
import { uid, nightsBetween } from './utils';
import { TAX_RATE, SERVICE_FEE_RATE } from '../config/pricing';

await seedIfEmpty();

export const dataProvider = {
  auth: {
    async login(email: string, password: string): Promise<User | null> {
      const users = await getAll('users');
      const u = users.find(x => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
      return u || null;
    },
    async register(data: { email: string; password: string; fullName: string; role?: 'customer' | 'owner' }): Promise<User> {
      const users = await getAll('users');
      if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) throw new Error('Email already registered');
      const user: User = {
        id: uid('u'),
        email: data.email,
        password: data.password,
        fullName: data.fullName,
        role: data.role || 'customer',
        createdAt: new Date().toISOString().slice(0,10)
      };
      await put('users', user);
      return user;
    },
    async updateProfile(user: User): Promise<User> { await put('users', user); return user; }
  },
  hotels: {
    async list(): Promise<Hotel[]> { return (await getAll('hotels')).filter(h => h.status === 'approved'); },
    async all(): Promise<Hotel[]> { return getAll('hotels'); },
    async getBySlug(slug: string): Promise<Hotel | undefined> {
      const all = await getAll('hotels');
      return all.find(h => h.slug === slug);
    },
    async getById(id: string): Promise<Hotel | undefined> { return getOne('hotels', id); },
    async search(q: { city?: string; checkIn?: string; checkOut?: string; guests?: number; minPrice?: number; maxPrice?: number; categories?: string[]; amenities?: string[]; sort?: string }): Promise<Hotel[]> {
      let list = (await getAll('hotels')).filter(h => h.status === 'approved');
      if (q.city) {
        const c = q.city.toLowerCase();
        list = list.filter(h => h.city.toLowerCase().includes(c) || h.country.toLowerCase().includes(c) || h.name.toLowerCase().includes(c));
      }
      if (q.minPrice) list = list.filter(h => h.priceFrom >= q.minPrice!);
      if (q.maxPrice) list = list.filter(h => h.priceFrom <= q.maxPrice!);
      if (q.categories?.length) list = list.filter(h => q.categories!.includes(h.category));
      if (q.amenities?.length) list = list.filter(h => q.amenities!.every(a => h.amenities.includes(a)));
      if (q.sort === 'priceAsc') list.sort((a,b) => a.priceFrom - b.priceFrom);
      else if (q.sort === 'priceDesc') list.sort((a,b) => b.priceFrom - a.priceFrom);
      else if (q.sort === 'rating') list.sort((a,b) => b.rating - a.rating);
      else if (q.sort === 'reviews') list.sort((a,b) => b.reviewCount - a.reviewCount);
      else list.sort((a,b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
      return list;
    },
    async save(h: Hotel): Promise<Hotel> { await put('hotels', h); return h; },
    async setStatus(id: string, status: Hotel['status']): Promise<void> {
      const h = await getOne('hotels', id);
      if (h) { h.status = status; await put('hotels', h); }
    }
  },
  rooms: {
    async listByHotel(hotelId: string): Promise<Room[]> { return (await getAll('rooms')).filter(r => r.hotelId === hotelId); },
    async getById(id: string): Promise<Room | undefined> { return getOne('rooms', id); },
    async save(r: Room): Promise<Room> { await put('rooms', r); return r; },
    async remove(id: string): Promise<void> { await remove('rooms', id); }
  },
  bookings: {
    async listByUser(userId: string): Promise<Booking[]> { return (await getAll('bookings')).filter(b => b.userId === userId).sort((a,b) => b.createdAt.localeCompare(a.createdAt)); },
    async listByHotel(hotelId: string): Promise<Booking[]> { return (await getAll('bookings')).filter(b => b.hotelId === hotelId); },
    async all(): Promise<Booking[]> { return getAll('bookings'); },
    async getById(id: string): Promise<Booking | undefined> { return getOne('bookings', id); },
    async create(p: { userId: string; hotelId: string; roomId: string; checkIn: string; checkOut: string; guests: number; rooms: number; guestName: string; guestEmail: string; guestPhone: string; specialRequests?: string; paymentMethod: 'demo_card' | 'pay_at_hotel' }): Promise<Booking> {
      const room = await getOne('rooms', p.roomId);
      if (!room) throw new Error('Room not found');
      const nights = nightsBetween(p.checkIn, p.checkOut);
      const subtotal = room.price * nights * p.rooms;
      const tax = +(subtotal * TAX_RATE).toFixed(2);
      const fee = +(subtotal * SERVICE_FEE_RATE).toFixed(2);
      const total = +(subtotal + tax + fee).toFixed(2);
      const booking: Booking = {
        id: uid('b'),
        userId: p.userId, hotelId: p.hotelId, roomId: p.roomId,
        checkIn: p.checkIn, checkOut: p.checkOut,
        guests: p.guests, rooms: p.rooms, nights,
        subtotal, tax, fee, discount: 0, total,
        status: 'confirmed',
        paymentStatus: p.paymentMethod === 'demo_card' ? 'paid' : 'pending',
        paymentMethod: p.paymentMethod,
        guestName: p.guestName, guestEmail: p.guestEmail, guestPhone: p.guestPhone,
        specialRequests: p.specialRequests,
        createdAt: new Date().toISOString()
      };
      await put('bookings', booking);
      // decrement inventory
      room.inventory = Math.max(0, room.inventory - p.rooms);
      await put('rooms', room);
      // notify
      await dataProvider.notifications.create({ userId: p.userId, type:'booking_confirmed', title:'Booking confirmed', body:`Your booking ${booking.id} is confirmed.`, link:`/bookings/${booking.id}` });
      const hotel = await getOne('hotels', p.hotelId);
      if (hotel) await dataProvider.notifications.create({ userId: hotel.ownerId, type:'new_booking', title:'New booking', body:`New booking for ${hotel.name}.` });
      return booking;
    },
    async cancel(id: string): Promise<void> {
      const b = await getOne('bookings', id);
      if (!b) return;
      if (b.status === 'cancelled') return;
      b.status = 'cancelled';
      b.paymentStatus = 'refunded';
      await put('bookings', b);
      const room = await getOne('rooms', b.roomId);
      if (room) { room.inventory += b.rooms; await put('rooms', room); }
      await dataProvider.notifications.create({ userId: b.userId, type:'booking_cancelled', title:'Booking cancelled', body:`Booking ${b.id} has been cancelled.` });
    }
  },
  reviews: {
    async listByHotel(hotelId: string): Promise<Review[]> { return (await getAll('reviews')).filter(r => r.hotelId === hotelId); },
    async listByUser(userId: string): Promise<Review[]> { return (await getAll('reviews')).filter(r => r.userId === userId); },
    async all(): Promise<Review[]> { return getAll('reviews'); },
    async create(r: Omit<Review,'id'|'createdAt'>): Promise<Review> {
      const review: Review = { ...r, id: uid('rv'), createdAt: new Date().toISOString() };
      await put('reviews', review);
      return review;
    }
  },
  favorites: {
    async listByUser(userId: string): Promise<Favorite[]> { return (await getAll('favorites')).filter(f => f.userId === userId); },
    async add(userId: string, hotelId: string): Promise<void> {
      const all = await getAll('favorites');
      if (all.some(f => f.userId === userId && f.hotelId === hotelId)) return;
      await put('favorites', { id: uid('f'), userId, hotelId, createdAt: new Date().toISOString() });
    },
    async remove(userId: string, hotelId: string): Promise<void> {
      const all = await getAll('favorites');
      const f = all.find(x => x.userId === userId && x.hotelId === hotelId);
      if (f) await remove('favorites', f.id);
    },
    async has(userId: string, hotelId: string): Promise<boolean> {
      const all = await getAll('favorites');
      return all.some(f => f.userId === userId && f.hotelId === hotelId);
    }
  },
  notifications: {
    async listByUser(userId: string): Promise<Notification[]> { return (await getAll('notifications')).filter(n => n.userId === userId).sort((a,b) => b.createdAt.localeCompare(a.createdAt)); },
    async create(n: Omit<Notification,'id'|'createdAt'|'read'>): Promise<void> {
      await put('notifications', { ...n, id: uid('n'), read: false, createdAt: new Date().toISOString() });
    },
    async markRead(id: string): Promise<void> {
      const n = await getOne('notifications', id);
      if (n) { n.read = true; await put('notifications', n); }
    },
    async markAllRead(userId: string): Promise<void> {
      const list = await getAll('notifications');
      for (const n of list) if (n.userId === userId && !n.read) { n.read = true; await put('notifications', n); }
    }
  },
  destinations: {
    async list(): Promise<Destination[]> { return getAll('destinations'); }
  },
  users: {
    async all(): Promise<User[]> { return getAll('users'); },
    async getById(id: string): Promise<User | undefined> { return getOne('users', id); },
    async save(u: User): Promise<User> { await put('users', u); return u; }
  },
  coupons: {
    async validate(code: string): Promise<Coupon | null> {
      const all = await getAll('coupons');
      const c = all.find(x => x.code.toUpperCase() === code.toUpperCase() && x.active);
      return c || null;
    }
  }
};
