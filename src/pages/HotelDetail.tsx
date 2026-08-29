import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Star, Heart, Check, Wifi, Dumbbell, Utensils, Car, Waves, Plane, Coffee, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Stars } from '../components/ui/Stars';
import { Skeleton } from '../components/ui/Skeleton';
import { dataProvider } from '../lib/dataProvider';
import { useCurrency } from '../contexts/CurrencyContext';
import { useAuth } from '../contexts/AuthContext';
import type { Hotel, Room, Review } from '../types';
import { formatMoney, addDays, todayISO, nightsBetween } from '../lib/utils';

const ICONS: Record<string, any> = { 'Free WiFi': Wifi, 'Pool': Waves, 'Spa': Waves, 'Gym': Dumbbell, 'Restaurant': Utensils, 'Bar': Utensils, 'Parking': Car, 'Room Service': Coffee, 'Concierge': Star, 'Airport Shuttle': Plane, 'Beach Access': Waves, 'Business Center': Wifi };

export default function HotelDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const { info, currency } = useCurrency();
  const { user } = useAuth();
  const nav = useNavigate();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [fav, setFav] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [checkIn, setCheckIn] = useState(addDays(todayISO(), 3));
  const [checkOut, setCheckOut] = useState(addDays(todayISO(), 6));
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    (async () => {
      if (!slug) return;
      const h = await dataProvider.hotels.getBySlug(slug);
      if (!h) { setLoading(false); return; }
      setHotel(h);
      setRooms(await dataProvider.rooms.listByHotel(h.id));
      setReviews(await dataProvider.reviews.listByHotel(h.id));
      if (user) setFav(await dataProvider.favorites.has(user.id, h.id));
      setLoading(false);
    })();
  }, [slug, user]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-10 space-y-4"><Skeleton className="h-96" /><Skeleton className="h-10 w-1/3" /><Skeleton className="h-40" /></div>;
  if (!hotel) return <div className="max-w-3xl mx-auto px-4 py-20 text-center"><h1 className="text-2xl font-bold">Hotel not found</h1><Link to="/hotels" className="text-brand-600 underline mt-4 inline-block">Browse hotels</Link></div>;

  const nights = nightsBetween(checkIn, checkOut);
  const toggleFav = async () => {
    if (!user) { nav('/login'); return; }
    if (fav) { await dataProvider.favorites.remove(user.id, hotel.id); setFav(false); }
    else { await dataProvider.favorites.add(user.id, hotel.id); setFav(true); }
  };

  const startBooking = (room: Room) => {
    const params = new URLSearchParams({ hotelId: hotel.id, roomId: room.id, checkIn, checkOut, guests: String(guests) });
    nav('/booking?' + params.toString());
  };

  return (
    <div>
      {/* Gallery */}
      <div className="relative h-[420px] bg-slate-900">
        <img src={hotel.images[imgIdx]} alt={hotel.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
        {hotel.images.length > 1 && (
          <>
            <button onClick={() => setImgIdx(i => (i - 1 + hotel.images.length) % hotel.images.length)} className="absolute start-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center"><ChevronLeft className="w-5 h-5" /></button>
            <button onClick={() => setImgIdx(i => (i + 1) % hotel.images.length)} className="absolute end-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center"><ChevronRight className="w-5 h-5" /></button>
          </>
        )}
        <button onClick={toggleFav} className="absolute top-4 end-4 w-11 h-11 rounded-full bg-white flex items-center justify-center"><Heart className={`w-5 h-5 ${fav?'fill-rose-500 text-rose-500':'text-slate-700'}`} /></button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500"><MapPin className="w-4 h-4" />{hotel.address}, {hotel.city}, {hotel.country}</div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mt-2">{hotel.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <Badge tone="gold"><Star className="w-3 h-3 me-1 fill-current" />{hotel.rating}</Badge>
              <span className="text-sm text-slate-600">{hotel.reviewCount} reviews</span>
              <Badge tone="blue" className="capitalize">{hotel.category}</Badge>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-2">About this hotel</h2>
            <p className="text-slate-700 leading-relaxed">{hotel.description}</p>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-3">Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {hotel.amenities.map(a => {
                const I = ICONS[a] || Check;
                return <div key={a} className="flex items-center gap-2 text-sm text-slate-700"><I className="w-4 h-4 text-brand-600" />{a}</div>;
              })}
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-3">Policies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div className="p-3 rounded-lg bg-slate-50"><div className="text-slate-500 text-xs">Check-in</div><div className="font-medium">{hotel.policies.checkIn}</div></div>
              <div className="p-3 rounded-lg bg-slate-50"><div className="text-slate-500 text-xs">Check-out</div><div className="font-medium">{hotel.policies.checkOut}</div></div>
              <div className="p-3 rounded-lg bg-slate-50"><div className="text-slate-500 text-xs">Cancellation</div><div className="font-medium">{hotel.policies.cancellation}</div></div>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-lg mb-4">Guest reviews</h2>
            {reviews.length === 0 ? <p className="text-slate-500 text-sm">No reviews yet.</p> : (
              <div className="space-y-4">
                {reviews.map(r => (
                  <Card key={r.id} className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2"><Stars value={r.rating} />{r.verified && <Badge tone="green">Verified stay</Badge>}</div>
                      <span className="text-xs text-slate-500">{r.createdAt.slice(0,10)}</span>
                    </div>
                    <p className="mt-2 text-slate-700">{r.comment}</p>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sticky booking panel */}
        <aside className="lg:sticky lg:top-20 self-start">
          <Card className="p-5">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold">{formatMoney(hotel.priceFrom, currency, info.symbol, info.rate)}</span>
              <span className="text-sm text-slate-500">{t('perNight')}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-slate-500">Check-in</label>
                <Input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
              </div>
              <div>
                <label className="text-xs text-slate-500">Check-out</label>
                <Input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-slate-500">Guests</label>
                <Input type="number" min={1} max={10} value={guests} onChange={e => setGuests(+e.target.value)} />
              </div>
            </div>
            <div className="mt-3 text-sm text-slate-600">{nights} night{nights>1?'s':''}</div>
            <Link to={`/hotels/${hotel.slug}/rooms?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}><Button className="w-full mt-4">{t('bookNow')}</Button></Link>
          </Card>
        </aside>
      </div>

      {/* Rooms list */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="font-display text-2xl font-bold mb-5">Available rooms</h2>
        <div className="space-y-4">
          {rooms.map(r => (
            <Card key={r.id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <img src={r.images[0]} alt={r.name} className="md:col-span-3 w-full h-40 md:h-32 object-cover rounded-lg" />
              <div className="md:col-span-5">
                <div className="font-semibold text-slate-900">{r.name}</div>
                <div className="text-sm text-slate-600 capitalize">{r.type} · {r.bedCount} {r.bedType} · {r.sizeSqm}m² · up to {r.maxGuests} guests</div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {r.breakfastIncluded && <Badge tone="green">Breakfast</Badge>}
                  {r.freeCancellation && <Badge tone="blue">Free cancellation</Badge>}
                  {r.inventory <= 2 && <Badge tone="amber">Only {r.inventory} left</Badge>}
                </div>
              </div>
              <div className="md:col-span-2 text-start md:text-end">
                <div className="text-xl font-bold">{formatMoney(r.price, currency, info.symbol, info.rate)}</div>
                <div className="text-xs text-slate-500">{t('perNight')}</div>
              </div>
              <div className="md:col-span-2">
                <Button className="w-full" disabled={r.inventory === 0} onClick={() => startBooking(r)}>{r.inventory === 0 ? 'Sold out' : 'Select'}</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
