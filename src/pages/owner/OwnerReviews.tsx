import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Stars } from '../../components/ui/Stars';
import { useAuth } from '../../contexts/AuthContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Review, Hotel } from '../../types';

export default function OwnerReviews() {
  const { user } = useAuth();
  const [rows, setRows] = useState<(Review & { hotel?: Hotel })[]>([]);
  useEffect(() => {
    if (!user) return;
    (async () => {
      const hs = (await dataProvider.hotels.all()).filter(h => h.ownerId === user.id);
      const out: any[] = [];
      for (const h of hs) for (const r of await dataProvider.reviews.listByHotel(h.id)) out.push({ ...r, hotel: h });
      setRows(out);
    })();
  }, [user]);
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">Reviews</h1>
      {rows.length === 0 ? <Card className="p-10 text-center text-slate-500">No reviews yet.</Card> : rows.map(r => (
        <Card key={r.id} className="p-5">
          <div className="flex items-center justify-between">
            <div className="font-semibold">{r.hotel?.name}</div>
            <Stars value={r.rating} />
          </div>
          <p className="text-slate-700 mt-2">{r.comment}</p>
          <div className="text-xs text-slate-500 mt-2">{r.createdAt.slice(0,10)} {r.verified && '· Verified'}</div>
        </Card>
      ))}
    </div>
  );
}
