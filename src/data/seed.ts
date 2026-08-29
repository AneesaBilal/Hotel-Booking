import type { User, Hotel, Room, Booking, Review, Favorite, Notification, Destination, Coupon, OwnerApplication } from '../types';
import { uid, addDays, todayISO } from '../lib/utils';

const IMG = {
  hero: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80',
  h1: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=80',
  h2: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1600&q=80',
  h3: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80',
  h4: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80',
  h5: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80',
  h6: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80',
  h7: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1600&q=80',
  h8: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=80',
  r1: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
  r2: 'https://images.unsplash.com/photo-1595576508898-0ad5c879b077?auto=format&fit=crop&w=1200&q=80',
  r3: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
  r4: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
  d1: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
  d2: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&w=1200&q=80',
  d3: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1200&q=80',
  d4: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
  d5: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
  d6: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80',
  u1: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  u2: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  u3: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  u4: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  u5: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  u6: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  u7: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
  u8: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  u9: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
};

const AMENITIES = ['Free WiFi','Pool','Spa','Gym','Restaurant','Bar','Parking','Room Service','Concierge','Airport Shuttle','Beach Access','Business Center'];

export const USERS: User[] = [
  { id: 'u_admin',     email: 'admin@hotelpro.demo',    password: 'Admin123!',    role: 'admin',    fullName: 'Alex Admin',     avatar: IMG.u1, createdAt: '2025-01-10' },
  { id: 'u_owner1',    email: 'owner@hotelpro.demo',    password: 'Owner123!',    role: 'owner',    fullName: 'Olivia Owner',   avatar: IMG.u2, createdAt: '2025-02-02', phone: '+1 555 1010' },
  { id: 'u_owner2',    email: 'marco@hotelpro.demo',    password: 'Owner123!',    role: 'owner',    fullName: 'Marco Rossi',    avatar: IMG.u7, createdAt: '2025-03-11', phone: '+39 333 1234' },
  { id: 'u_owner3',    email: 'lina@hotelpro.demo',     password: 'Owner123!',    role: 'owner',    fullName: 'Lina Al-Farsi',  avatar: IMG.u8, createdAt: '2025-04-01', phone: '+971 50 111 2233' },
  { id: 'u_cust1',     email: 'customer@hotelpro.demo', password: 'Customer123!', role: 'customer', fullName: 'Chris Customer', avatar: IMG.u3, createdAt: '2025-05-01', phone: '+1 555 2020' },
  { id: 'u_cust2',     email: 'emma@hotelpro.demo',     password: 'Customer123!', role: 'customer', fullName: 'Emma Bennett',   avatar: IMG.u4, createdAt: '2025-05-15', phone: '+44 7700 900123' },
  { id: 'u_cust3',     email: 'yuki@hotelpro.demo',     password: 'Customer123!', role: 'customer', fullName: 'Yuki Tanaka',    avatar: IMG.u5, createdAt: '2025-06-02', phone: '+81 90 1234 5678' },
  { id: 'u_cust4',     email: 'omar@hotelpro.demo',     password: 'Customer123!', role: 'customer', fullName: 'Omar Haddad',    avatar: IMG.u6, createdAt: '2025-06-10', phone: '+971 55 999 0011' },
  { id: 'u_cust5',     email: 'sara@hotelpro.demo',     password: 'Customer123!', role: 'customer', fullName: 'Sara Lindqvist', avatar: IMG.u9, createdAt: '2025-07-01', phone: '+46 70 123 4567' }
];

