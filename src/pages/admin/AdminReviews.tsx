import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Stars } from '../../components/ui/Stars';
import { dataProvider } from '../../lib/dataProvider';
import type { Review, Hotel } from '../../types';

export default function AdminReviews() {
  const [rows, setRows] = useState<(Review & { hotel?: Hotel })[]>([]);
  useEffect(() => {
    (async () => {
      const rs = await dataProvider.reviews.all();
      const out = await Promise.all(rs.map(async r => ({ ...r, hotel: await dataProvider.hotels.getById(r.hotelId) })));
      setRows(out);
    })();
  }, []);
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">Reviews</h1>
      {rows.length === 0 ? <Card className="p-10 text-center text-slate-500">No reviews.</Card> : rows.map(r => (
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
