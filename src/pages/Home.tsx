import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, MapPin, Calendar, Users, Heart, Star, Shield, CreditCard, BadgeCheck, Headphones, ArrowRight, Sparkles, Quote } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Stars } from '../components/ui/Stars';
import { dataProvider } from '../lib/dataProvider';
import { useCurrency } from '../contexts/CurrencyContext';
import { useAuth } from '../contexts/AuthContext';
import type { Hotel, Destination, Review } from '../types';
import { formatMoney } from '../lib/utils';

export default function Home() {
  const { t } = useTranslation();
  const { info, currency } = useCurrency();
  const { user } = useAuth();
  const nav = useNavigate();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [dests, setDests] = useState<Destination[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [dest, setDest] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle'|'ok'|'err'>('idle');

  useEffect(() => {
    (async () => {
      const all = await dataProvider.hotels.list();
      setHotels(all.filter(h => h.featured).slice(0, 8));
      setDests(await dataProvider.destinations.list());
      setReviews((await dataProvider.reviews.all()).slice(0, 3));
    })();
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (dest) params.set('city', dest);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', String(guests));
    nav('/hotels?' + params.toString());
  };

  const toggleFav = async (hotelId: string) => {
    if (!user) { nav('/login'); return; }
    const has = await dataProvider.favorites.has(user.id, hotelId);
    if (has) await dataProvider.favorites.remove(user.id, hotelId);
    else await dataProvider.favorites.add(user.id, hotelId);
  };

  const subscribe = async () => {
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) { setSubStatus('err'); return; }
    const { put } = await import('../lib/db');
    await put('newsletters', { id: 'nl_' + Date.now(), email, createdAt: new Date().toISOString() });
    setSubStatus('ok'); setEmail('');
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative h-[640px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="max-w-2xl text-white">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-medium mb-5">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" /> Trusted by 2M+ travelers
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">{t('hero.title')}</h1>
            <p className="mt-4 text-lg text-slate-200 max-w-xl">{t('hero.subtitle')}</p>
          </div>

          {/* Search widget */}
          <Card className="mt-10 p-2 sm:p-3 max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
              <div className="md:col-span-4 relative">
                <MapPin className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input placeholder={t('search.destination')} value={dest} onChange={e => setDest(e.target.value)} className="ps-9" />
              </div>
              <div className="md:col-span-2 relative">
                <Calendar className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} className="ps-9" />
              </div>
              <div className="md:col-span-2 relative">
                <Calendar className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} className="ps-9" />
              </div>
              <div className="md:col-span-2 relative">
                <Users className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input type="number" min={1} max={10} value={guests} onChange={e => setGuests(+e.target.value)} className="ps-9" />
              </div>
              <div className="md:col-span-2">
                <Button onClick={handleSearch} className="w-full h-full"><Search className="w-4 h-4" />{t('search.button')}</Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-slate-900">{t('featured.title')}</h2>
            <p className="text-slate-600 mt-1">{t('featured.subtitle')}</p>
          </div>
          <Link to="/hotels" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">View all <ArrowRight className="w-4 h-4" /></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotels.map(h => (
            <Card key={h.id} className="group overflow-hidden hover:shadow-lg transition">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={h.images[0]} alt={h.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <button onClick={() => toggleFav(h.id)} className="absolute top-3 end-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white" aria-label="Favorite">
                  <Heart className="w-4 h-4 text-slate-700" />
                </button>
                <span className="absolute top-3 start-3 px-2 py-1 rounded-md bg-white/90 backdrop-blur text-xs font-semibold text-slate-800 capitalize">{h.category}</span>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1 text-xs text-slate-500 mb-1"><MapPin className="w-3 h-3" />{h.city}, {h.country}</div>
                <Link to={`/hotels/${h.slug}`} className="font-semibold text-slate-900 hover:text-brand-600 line-clamp-1">{h.name}</Link>
                <div className="flex items-center gap-1 mt-1"><Stars value={h.rating} /><span className="text-xs text-slate-600">{h.rating} ({h.reviewCount})</span></div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <div className="text-xs text-slate-500">{t('from')}</div>
                    <div className="text-lg font-bold text-slate-900">{formatMoney(h.priceFrom, currency, info.symbol, info.rate)}<span className="text-xs font-normal text-slate-500 ms-1">{t('perNight')}</span></div>
                  </div>
                  <Link to={`/hotels/${h.slug}`}><Button size="sm">{t('viewDetails')}</Button></Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-8">{t('destinations.title')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {dests.map(d => (
              <Link key={d.id} to={`/hotels?city=${encodeURIComponent(d.city)}`} className="group relative aspect-[3/4] rounded-2xl overflow-hidden">
                <img src={d.image} alt={d.city} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="font-semibold">{d.city}</div>
                  <div className="text-xs text-slate-200">{d.country} · {d.hotelCount} hotels</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-slate-900 mb-8">{t('offers.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[            { t:'Weekend escapes', s:'Save up to 25% on 2-night stays', c:'from-brand-600 to-brand-800', p:'25%' },
            { t:'Early bird',      s:'Book 30+ days ahead & save',      c:'from-emerald-600 to-emerald-800', p:'20%' },
            { t:'Luxury packages', s:'Spa + dining + suite upgrades',   c:'from-amber-600 to-amber-800', p:'15%' }
          ].map((o,i) => (
            <div key={i} className={`relative rounded-2xl p-8 text-white bg-gradient-to-br ${o.c} overflow-hidden`}>
              <div className="absolute -top-6 -end-6 w-32 h-32 rounded-full bg-white/10" />
              <div className="relative">
                <div className="text-4xl font-bold font-display">{o.p} OFF</div>
                <div className="mt-2 text-xl font-semibold">{o.t}</div>
                <div className="mt-1 text-sm text-white/80">{o.s}</div>
                <Link to="/hotels"><Button variant="outline" size="sm" className="mt-5 bg-white/10 border-white/30 text-white hover:bg-white/20">Explore</Button></Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-8 text-center">{t('why.title')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[              { i: BadgeCheck, t:'Verified properties' },
              { i: Shield,     t:'Secure booking' },
              { i: Star,       t:'Best price guarantee' },
              { i: Calendar,   t:'Flexible cancellation' },
              { i: Headphones, t:'24/7 support' },
              { i: CreditCard, t:'Trusted reviews' }
            ].map((f,i) => (
              <div key={i} className="bg-white rounded-xl p-5 text-center border border-slate-200">
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-3"><f.i className="w-5 h-5" /></div>
                <div className="text-sm font-medium text-slate-800">{f.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-slate-900 mb-8 text-center">{t('testimonials.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map(r => (
            <Card key={r.id} className="p-6">
              <Quote className="w-8 h-8 text-brand-200 mb-3" />
              <p className="text-slate-700">{r.comment}</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-semibold">★</div>
                <div>
                  <Stars value={r.rating} />
                  <div className="text-xs text-slate-500 mt-1">Verified guest</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-brand-900 p-8 md:p-12 text-white flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h3 className="font-display text-2xl md:text-3xl font-bold">{t('newsletter.title')}</h3>
            <p className="text-slate-300 mt-1">{t('newsletter.subtitle')}</p>
          </div>
          <div className="w-full md:w-auto flex gap-2">
            <Input type="email" placeholder={t('newsletter.placeholder')} value={email} onChange={e => setEmail(e.target.value)} className="bg-white/10 border-white/20 text-white placeholder:text-slate-300 md:w-72" />
            <Button onClick={subscribe}>{t('newsletter.button')}</Button>
          </div>
          {subStatus === 'ok' && <p className="text-emerald-300 text-sm w-full">{t('newsletter.success')}</p>}
          {subStatus === 'err' && <p className="text-rose-300 text-sm w-full">{t('newsletter.error')}</p>}
        </div>
      </section>
    </div>
  );
}
