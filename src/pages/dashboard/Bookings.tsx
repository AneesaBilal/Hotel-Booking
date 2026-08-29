import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Booking, Hotel } from '../../types';
import { formatMoney } from '../../lib/utils';

export default function Bookings() {
  const { user } = useAuth();
  const { info, currency } = useCurrency();
  const [bookings, setBookings] = useState<(Booking & { hotel?: Hotel })[]>([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const list = await dataProvider.bookings.listByUser(user.id);
      const withHotels = await Promise.all(list.map(async b => ({ ...b, hotel: await dataProvider.hotels.getById(b.hotelId) })));
      setBookings(withHotels);
    })();
  }, [user]);

  const cancel = async (id: string) => {
    if (!confirm('Cancel this booking?')) return;
    await dataProvider.bookings.cancel(id);
    setBookings(bs => bs.map(b => b.id === id ? { ...b, status: 'cancelled' as const, paymentStatus: 'refunded' as const } : b));
  };

  const tone = (s: string) => s === 'confirmed' ? 'green' : s === 'completed' ? 'blue' : s === 'cancelled' ? 'rose' : 'amber';

  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">My bookings</h1>
      {bookings.length === 0 ? <Card className="p-10 text-center text-slate-500">No bookings yet. <Link to="/hotels" className="text-brand-600 underline">Browse hotels</Link></Card> : (
        bookings.map(b => (
          <Card key={b.id} className="p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-slate-500">{b.id}</span>
                  <Badge tone={tone(b.status) as any}>{b.status}</Badge>
                </div>
                <div className="font-semibold mt-1">{b.hotel?.name}</div>
                <div className="text-sm text-slate-600">{b.checkIn} → {b.checkOut} · {b.nights} nights · {b.guests} guests</div>
              </div>
              <div className="text-end">
                <div className="text-lg font-bold">{formatMoney(b.total, currency, info.symbol, info.rate)}</div>
                <Link to={`/bookings/${b.id}`}><Button size="sm" variant="outline" className="mt-2">View</Button></Link>
                {(b.status === 'confirmed') && <Button size="sm" variant="danger" className="mt-2 ms-2" onClick={() => cancel(b.id)}>Cancel</Button>}
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