export const HOTELS: Hotel[] = [
  { id:'h1', ownerId:'u_owner1', name:'The Azure Palace', slug:'the-azure-palace', description:'A waterfront luxury retreat with panoramic sea views, Michelin-starred dining, and an award-winning spa.', city:'Santorini', country:'Greece', address:'Caldera Cliff, Oia', rating:4.9, reviewCount:312, priceFrom:420, category:'luxury', amenities:['Free WiFi','Pool','Spa','Restaurant','Bar','Room Service','Concierge','Beach Access'], images:[IMG.h1, IMG.r1, IMG.r2], status:'approved', featured:true, lat:36.4618, lng:25.3753, policies:{ checkIn:'15:00', checkOut:'11:00', cancellation:'Free cancellation up to 48h before arrival.' }},
  { id:'h2', ownerId:'u_owner1', name:'Montmartre Boutique', slug:'montmartre-boutique', description:'An intimate Parisian boutique hotel steps from Sacré-Cœur, with curated art and rooftop breakfasts.', city:'Paris', country:'France', address:'12 Rue Lepic', rating:4.7, reviewCount:241, priceFrom:285, category:'boutique', amenities:['Free WiFi','Restaurant','Bar','Room Service','Concierge'], images:[IMG.h2, IMG.r3], status:'approved', featured:true, lat:48.8845, lng:2.3378, policies:{ checkIn:'14:00', checkOut:'12:00', cancellation:'Free cancellation up to 24h before arrival.' }},
  { id:'h3', ownerId:'u_owner2', name:'Kyoto Zen Ryokan', slug:'kyoto-zen-ryokan', description:'Traditional Japanese inn with tatami suites, private onsen, and kaiseki dinners in a bamboo garden.', city:'Kyoto', country:'Japan', address:'Higashiyama Ward', rating:4.8, reviewCount:189, priceFrom:360, category:'boutique', amenities:['Free WiFi','Spa','Restaurant','Room Service'], images:[IMG.h3, IMG.r4], status:'approved', featured:true, lat:35.0116, lng:135.7681, policies:{ checkIn:'15:00', checkOut:'10:00', cancellation:'Non-refundable.' }},
  { id:'h4', ownerId:'u_owner2', name:'Manhattan Skyline Hotel', slug:'manhattan-skyline-hotel', description:'Midtown business hotel with skyline views, executive lounge, and direct subway access.', city:'New York', country:'USA', address:'768 5th Ave', rating:4.5, reviewCount:520, priceFrom:310, category:'business', amenities:['Free WiFi','Gym','Restaurant','Bar','Business Center','Room Service'], images:[IMG.h4, IMG.r1], status:'approved', featured:true, lat:40.7636, lng:-73.9724, policies:{ checkIn:'15:00', checkOut:'12:00', cancellation:'Free cancellation up to 24h before arrival.' }},
  { id:'h5', ownerId:'u_owner3', name:'Dubai Marina Resort', slug:'dubai-marina-resort', description:'A beachfront resort with infinity pools, private cabanas, and world-class dining on the Marina.', city:'Dubai', country:'UAE', address:'Dubai Marina Walk', rating:4.8, reviewCount:402, priceFrom:395, category:'resort', amenities:['Free WiFi','Pool','Spa','Gym','Restaurant','Bar','Beach Access','Airport Shuttle'], images:[IMG.h5, IMG.r2, IMG.r3], status:'approved', featured:true, lat:25.0805, lng:55.1403, policies:{ checkIn:'15:00', checkOut:'12:00', cancellation:'Free cancellation up to 48h before arrival.' }},
  { id:'h6', ownerId:'u_owner3', name:'Marrakech Riad Jardin', slug:'marrakech-riad-jardin', description:'A restored riad with mosaic courtyards, rooftop terrace, and authentic Moroccan cuisine.', city:'Marrakech', country:'Morocco', address:'Medina, Derb El Ferrane', rating:4.6, reviewCount:176, priceFrom:180, category:'boutique', amenities:['Free WiFi','Pool','Restaurant','Room Service','Concierge'], images:[IMG.h6, IMG.r4], status:'approved', featured:true, lat:31.6295, lng:-7.9811, policies:{ checkIn:'14:00', checkOut:'11:00', cancellation:'Free cancellation up to 72h before arrival.' }},
  { id:'h7', ownerId:'u_owner1', name:'Alpine Lodge Zermatt', slug:'alpine-lodge-zermatt', description:'Ski-in/ski-out alpine lodge with Matterhorn views, fireplace suites, and fondue restaurant.', city:'Zermatt', country:'Switzerland', address:'Bahnhofstrasse 22', rating:4.7, reviewCount:228, priceFrom:340, category:'resort', amenities:['Free WiFi','Spa','Gym','Restaurant','Bar','Parking'], images:[IMG.h7, IMG.r1], status:'approved', featured:false, lat:46.0207, lng:7.7491, policies:{ checkIn:'16:00', checkOut:'11:00', cancellation:'Free cancellation up to 7 days before arrival.' }},
  { id:'h8', ownerId:'u_owner2', name:'Bali Cliffside Villas', slug:'bali-cliffside-villas', description:'Private pool villas perched on Uluwatu cliffs with ocean-view dining and surf access.', city:'Uluwatu', country:'Indonesia', address:'Jl. Pantai Pererenan', rating:4.9, reviewCount:156, priceFrom:450, category:'luxury', amenities:['Free WiFi','Pool','Spa','Restaurant','Bar','Beach Access','Airport Shuttle'], images:[IMG.h8, IMG.r2, IMG.r3], status:'approved', featured:false, lat:-8.8088, lng:115.0897, policies:{ checkIn:'14:00', checkOut:'12:00', cancellation:'Free cancellation up to 72h before arrival.' }}
];

