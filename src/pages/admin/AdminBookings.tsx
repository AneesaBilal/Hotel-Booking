import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useCurrency } from '../../contexts/CurrencyContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Booking, Hotel } from '../../types';
import { formatMoney } from '../../lib/utils';

export default function AdminBookings() {
  const { info, currency } = useCurrency();
  const [rows, setRows] = useState<(Booking & { hotel?: Hotel })[]>([]);
  const [q, setQ] = useState('');
  useEffect(() => {
    (async () => {
      const bs = await dataProvider.bookings.all();
      const out = await Promise.all(bs.map(async b => ({ ...b, hotel: await dataProvider.hotels.getById(b.hotelId) })));
      setRows(out.sort((a,b) => b.createdAt.localeCompare(a.createdAt)));
    })();
  }, []);
  const filtered = rows.filter(r => r.id.includes(q) || r.guestName.toLowerCase().includes(q.toLowerCase()) || r.guestEmail.toLowerCase().includes(q.toLowerCase()));
  const cancel = async (id: string) => {
    if (!confirm('Cancel this booking?')) return;
    await dataProvider.bookings.cancel(id);
    setRows(rs => rs.map(r => r.id === id ? { ...r, status: 'cancelled', paymentStatus: 'refunded' } : r));
  };
  const tone = (s: string) => s === 'confirmed' ? 'green' : s === 'completed' ? 'blue' : s === 'cancelled' ? 'rose' : 'amber';
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Bookings</h1>
        <div className="w-64"><Input placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} /></div>
      </div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600"><tr><th className="text-start p-3">Ref</th><th className="text-start p-3">Hotel</th><th className="text-start p-3">Guest</th><th className="text-start p-3">Dates</th><th className="text-end p-3">Total</th><th className="text-start p-3">Status</th><th className="p-3"></th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(b => (
                <tr key={b.id}>
                  <td className="p-3 font-mono text-xs">{b.id}</td>
                  <td className="p-3">{b.hotel?.name}</td>
                  <td className="p-3">{b.guestName}<div className="text-xs text-slate-500">{b.guestEmail}</div></td>
                  <td className="p-3 text-slate-600">{b.checkIn} → {b.checkOut}</td>
                  <td className="p-3 text-end font-semibold">{formatMoney(b.total, currency, info.symbol, info.rate)}</td>
                  <td className="p-3"><Badge tone={tone(b.status) as any}>{b.status}</Badge></td>
                  <td className="p-3 text-end">{b.status === 'confirmed' && <Button size="sm" variant="danger" onClick={() => cancel(b.id)}>Cancel</Button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
