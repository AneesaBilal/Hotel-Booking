import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, CreditCard, Hotel as HotelIcon, Calendar, Users, ArrowRight, ArrowLeft, PartyPopper } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { dataProvider } from '../lib/dataProvider';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/CurrencyContext';
import type { Hotel, Room, Booking } from '../types';
import { formatMoney, nightsBetween } from '../lib/utils';
import { TAX_RATE, SERVICE_FEE_RATE } from '../config/pricing';

const STEPS = ['stay','room','guest','payment','confirm'];

export default function BookingPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { info, currency } = useCurrency();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [checkIn, setCheckIn] = useState(params.get('checkIn') || '');
  const [checkOut, setCheckOut] = useState(params.get('checkOut') || '');
  const [guests, setGuests] = useState(+(params.get('guests') || 2));
  const [roomCount, setRoomCount] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState(params.get('roomId') || '');
  const [name, setName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [requests, setRequests] = useState('');
  const [payment, setPayment] = useState<'demo_card' | 'pay_at_hotel'>('demo_card');
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [booking, setBooking] = useState<Booking | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    (async () => {
      const hId = params.get('hotelId');
      const rId = params.get('roomId');
      if (!hId) return;
      const h = await dataProvider.hotels.getById(hId);
      if (!h) return;
      setHotel(h);
      const rs = await dataProvider.rooms.listByHotel(hId);
      setRooms(rs);
      if (rId) { setSelectedRoomId(rId); setRoom(rs.find(x => x.id === rId) || null); }
    })();
  }, [params]);

  useEffect(() => { setRoom(rooms.find(r => r.id === selectedRoomId) || null); }, [selectedRoomId, rooms]);

  const nights = useMemo(() => checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0, [checkIn, checkOut]);
  const subtotal = room ? room.price * nights * roomCount : 0;
  const tax = +(subtotal * TAX_RATE).toFixed(2);
  const fee = +(subtotal * SERVICE_FEE_RATE).toFixed(2);
  const discountAmt = +(subtotal * discount / 100).toFixed(2);
  const total = +(subtotal + tax + fee - discountAmt).toFixed(2);

  const applyCoupon = async () => {
    const c = await dataProvider.coupons.validate(coupon);
    if (!c) { setCouponMsg('Invalid code'); setDiscount(0); return; }
    setDiscount(c.percent); setCouponMsg(`Applied: ${c.percent}% off`);
  };

  const next = () => {
    setErr('');
    if (step === 0 && (!checkIn || !checkOut || nights < 1)) { setErr('Please select valid dates'); return; }
    if (step === 1 && !room) { setErr('Please select a room'); return; }
    if (step === 2 && (!name || !email)) { setErr('Please fill in your details'); return; }
    setStep(s => s + 1);
  };

  const submit = async () => {
    if (!user) { nav('/login'); return; }
    if (!hotel || !room) return;
    setSubmitting(true);
    try {
      const b = await dataProvider.bookings.create({
        userId: user.id, hotelId: hotel.id, roomId: room.id,
        checkIn, checkOut, guests, rooms: roomCount,
        guestName: name, guestEmail: email, guestPhone: phone,
        specialRequests: requests, paymentMethod: payment
      });
      setBooking(b);
      setStep(4);
    } catch (e: any) { setErr(e.message); }
    setSubmitting(false);
  };

  if (!hotel) return <div className="max-w-3xl mx-auto px-4 py-20 text-center">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-8">
        {STEPS.map((s,i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold ${i <= step ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
              {i < step ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < step ? 'bg-brand-600' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {step === 0 && (
            <Card className="p-6">
              <h2 className="font-display text-2xl font-bold mb-4">{t('booking.stay')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="text-sm font-medium">Check-in</label><Input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} /></div>
                <div><label className="text-sm font-medium">Check-out</label><Input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} /></div>
                <div><label className="text-sm font-medium">Guests</label><Input type="number" min={1} max={10} value={guests} onChange={e => setGuests(+e.target.value)} /></div>
                <div><label className="text-sm font-medium">Rooms</label><Input type="number" min={1} max={5} value={roomCount} onChange={e => setRoomCount(+e.target.value)} /></div>
              </div>
              {err && <p className="mt-3 text-sm text-rose-600">{err}</p>}
            </Card>
          )}

          {step === 1 && (
            <Card className="p-6">
              <h2 className="font-display text-2xl font-bold mb-4">{t('booking.room')}</h2>
              <div className="space-y-3">
                {rooms.map(r => (
                  <label key={r.id} className={`flex gap-4 p-3 rounded-xl border cursor-pointer ${selectedRoomId === r.id ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-slate-300'}`}>
                    <input type="radio" name="room" checked={selectedRoomId === r.id} onChange={() => setSelectedRoomId(r.id)} className="mt-4" />
                    <img src={r.images[0]} alt="" className="w-28 h-20 object-cover rounded-lg" />
                    <div className="flex-1">
                      <div className="font-semibold">{r.name}</div>
                      <div className="text-sm text-slate-600 capitalize">{r.type} · {r.bedCount} {r.bedType} · {r.sizeSqm}m²</div>
                      <div className="text-sm text-slate-600">Up to {r.maxGuests} guests · {r.inventory} available</div>
                    </div>
                    <div className="text-end">
                      <div className="font-bold">{formatMoney(r.price, currency, info.symbol, info.rate)}</div>
                      <div className="text-xs text-slate-500">{t('perNight')}</div>
                    </div>
                  </label>
                ))}
              </div>
              {err && <p className="mt-3 text-sm text-rose-600">{err}</p>}
            </Card>
          )}

          {step === 2 && (
            <Card className="p-6">
              <h2 className="font-display text-2xl font-bold mb-4">{t('booking.guest')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><label className="text-sm font-medium">Full name</label><Input value={name} onChange={e => setName(e.target.value)} /></div>
                <div><label className="text-sm font-medium">Email</label><Input type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div><label className="text-sm font-medium">Phone</label><Input value={phone} onChange={e => setPhone(e.target.value)} /></div>
                <div className="sm:col-span-2"><label className="text-sm font-medium">Special requests</label><textarea rows={3} value={requests} onChange={e => setRequests(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg" /></div>
              </div>
              {err && <p className="mt-3 text-sm text-rose-600">{err}</p>}
            </Card>
          )}

          {step === 3 && (
            <Card className="p-6">
              <h2 className="font-display text-2xl font-bold mb-4">{t('booking.payment')}</h2>
              <div className="space-y-3">
                <label className={`flex gap-3 p-4 rounded-xl border cursor-pointer ${payment==='demo_card'?'border-brand-500 bg-brand-50':'border-slate-200'}`}>
                  <input type="radio" checked={payment==='demo_card'} onChange={() => setPayment('demo_card')} />
                  <CreditCard className="w-5 h-5 text-brand-600" />
                  <div><div className="font-medium">Demo card</div><div className="text-xs text-slate-500">No real charge — demo only</div></div>
                </label>
                <label className={`flex gap-3 p-4 rounded-xl border cursor-pointer ${payment==='pay_at_hotel'?'border-brand-500 bg-brand-50':'border-slate-200'}`}>
                  <input type="radio" checked={payment==='pay_at_hotel'} onChange={() => setPayment('pay_at_hotel')} />
                  <HotelIcon className="w-5 h-5 text-brand-600" />
                  <div><div className="font-medium">Pay at hotel</div><div className="text-xs text-slate-500">Pay when you arrive</div></div>
                </label>
              </div>
              <div className="mt-5">
                <label className="text-sm font-medium">Coupon code</label>
                <div className="flex gap-2 mt-1">
                  <Input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="WELCOME10" />
                  <Button variant="outline" onClick={applyCoupon}>Apply</Button>
                </div>
                {couponMsg && <p className={`mt-1 text-xs ${couponMsg.startsWith('Applied')?'text-emerald-600':'text-rose-600'}`}>{couponMsg}</p>}
              </div>
              {err && <p className="mt-3 text-sm text-rose-600">{err}</p>}
            </Card>
          )}

          {step === 4 && booking && (
            <Card className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto"><PartyPopper className="w-8 h-8" /></div>
              <h2 className="font-display text-3xl font-bold mt-4">{t('booking.success')}</h2>
              <p className="text-slate-600 mt-2">Reference: <span className="font-mono font-semibold">{booking.id}</span></p>
              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                <Link to={`/bookings/${booking.id}`}><Button>View booking</Button></Link>
                <Link to="/dashboard"><Button variant="outline">My bookings</Button></Link>
                <Link to="/"><Button variant="ghost">Home</Button></Link>
              </div>
            </Card>
          )}

          {step < 4 && (
            <div className="flex justify-between mt-5">
              <Button variant="outline" onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}><ArrowLeft className="w-4 h-4" />{t('booking.back')}</Button>
              {step < 3 ? <Button onClick={next}>{t('booking.next')}<ArrowRight className="w-4 h-4" /></Button>
                       : <Button onClick={submit} loading={submitting}>{t('booking.confirmPay')}</Button>}
            </div>
          )}
        </div>

        {/* Summary */}
        <aside>
          <Card className="p-5 sticky top-20">
            <img src={hotel.images[0]} alt="" className="w-full h-32 object-cover rounded-lg" />
            <h3 className="font-semibold mt-3">{hotel.name}</h3>
            <p className="text-sm text-slate-600">{hotel.city}, {hotel.country}</p>
            {room && (
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">Room</span><span>{room.name}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Dates</span><span>{checkIn || '—'} → {checkOut || '—'}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Nights</span><span>{nights}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Guests</span><span>{guests}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Rooms</span><span>{roomCount}</span></div>
                <div className="border-t pt-2 mt-2 space-y-1">
                  <div className="flex justify-between"><span>Subtotal</span><span>{formatMoney(subtotal, currency, info.symbol, info.rate)}</span></div>
                  <div className="flex justify-between text-slate-500"><span>Tax (12%)</span><span>{formatMoney(tax, currency, info.symbol, info.rate)}</span></div>
                  <div className="flex justify-between text-slate-500"><span>Service fee</span><span>{formatMoney(fee, currency, info.symbol, info.rate)}</span></div>
                  {discount > 0 && <div className="flex justify-between text-emerald-600"><span>Discount ({discount}%)</span><span>-{formatMoney(discountAmt, currency, info.symbol, info.rate)}</span></div>}
                  <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>{formatMoney(total, currency, info.symbol, info.rate)}</span></div>
                </div>
              </div>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}
