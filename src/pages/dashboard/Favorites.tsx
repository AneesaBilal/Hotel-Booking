import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Stars } from '../../components/ui/Stars';
import { useAuth } from '../../contexts/AuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Hotel } from '../../types';
import { formatMoney } from '../../lib/utils';

export default function Favorites() {
  const { user } = useAuth();
  const { info, currency } = useCurrency();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const favs = await dataProvider.favorites.listByUser(user.id);
      const hs: Hotel[] = [];
      for (const f of favs) { const h = await dataProvider.hotels.getById(f.hotelId); if (h) hs.push(h); }
      setHotels(hs);
    })();
  }, [user]);

  const remove = async (id: string) => {
    if (!user) return;
    await dataProvider.favorites.remove(user.id, id);
    setHotels(hs => hs.filter(h => h.id !== id));
  };

  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">Favorites</h1>
      {hotels.length === 0 ? <Card className="p-10 text-center text-slate-500"><Heart className="w-8 h-8 mx-auto mb-2 text-slate-300" />No favorites yet. <Link to="/hotels" className="text-brand-600 underline">Explore hotels</Link></Card> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hotels.map(h => (
            <Card key={h.id} className="overflow-hidden">
              <img src={h.images[0]} alt="" className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="w-3 h-3" />{h.city}, {h.country}</div>
                <Link to={`/hotels/${h.slug}`} className="font-semibold hover:text-brand-600">{h.name}</Link>
                <div className="flex items-center gap-1 mt-1"><Stars value={h.rating} /><span className="text-xs text-slate-600">{h.rating}</span></div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-bold">{formatMoney(h.priceFrom, currency, info.symbol, info.rate)}<span className="text-xs font-normal text-slate-500 ms-1">/ night</span></div>
                  <Button size="sm" variant="outline" onClick={() => remove(h.id)}>Remove</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