export const ROOMS: Room[] = [
  // h1
  { id:'r_h1_1', hotelId:'h1', name:'Sea View Deluxe', type:'deluxe', description:'Bright corner room with floor-to-ceiling windows overlooking the caldera.', price:420, maxGuests:2, bedType:'King', bedCount:1, sizeSqm:38, amenities:['Free WiFi','Room Service','Concierge','Bar'], images:[IMG.r1], inventory:6, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h1_2', hotelId:'h1', name:'Caldera Suite', type:'suite', description:'Private terrace with plunge pool and uninterrupted sunset views.', price:780, maxGuests:3, bedType:'King', bedCount:1, sizeSqm:62, amenities:['Free WiFi','Pool','Room Service','Concierge','Bar'], images:[IMG.r2], inventory:3, breakfastIncluded:true, freeCancellation:true },
  // h2
  { id:'r_h2_1', hotelId:'h2', name:'Artisan Room', type:'standard', description:'Cozy room with curated local art and premium linens.', price:285, maxGuests:2, bedType:'Queen', bedCount:1, sizeSqm:24, amenities:['Free WiFi','Room Service'], images:[IMG.r3], inventory:8, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h2_2', hotelId:'h2', name:'Rooftop Suite', type:'suite', description:'Top-floor suite with private terrace and Eiffel Tower glimpses.', price:520, maxGuests:2, bedType:'King', bedCount:1, sizeSqm:48, amenities:['Free WiFi','Room Service','Bar','Concierge'], images:[IMG.r4], inventory:2, breakfastIncluded:true, freeCancellation:false },
  // h3
  { id:'r_h3_1', hotelId:'h3', name:'Tatami Garden', type:'standard', description:'Traditional tatami room facing the bamboo garden.', price:360, maxGuests:2, bedType:'Futon', bedCount:2, sizeSqm:28, amenities:['Free WiFi','Spa','Room Service'], images:[IMG.r1], inventory:5, breakfastIncluded:true, freeCancellation:false },
  { id:'r_h3_2', hotelId:'h3', name:'Onsen Suite', type:'suite', description:'Suite with private open-air onsen and garden view.', price:640, maxGuests:2, bedType:'Futon', bedCount:2, sizeSqm:52, amenities:['Free WiFi','Spa','Room Service'], images:[IMG.r2], inventory:2, breakfastIncluded:true, freeCancellation:false },
  // h4
  { id:'r_h4_1', hotelId:'h4', name:'City View King', type:'deluxe', description:'Modern room with skyline views and executive desk.', price:310, maxGuests:2, bedType:'King', bedCount:1, sizeSqm:32, amenities:['Free WiFi','Gym','Business Center','Room Service'], images:[IMG.r3], inventory:12, breakfastIncluded:false, freeCancellation:true },
  { id:'r_h4_2', hotelId:'h4', name:'Executive Suite', type:'suite', description:'Corner suite with lounge, skyline panorama, and lounge access.', price:580, maxGuests:3, bedType:'King', bedCount:1, sizeSqm:58, amenities:['Free WiFi','Gym','Business Center','Bar','Room Service'], images:[IMG.r4], inventory:4, breakfastIncluded:true, freeCancellation:true },
  // h5
  { id:'r_h5_1', hotelId:'h5', name:'Marina Deluxe', type:'deluxe', description:'Elegant room with marina views and balcony.', price:395, maxGuests:2, bedType:'King', bedCount:1, sizeSqm:40, amenities:['Free WiFi','Pool','Beach Access','Room Service'], images:[IMG.r1], inventory:10, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h5_2', hotelId:'h5', name:'Royal Pool Villa', type:'penthouse', description:'Private villa with plunge pool, butler service, and beach access.', price:1250, maxGuests:4, bedType:'King', bedCount:1, sizeSqm:120, amenities:['Free WiFi','Pool','Spa','Beach Access','Room Service','Bar','Airport Shuttle'], images:[IMG.r2], inventory:2, breakfastIncluded:true, freeCancellation:true },
  // h6
  { id:'r_h6_1', hotelId:'h6', name:'Courtyard Room', type:'standard', description:'Room overlooking the mosaic courtyard and fountain.', price:180, maxGuests:2, bedType:'Queen', bedCount:1, sizeSqm:26, amenities:['Free WiFi','Room Service'], images:[IMG.r3], inventory:7, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h6_2', hotelId:'h6', name:'Riad Suite', type:'suite', description:'Two-room suite with private terrace and rooftop access.', price:320, maxGuests:3, bedType:'King', bedCount:1, sizeSqm:50, amenities:['Free WiFi','Pool','Room Service','Concierge'], images:[IMG.r4], inventory:3, breakfastIncluded:true, freeCancellation:true },
  // h7
  { id:'r_h7_1', hotelId:'h7', name:'Alpine Double', type:'standard', description:'Wood-paneled room with mountain views and fireplace.', price:340, maxGuests:2, bedType:'Queen', bedCount:2, sizeSqm:30, amenities:['Free WiFi','Spa','Parking'], images:[IMG.r1], inventory:9, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h7_2', hotelId:'h7', name:'Matterhorn Chalet', type:'suite', description:'Private chalet suite with sauna and Matterhorn panorama.', price:720, maxGuests:4, bedType:'King', bedCount:1, sizeSqm:75, amenities:['Free WiFi','Spa','Parking','Bar'], images:[IMG.r2], inventory:2, breakfastIncluded:true, freeCancellation:true },
  // h8
  { id:'r_h8_1', hotelId:'h8', name:'Cliff Villa', type:'deluxe', description:'Private villa with infinity pool and ocean panorama.', price:450, maxGuests:2, bedType:'King', bedCount:1, sizeSqm:55, amenities:['Free WiFi','Pool','Beach Access','Room Service'], images:[IMG.r3], inventory:6, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h8_2', hotelId:'h8', name:'Presidential Villa', type:'penthouse', description:'Two-bedroom villa with private chef and butler.', price:1480, maxGuests:4, bedType:'King', bedCount:2, sizeSqm:180, amenities:['Free WiFi','Pool','Spa','Beach Access','Room Service','Bar','Airport Shuttle'], images:[IMG.r4], inventory:1, breakfastIncluded:true, freeCancellation:true },
  // extras
  { id:'r_h1_3', hotelId:'h1', name:'Family Room', type:'family', description:'Spacious family room with connecting doors and sea view.', price:560, maxGuests:4, bedType:'Queen', bedCount:2, sizeSqm:48, amenities:['Free WiFi','Pool','Room Service'], images:[IMG.r3], inventory:4, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h4_3', hotelId:'h4', name:'Family Suite', type:'family', description:'Two-bedroom suite ideal for families, with city views.', price:640, maxGuests:5, bedType:'Queen', bedCount:2, sizeSqm:70, amenities:['Free WiFi','Gym','Business Center','Room Service'], images:[IMG.r4], inventory:3, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h5_3', hotelId:'h5', name:'Beachfront Junior', type:'deluxe', description:'Junior suite steps from the private beach.', price:470, maxGuests:2, bedType:'King', bedCount:1, sizeSqm:44, amenities:['Free WiFi','Pool','Beach Access','Room Service'], images:[IMG.r1], inventory:5, breakfastIncluded:true, freeCancellation:true },
  { id:'r_h8_3', hotelId:'h8', name:'Ocean Suite', type:'suite', description:'Suite with wraparound terrace and surf views.', price:680, maxGuests:3, bedType:'King', bedCount:1, sizeSqm:68, amenities:['Free WiFi','Pool','Beach Access','Room Service','Bar'], images:[IMG.r2], inventory:3, breakfastIncluded:true, freeCancellation:true }
];

export const DESTINATIONS: Destination[] = [
  { id:'d1', city:'Paris', country:'France', image:IMG.d1, hotelCount:142 },
  { id:'d2', city:'Santorini', country:'Greece', image:IMG.d2, hotelCount:68 },
  { id:'d3', city:'Kyoto', country:'Japan', image:IMG.d3, hotelCount:94 },
  { id:'d4', city:'New York', country:'USA', image:IMG.d4, hotelCount:210 },
  { id:'d5', city:'Dubai', country:'UAE', image:IMG.d5, hotelCount:176 },
  { id:'d6', city:'Marrakech', country:'Morocco', image:IMG.d6, hotelCount:58 }
];

// Seed bookings (past + upcoming) for demo dashboards
const today = todayISO();
export const BOOKINGS: Booking[] = [
  { id:'b1', userId:'u_cust1', hotelId:'h1', roomId:'r_h1_1', checkIn:addDays(today,-10), checkOut:addDays(today,-6), guests:2, rooms:1, nights:4, subtotal:1680, tax:201.6, fee:84, discount:0, total:1965.6, status:'completed', paymentStatus:'paid', paymentMethod:'demo_card', guestName:'Chris Customer', guestEmail:'customer@hotelpro.demo', guestPhone:'+1 555 2020', createdAt:addDays(today,-40) },
  { id:'b2', userId:'u_cust1', hotelId:'h5', roomId:'r_h5_1', checkIn:addDays(today,12), checkOut:addDays(today,17), guests:2, rooms:1, nights:5, subtotal:1975, tax:237, fee:98.75, discount:0, total:2310.75, status:'confirmed', paymentStatus:'paid', paymentMethod:'demo_card', guestName:'Chris Customer', guestEmail:'customer@hotelpro.demo', guestPhone:'+1 555 2020', createdAt:addDays(today,-5) },
  { id:'b3', userId:'u_cust2', hotelId:'h2', roomId:'r_h2_1', checkIn:addDays(today,-30), checkOut:addDays(today,-27), guests:2, rooms:1, nights:3, subtotal:855, tax:102.6, fee:42.75, discount:0, total:1000.35, status:'completed', paymentStatus:'paid', paymentMethod:'demo_card', guestName:'Emma Bennett', guestEmail:'emma@hotelpro.demo', guestPhone:'+44 7700 900123', createdAt:addDays(today,-60) },
  { id:'b4', userId:'u_cust3', hotelId:'h3', roomId:'r_h3_2', checkIn:addDays(today,20), checkOut:addDays(today,24), guests:2, rooms:1, nights:4, subtotal:2560, tax:307.2, fee:128, discount:0, total:2995.2, status:'confirmed', paymentStatus:'paid', paymentMethod:'demo_card', guestName:'Yuki Tanaka', guestEmail:'yuki@hotelpro.demo', guestPhone:'+81 90 1234 5678', createdAt:addDays(today,-2) },
  { id:'b5', userId:'u_cust4', hotelId:'h6', roomId:'r_h6_2', checkIn:addDays(today,-45), checkOut:addDays(today,-41), guests:3, rooms:1, nights:4, subtotal:1280, tax:153.6, fee:64, discount:0, total:1497.6, status:'completed', paymentStatus:'paid', paymentMethod:'pay_at_hotel', guestName:'Omar Haddad', guestEmail:'omar@hotelpro.demo', guestPhone:'+971 55 999 0011', createdAt:addDays(today,-50) },
  { id:'b6', userId:'u_cust5', hotelId:'h7', roomId:'r_h7_2', checkIn:addDays(today,30), checkOut:addDays(today,34), guests:4, rooms:1, nights:4, subtotal:2880, tax:345.6, fee:144, discount:0, total:3369.6, status:'confirmed', paymentStatus:'paid', paymentMethod:'demo_card', guestName:'Sara Lindqvist', guestEmail:'sara@hotelpro.demo', guestPhone:'+46 70 123 4567', createdAt:addDays(today,-1) },
  { id:'b7', userId:'u_cust1', hotelId:'h4', roomId:'r_h4_1', checkIn:addDays(today,-90), checkOut:addDays(today,-88), guests:1, rooms:1, nights:2, subtotal:620, tax:74.4, fee:31, discount:0, total:725.4, status:'cancelled', paymentStatus:'refunded', paymentMethod:'demo_card', guestName:'Chris Customer', guestEmail:'customer@hotelpro.demo', guestPhone:'+1 555 2020', createdAt:addDays(today,-100) }
];

export const REVIEWS: Review[] = [
  { id:'rv1', userId:'u_cust1', hotelId:'h1', bookingId:'b1', rating:5, cleanliness:5, location:5, service:5, value:4, comment:'Absolutely breathtaking views and impeccable service. The Caldera Suite was a dream.', createdAt:addDays(today,-5), verified:true },
  { id:'rv2', userId:'u_cust2', hotelId:'h2', bookingId:'b3', rating:5, cleanliness:5, location:5, service:5, value:5, comment:'The perfect Parisian escape. Rooftop breakfast was unforgettable.', createdAt:addDays(today,-25), verified:true },
  { id:'rv3', userId:'u_cust4', hotelId:'h6', bookingId:'b5', rating:4, cleanliness:4, location:5, service:5, value:5, comment:'Authentic riad experience. The courtyard is magical at night.', createdAt:addDays(today,-40), verified:true },
  { id:'rv4', userId:'u_cust3', hotelId:'h3', rating:4, cleanliness:5, location:5, service:4, value:4, comment:'Beautiful ryokan. Traditional and serene. Kaiseki dinner was superb.', createdAt:addDays(today,-15), verified:false },
  { id:'rv5', userId:'u_cust5', hotelId:'h7', rating:5, cleanliness:5, location:5, service:5, value:4, comment:'Ski-in/ski-out convenience and the Matterhorn view from the chalet was unreal.', createdAt:addDays(today,-8), verified:false }
];

export const FAVORITES: Favorite[] = [
  { id:'f1', userId:'u_cust1', hotelId:'h1', createdAt:addDays(today,-20) },
  { id:'f2', userId:'u_cust1', hotelId:'h5', createdAt:addDays(today,-10) },
  { id:'f3', userId:'u_cust2', hotelId:'h2', createdAt:addDays(today,-30) },
  { id:'f4', userId:'u_cust3', hotelId:'h3', createdAt:addDays(today,-5) }
];

export const NOTIFICATIONS: Notification[] = [
  { id:'n1', userId:'u_cust1', type:'booking_confirmed', title:'Booking confirmed', body:'Your stay at The Azure Palace is confirmed.', read:false, createdAt:addDays(today,-5), link:'/bookings/b2' },
  { id:'n2', userId:'u_cust1', type:'review_prompt', title:'How was your stay?', body:'Share your review for The Azure Palace.', read:false, createdAt:addDays(today,-4) },
  { id:'n3', userId:'u_owner1', type:'new_booking', title:'New booking received', body:'A guest booked Sea View Deluxe at The Azure Palace.', read:false, createdAt:addDays(today,-3) },
  { id:'n4', userId:'u_owner1', type:'new_review', title:'New 5-star review', body:'Chris left a 5-star review for The Azure Palace.', read:true, createdAt:addDays(today,-5) },
  { id:'n5', userId:'u_admin', type:'owner_approval', title:'New owner application', body:'Lina Al-Farsi submitted an owner application.', read:false, createdAt:addDays(today,-2) },
  { id:'n6', userId:'u_admin', type:'hotel_approval', title:'Hotel pending approval', body:'Bali Cliffside Villas is pending your review.', read:false, createdAt:addDays(today,-1) },
  { id:'n7', userId:'u_cust2', type:'booking_completed', title:'Stay completed', body:'Thanks for staying at Montmartre Boutique.', read:true, createdAt:addDays(today,-25) }
];

export const COUPONS: Coupon[] = [
  { id:'c1', code:'WELCOME10', percent:10, active:true },
  { id:'c2', code:'SUMMER20',  percent:20, active:true },
  { id:'c3', code:'LOYALTY15', percent:15, active:true }
];

export const APPLICATIONS: OwnerApplication[] = [
  { id:'a1', userId:'u_owner3', businessName:'Lina Hospitality Group', hotelName:'Dubai Marina Resort', city:'Dubai', country:'UAE', description:'Operating 3 luxury properties across the UAE.', status:'approved', createdAt:addDays(today,-60) }
];

export async function seedIfEmpty() {
  const { getAll, putMany } = await import('../lib/db');
  const users = await getAll('users');
  if (users.length > 0) return;
  await Promise.all([
    putMany('users', USERS),
    putMany('hotels', HOTELS),
    putMany('rooms', ROOMS),
    putMany('bookings', BOOKINGS),
    putMany('reviews', REVIEWS),
    putMany('favorites', FAVORITES),
    putMany('notifications', NOTIFICATIONS),
    putMany('destinations', DESTINATIONS),
    putMany('coupons', COUPONS),
    putMany('applications', APPLICATIONS)
  ]);
}
