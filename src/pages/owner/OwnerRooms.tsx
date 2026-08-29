import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Hotel, Room } from '../../types';
import { formatMoney } from '../../lib/utils';

export default function OwnerRooms() {
  const { user } = useAuth();
  const { info, currency } = useCurrency();
  const [rows, setRows] = useState<{ hotel: Hotel; room: Room }[]>([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const hs = (await dataProvider.hotels.all()).filter(h => h.ownerId === user.id);
      const out: any[] = [];
      for (const h of hs) for (const r of await dataProvider.rooms.listByHotel(h.id)) out.push({ hotel: h, room: r });
      setRows(out);
    })();
  }, [user]);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Rooms</h1>
        <Button>+ New room</Button>
      </div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr><th className="text-start p-3">Room</th><th className="text-start p-3">Hotel</th><th className="text-start p-3">Type</th><th className="text-end p-3">Price</th><th className="text-end p-3">Inventory</th><th className="p-3"></th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map(({ hotel, room }) => (
                <tr key={room.id}>
                  <td className="p-3"><div className="flex items-center gap-3"><img src={room.images[0]} alt="" className="w-12 h-10 object-cover rounded" /><span className="font-medium">{room.name}</span></div></td>
                  <td className="p-3 text-slate-600">{hotel.name}</td>
                  <td className="p-3 capitalize">{room.type}</td>
                  <td className="p-3 text-end font-semibold">{formatMoney(room.price, currency, info.symbol, info.rate)}</td>
                  <td className="p-3 text-end">{room.inventory}</td>
                  <td className="p-3 text-end"><Button size="sm" variant="outline">Edit</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
