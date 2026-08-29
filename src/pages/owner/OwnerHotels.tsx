import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Hotel } from '../../types';
import { Link } from 'react-router-dom';

export default function OwnerHotels() {
  const { user } = useAuth();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  useEffect(() => {
    if (!user) return;
    dataProvider.hotels.all().then(hs => setHotels(hs.filter(h => h.ownerId === user.id)));
  }, [user]);
  const tone = (s: string) => s === 'approved' ? 'green' : s === 'pending' ? 'amber' : s === 'rejected' ? 'rose' : 'slate';
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">My hotels</h1>
        <Button>+ New hotel</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hotels.map(h => (
          <Card key={h.id} className="p-4 flex gap-4">
            <img src={h.images[0]} alt="" className="w-28 h-20 object-cover rounded-lg" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{h.name}</div>
                <Badge tone={tone(h.status) as any}>{h.status}</Badge>
              </div>
              <div className="text-sm text-slate-600">{h.city}, {h.country}</div>
              <div className="mt-2 flex gap-2">
                <Link to={`/hotels/${h.slug}`}><Button size="sm" variant="outline">View</Button></Link>
                <Button size="sm" variant="outline">Edit</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
