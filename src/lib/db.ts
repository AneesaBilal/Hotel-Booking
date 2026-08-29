import { openDB, IDBPDatabase } from 'idb';
import type { User, Hotel, Room, Booking, Review, Favorite, Notification, Destination, Coupon, OwnerApplication, Newsletter } from '../types';

const DB_NAME = 'hotelpro-demo';
const DB_VERSION = 1;

export type DemoDB = {
  users: User;
  hotels: Hotel;
  rooms: Room;
  bookings: Booking;
  reviews: Review;
  favorites: Favorite;
  notifications: Notification;
  destinations: Destination;
  coupons: Coupon;
  applications: OwnerApplication;
  newsletters: Newsletter;
};

let dbPromise: Promise<IDBPDatabase<DemoDB>> | null = null;

export function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<DemoDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const stores: (keyof DemoDB)[] = [
          'users','hotels','rooms','bookings','reviews','favorites',
          'notifications','destinations','coupons','applications','newsletters'
        ];
        for (const s of stores) {
          if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: 'id' });
        }
      }
    });
  }
  return dbPromise;
}

export async function getAll<K extends keyof DemoDB>(store: K): Promise<DemoDB[K][]> {
  const db = await getDB();
  return db.getAll(store) as unknown as DemoDB[K][];
}

export async function getOne<K extends keyof DemoDB>(store: K, id: string): Promise<DemoDB[K] | undefined> {
  const db = await getDB();
  return db.get(store, id) as unknown as DemoDB[K] | undefined;
}

export async function put<K extends keyof DemoDB>(store: K, value: DemoDB[K]): Promise<void> {
  const db = await getDB();
  await db.put(store, value);
}

export async function putMany<K extends keyof DemoDB>(store: K, values: DemoDB[K][]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(store, 'readwrite');
  for (const v of values) await tx.store.put(v);
  await tx.done;
}

export async function remove<K extends keyof DemoDB>(store: K, id: string): Promise<void> {
  const db = await getDB();
  await db.delete(store, id);
}

export async function clearAll(): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(db.objectStoreNames, 'readwrite');
  const promises: Promise<unknown>[] = [];
  for (const name of Array.from(db.objectStoreNames)) promises.push(tx.objectStore(name).clear());
  await Promise.all(promises);
  await tx.done;
}
