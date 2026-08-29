import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, CalendarCheck, CalendarX, Heart } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Booking, Favorite } from '../../types';
import { formatMoney } from '../../lib/utils';

export default function Overview() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { info, currency } = useCurrency();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [favs, setFavs] = useState<Favorite[]>([]);
  useEffect(() => {
    if (!user) return;
    dataProvider.bookings.listByUser(user.id).then(setBookings);
    dataProvider.favorites.listByUser(user.id).then(setFavs);
  }, [user]);
  const total = bookings.length;
  const upcoming = bookings.filter(b => b.status === 'confirmed').length;
  const completed = bookings.filter(b => b.status === 'completed').length;
  const cancelled = bookings.filter(b => b.status === 'cancelled').length;
  const stats = [
    { label: 'Total bookings', value: total, icon: Calendar, tone: 'brand' },
    { label: 'Upcoming', value: upcoming, icon: CalendarCheck, tone: 'emerald' },
    { label: 'Completed', value: completed, icon: CalendarCheck, tone: 'slate' },
    { label: 'Favorites', value: favs.length, icon: Heart, tone: 'rose' }
  ];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Welcome, {user?.fullName.split(' ')[0]}</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(s => (
          <Card key={s.label} className="p-5">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.tone==='brand'?'bg-brand-50 text-brand-600':s.tone==='emerald'?'bg-emerald-50 text-emerald-600':s.tone==='rose'?'bg-rose-50 text-rose-600':'bg-slate-100 text-slate-600'}`}><s.icon className="w-5 h-5" /></div>
            <div className="mt-3 text-2xl font-bold">{s.value}</div>
            <div className="text-sm text-slate-500">{s.label}</div>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h2 className="font-semibold mb-3">Recent bookings</h2>
        {bookings.length === 0 ? <p className="text-sm text-slate-500">No bookings yet.</p> : (
          <div className="divide-y divide-slate-100">
            {bookings.slice(0,5).map(b => (
              <div key={b.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{b.guestName}</div>
                  <div className="text-xs text-slate-500">{b.checkIn} → {b.checkOut} · {b.nights} nights</div>
                </div>
                <div className="text-end">
                  <div className="font-semibold">{formatMoney(b.total, currency, info.symbol, info.rate)}</div>
                  <div className="text-xs capitalize text-slate-500">{b.status}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
