import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, SlidersHorizontal, MapPin, Heart, Grid3x3, List, X } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Stars } from '../components/ui/Stars';
import { Skeleton } from '../components/ui/Skeleton';
import { dataProvider } from '../lib/dataProvider';
import { useCurrency } from '../contexts/CurrencyContext';
import { useAuth } from '../contexts/AuthContext';
import type { Hotel } from '../types';
import { formatMoney } from '../lib/utils';

const CATEGORIES = ['luxury','boutique','resort','business','budget'] as const;
const AMENITIES = ['Free WiFi','Pool','Spa','Gym','Restaurant','Bar','Parking','Beach Access'];

export default function Hotels() {
  const { t } = useTranslation();
  const { info, currency } = useCurrency();
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'grid'|'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const city = params.get('city') || '';
  const sort = params.get('sort') || 'recommended';
  const minPrice = +(params.get('minPrice') || 0);
  const maxPrice = +(params.get('maxPrice') || 2000);
  const categories = (params.get('categories') || '').split(',').filter(Boolean);
  const amenities = (params.get('amenities') || '').split(',').filter(Boolean);

  useEffect(() => {
    setLoading(true);
    dataProvider.hotels.search({ city, minPrice, maxPrice, categories, amenities, sort }).then(r => { setHotels(r); setLoading(false); });
  }, [city, sort, minPrice, maxPrice, categories.join(','), amenities.join(',')]);

  const set = (key: string, value: string) => {
    const p = new URLSearchParams(params);
    if (value) p.set(key, value); else p.delete(key);
    setParams(p);
  };
  const toggleArr = (key: string, v: string) => {
    const cur = (params.get(key) || '').split(',').filter(Boolean);
    const next = cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v];
    set(key, next.join(','));
  };
  const reset = () => setParams(new URLSearchParams());

  const toggleFav = async (id: string) => {
    if (!user) return;
    const has = await dataProvider.favorites.has(user.id, id);
    if (has) await dataProvider.favorites.remove(user.id, id); else await dataProvider.favorites.add(user.id, id);
    setHotels(h => [...h]);
  };

  const content = useMemo(() => {
    if (loading) return Array.from({ length: 8 }).map((_,i) => <Card key={i}><Skeleton className="aspect-[4/3]" /><div className="p-4 space-y-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-3 w-1/2" /></div></Card>);
    if (hotels.length === 0) return <div className="col-span-full text-center py-20 text-slate-500">No hotels match your filters. <button onClick={reset} className="text-brand-600 underline ms-1">Reset</button></div>;
    return hotels.map(h => (
      <Card key={h.id} className={`group overflow-hidden hover:shadow-lg transition ${view === 'list' ? 'flex' : ''}`}>
        <div className={`relative overflow-hidden ${view === 'list' ? 'w-72 shrink-0' : 'aspect-[4/3]'}`}>
          <img src={h.images[0]} alt={h.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          <button onClick={() => toggleFav(h.id)} className="absolute top-3 end-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center"><Heart className="w-4 h-4" /></button>
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="w-3 h-3" />{h.city}, {h.country}</div>
          <Link to={`/hotels/${h.slug}`} className="font-semibold text-slate-900 hover:text-brand-600 mt-1">{h.name}</Link>
          <div className="flex items-center gap-1 mt-1"><Stars value={h.rating} /><span className="text-xs text-slate-600">{h.rating} ({h.reviewCount})</span></div>
          <p className="text-sm text-slate-600 mt-2 line-clamp-2">{h.description}</p>
          <div className="mt-auto pt-3 flex items-end justify-between">
            <div>
              <div className="text-xs text-slate-500">{t('from')}</div>
              <div className="text-lg font-bold">{formatMoney(h.priceFrom, currency, info.symbol, info.rate)}<span className="text-xs font-normal text-slate-500 ms-1">{t('perNight')}</span></div>
            </div>
            <Link to={`/hotels/${h.slug}`}><Button size="sm">{t('viewDetails')}</Button></Link>
          </div>
        </div>
      </Card>
    ));
  }, [hotels, loading, view, currency, info, user]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900">{t('nav.hotels')}{city && ` — ${city}`}</h1>
          <p className="text-slate-600 text-sm mt-1">{hotels.length} {t('results')}</p>
        </div>
        <div className="flex items-center gap-2">
          <select value={sort} onChange={e => set('sort', e.target.value)} className="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white">
            <option value="recommended">{t('sort.recommended')}</option>
            <option value="priceAsc">{t('sort.priceAsc')}</option>
            <option value="priceDesc">{t('sort.priceDesc')}</option>
            <option value="rating">{t('sort.rating')}</option>
            <option value="reviews">{t('sort.reviews')}</option>
          </select>
          <div className="hidden sm:flex border border-slate-300 rounded-lg overflow-hidden">
            <button onClick={() => setView('grid')} className={`p-2 ${view==='grid'?'bg-slate-100':''}`}><Grid3x3 className="w-4 h-4" /></button>
            <button onClick={() => setView('list')} className={`p-2 ${view==='list'?'bg-slate-100':''}`}><List className="w-4 h-4" /></button>
          </div>
          <Button variant="outline" onClick={() => setFiltersOpen(true)}><SlidersHorizontal className="w-4 h-4" />{t('filters')}</Button>
        </div>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-4 gap-6 ${view==='list'?'':'lg:grid-cols-4'}`}>
        <aside className="hidden lg:block space-y-5">
          <FilterPanel city={city} set={set} minPrice={minPrice} maxPrice={maxPrice} categories={categories} amenities={amenities} toggleArr={toggleArr} reset={reset} t={t} />
        </aside>
        <div className="lg:col-span-3">
          <div className={view === 'list' ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'}>{content}</div>
        </div>
      </div>

      {/* Mobile filters drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 end-0 w-full max-w-sm bg-white p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">{t('filters')}</h3>
              <button onClick={() => setFiltersOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <FilterPanel city={city} set={set} minPrice={minPrice} maxPrice={maxPrice} categories={categories} amenities={amenities} toggleArr={toggleArr} reset={reset} t={t} />
          </div>
        </div>
      )}
    </div>
  );
}

function FilterPanel({ city, set, minPrice, maxPrice, categories, amenities, toggleArr, reset, t }: any) {
  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1 block">{t('search.destination')}</label>
        <div className="relative">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input value={city} onChange={(e: any) => set('city', e.target.value)} placeholder="Paris, Tokyo..." className="ps-9" />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-2 block">Price (USD)</label>
        <div className="flex gap-2">
          <Input type="number" value={minPrice} onChange={(e: any) => set('minPrice', e.target.value)} placeholder="Min" />
          <Input type="number" value={maxPrice} onChange={(e: any) => set('maxPrice', e.target.value)} placeholder="Max" />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-2 block">Category</label>
        <div className="space-y-1.5">
          {CATEGORIES.map(c => (
            <label key={c} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={categories.includes(c)} onChange={() => toggleArr('categories', c)} />
              <span className="capitalize">{c}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700 mb-2 block">Amenities</label>
        <div className="space-y-1.5">
          {AMENITIES.map(a => (
            <label key={a} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={amenities.includes(a)} onChange={() => toggleArr('amenities', a)} />
              <span>{a}</span>
            </label>
          ))}
        </div>
      </div>
      <Button variant="outline" className="w-full" onClick={reset}>{t('reset')}</Button>
    </div>
  );
}
