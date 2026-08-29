import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { useAuth } from '../../contexts/AuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Booking, Hotel } from '../../types';
import { formatMoney } from '../../lib/utils';

export default function OwnerBookings() {
  const { user } = useAuth();
  const { info, currency } = useCurrency();
  const [rows, setRows] = useState<(Booking & { hotel?: Hotel })[]>([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const hs = (await dataProvider.hotels.all()).filter(h => h.ownerId === user.id);
      const out: any[] = [];
      for (const h of hs) {
        const bs = await dataProvider.bookings.listByHotel(h.id);
        for (const b of bs) out.push({ ...b, hotel: h });
      }
      setRows(out.sort((a,b) => b.createdAt.localeCompare(a.createdAt)));
    })();
  }, [user]);
  const tone = (s: string) => s === 'confirmed' ? 'green' : s === 'completed' ? 'blue' : s === 'cancelled' ? 'rose' : 'amber';
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">Bookings</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600"><tr><th className="text-start p-3">Ref</th><th className="text-start p-3">Hotel</th><th className="text-start p-3">Guest</th><th className="text-start p-3">Dates</th><th className="text-end p-3">Total</th><th className="text-start p-3">Status</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map(b => (
                <tr key={b.id}>
                  <td className="p-3 font-mono text-xs">{b.id}</td>
                  <td className="p-3">{b.hotel?.name}</td>
                  <td className="p-3">{b.guestName}</td>
                  <td className="p-3 text-slate-600">{b.checkIn} → {b.checkOut}</td>
                  <td className="p-3 text-end font-semibold">{formatMoney(b.total, currency, info.symbol, info.rate)}</td>
                  <td className="p-3"><Badge tone={tone(b.status) as any}>{b.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
