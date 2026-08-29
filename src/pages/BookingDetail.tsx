import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { dataProvider } from '../lib/dataProvider';
import type { Booking, Hotel, Room } from '../types';
import { formatMoney } from '../lib/utils';
import { Printer } from 'lucide-react';

export default function BookingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { info, currency } = useCurrency();
  const [b, setB] = useState<Booking | null>(null);
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  useEffect(() => {
    (async () => {
      if (!id) return;
      const bk = await dataProvider.bookings.getById(id);
      if (!bk) return;
      setB(bk);
      setHotel((await dataProvider.hotels.getById(bk.hotelId)) || null);
      setRoom((await dataProvider.rooms.getById(bk.roomId)) || null);
    })();
  }, [id]);
  if (!b) return <div className="max-w-3xl mx-auto px-4 py-20 text-center">Loading...</div>;
  if (user && b.userId !== user.id && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  const tone = b.status === 'confirmed' ? 'green' : b.status === 'completed' ? 'blue' : b.status === 'cancelled' ? 'rose' : 'amber';
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="font-display text-2xl font-bold">Booking {b.id}</h1>
          <Badge tone={tone as any}>{b.status}</Badge>
        </div>
        <Button variant="outline" onClick={() => window.print()}><Printer className="w-4 h-4" />Print</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card className="p-5">
          <h3 className="font-semibold mb-3">Hotel</h3>
          {hotel && <img src={hotel.images[0]} alt="" className="w-full h-32 object-cover rounded-lg mb-3" />}
          <div className="font-semibold">{hotel?.name}</div>
          <div className="text-sm text-slate-600">{hotel?.address}, {hotel?.city}</div>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold mb-3">Stay</h3>
          <div className="text-sm space-y-1">
            <div>Check-in: <span className="font-medium">{b.checkIn}</span></div>
            <div>Check-out: <span className="font-medium">{b.checkOut}</span></div>
            <div>Nights: <span className="font-medium">{b.nights}</span></div>
            <div>Guests: <span className="font-medium">{b.guests}</span></div>
            <div>Rooms: <span className="font-medium">{b.rooms}</span></div>
            <div>Room: <span className="font-medium">{room?.name}</span></div>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold mb-3">Guest</h3>
          <div className="text-sm space-y-1">
            <div>{b.guestName}</div>
            <div>{b.guestEmail}</div>
            <div>{b.guestPhone}</div>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold mb-3">Payment</h3>
          <div className="text-sm space-y-1">
            <div>Subtotal: <span className="font-medium">{formatMoney(b.subtotal, currency, info.symbol, info.rate)}</span></div>
            <div>Tax: <span className="font-medium">{formatMoney(b.tax, currency, info.symbol, info.rate)}</span></div>
            <div>Fee: <span className="font-medium">{formatMoney(b.fee, currency, info.symbol, info.rate)}</span></div>
            <div className="pt-2 border-t font-bold">Total: {formatMoney(b.total, currency, info.symbol, info.rate)}</div>
            <div className="text-xs text-slate-500 mt-1">Payment: {b.paymentMethod === 'demo_card' ? 'Demo card' : 'Pay at hotel'} · {b.paymentStatus}</div>
          </div>
        </Card>
      </div>
      <div className="mt-5 flex gap-2">
        <Link to="/dashboard/bookings"><Button variant="outline">Back to bookings</Button></Link>
        {b.status === 'confirmed' && <Button variant="danger" onClick={async () => { await dataProvider.bookings.cancel(b.id); location.reload(); }}>Cancel booking</Button>}
      </div>
    </div>
  );
}
