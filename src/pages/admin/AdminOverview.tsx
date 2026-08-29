import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useCurrency } from '../../contexts/CurrencyContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Hotel, User, Booking } from '../../types';
import { formatMoney } from '../../lib/utils';
import { Hotel as HotelIcon, Users, Calendar, DollarSign } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function AdminOverview() {
  const { info, currency } = useCurrency();
  const [stats, setStats] = useState({ hotels: 0, users: 0, bookings: 0, revenue: 0 });
  const [chart, setChart] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const hs = await dataProvider.hotels.all();
      const us = await dataProvider.users.all();
      const bs = await dataProvider.bookings.all();
      const revenue = bs.filter(b => b.status !== 'cancelled').reduce((s,b) => s + b.total, 0);
      setStats({ hotels: hs.length, users: us.length, bookings: bs.length, revenue });
      setChart(Array.from({ length: 12 }).map((_,i) => ({ m: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i], bookings: Math.round(bs.length * (0.5 + Math.random()) / 2) })));
    })();
  }, []);
  const items = [
    { label: 'Hotels', value: stats.hotels, icon: HotelIcon, tone: 'bg-brand-50 text-brand-600' },
    { label: 'Users', value: stats.users, icon: Users, tone: 'bg-emerald-50 text-emerald-600' },
    { label: 'Bookings', value: stats.bookings, icon: Calendar, tone: 'bg-amber-50 text-amber-600' },
    { label: 'Revenue', value: formatMoney(stats.revenue, currency, info.symbol, info.rate), icon: DollarSign, tone: 'bg-rose-50 text-rose-600' }
  ];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Admin overview</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map(s => (
          <Card key={s.label} className="p-5">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.tone}`}><s.icon className="w-5 h-5" /></div>
            <div className="mt-3 text-2xl font-bold">{s.value}</div>
            <div className="text-sm text-slate-500">{s.label}</div>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h2 className="font-semibold mb-3">Bookings trend</h2>
        <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chart}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0c86ea" stopOpacity={0.4} /><stop offset="100%" stopColor="#0c86ea" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="m" stroke="#94a3b8" fontSize={12} /><YAxis stroke="#94a3b8" fontSize={12} /><Tooltip /><Area type="monotone" dataKey="bookings" stroke="#0c86ea" fill="url(#g)" strokeWidth={2} /></AreaChart></ResponsiveContainer></div>
      </Card>
    </div>
  );
}
