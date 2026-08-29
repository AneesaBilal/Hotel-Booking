import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Hotel, Booking, Review } from '../../types';
import { formatMoney } from '../../lib/utils';
import { BarChart3, DollarSign, Bed, Star } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function OwnerOverview() {
  const { user } = useAuth();
  const { info, currency } = useCurrency();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const hs = (await dataProvider.hotels.all()).filter(h => h.ownerId === user.id);
      setHotels(hs);
      const bs: Booking[] = [];
      for (const h of hs) bs.push(...(await dataProvider.bookings.listByHotel(h.id)));
      setBookings(bs);
      const rs: Review[] = [];
      for (const h of hs) rs.push(...(await dataProvider.reviews.listByHotel(h.id)));
      setReviews(rs);
    })();
  }, [user]);

  const revenue = bookings.filter(b => b.status !== 'cancelled').reduce((s,b) => s + b.total, 0);
  const avgRating = reviews.length ? (reviews.reduce((s,r) => s + r.rating, 0) / reviews.length) : 0;
  const chart = Array.from({ length: 6 }).map((_,i) => ({ m: ['Jan','Feb','Mar','Apr','May','Jun'][i], revenue: Math.round(revenue * (0.5 + Math.random() * 0.8) / 6) }));

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Owner dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-5"><div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center"><DollarSign className="w-5 h-5" /></div><div className="mt-3 text-2xl font-bold">{formatMoney(revenue, currency, info.symbol, info.rate)}</div><div className="text-sm text-slate-500">Revenue</div></Card>
        <Card className="p-5"><div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><BarChart3 className="w-5 h-5" /></div><div className="mt-3 text-2xl font-bold">{bookings.length}</div><div className="text-sm text-slate-500">Bookings</div></Card>
        <Card className="p-5"><div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center"><Bed className="w-5 h-5" /></div><div className="mt-3 text-2xl font-bold">{hotels.length}</div><div className="text-sm text-slate-500">Hotels</div></Card>
        <Card className="p-5"><div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center"><Star className="w-5 h-5" /></div><div className="mt-3 text-2xl font-bold">{avgRating.toFixed(1)}</div><div className="text-sm text-slate-500">Avg rating</div></Card>
      </div>
      <Card className="p-5">
        <h2 className="font-semibold mb-3">Revenue trend</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="m" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Bar dataKey="revenue" fill="#0c86ea" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
