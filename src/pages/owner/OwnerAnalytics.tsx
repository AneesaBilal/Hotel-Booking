import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Booking } from '../../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

export default function OwnerAnalytics() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const hs = (await dataProvider.hotels.all()).filter(h => h.ownerId === user.id);
      const out: Booking[] = [];
      for (const h of hs) out.push(...(await dataProvider.bookings.listByHotel(h.id)));
      setBookings(out);
    })();
  }, [user]);
  const byStatus = ['confirmed','completed','cancelled','pending'].map(s => ({ name: s, value: bookings.filter(b => b.status === s).length })).filter(x => x.value > 0);
  const trend = Array.from({ length: 7 }).map((_,i) => ({ d: `D${i+1}`, bookings: Math.round(bookings.length * (0.5 + Math.random())) }));
  const COLORS = ['#0c86ea','#10b981','#f43f5e','#f59e0b'];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="p-5">
          <h2 className="font-semibold mb-3">Bookings trend</h2>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={trend}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="d" stroke="#94a3b8" fontSize={12} /><YAxis stroke="#94a3b8" fontSize={12} /><Tooltip /><Line type="monotone" dataKey="bookings" stroke="#0c86ea" strokeWidth={2} dot={{ r: 3 }} /></LineChart></ResponsiveContainer></div>
        </Card>
        <Card className="p-5">
          <h2 className="font-semibold mb-3">Booking status</h2>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={byStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>{byStatus.map((_,i) => <Cell key={i} fill={COLORS[i%COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
        </Card>
      </div>
    </div>
  );
}
