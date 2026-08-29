import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { dataProvider } from '../../lib/dataProvider';
import type { Hotel } from '../../types';

export default function AdminHotels() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [q, setQ] = useState('');
  useEffect(() => { dataProvider.hotels.all().then(setHotels); }, []);
  const filtered = hotels.filter(h => h.name.toLowerCase().includes(q.toLowerCase()) || h.city.toLowerCase().includes(q.toLowerCase()));
  const setStatus = async (id: string, status: Hotel['status']) => {
    await dataProvider.hotels.setStatus(id, status);
    setHotels(hs => hs.map(h => h.id === id ? { ...h, status } : h));
  };
  const tone = (s: string) => s === 'approved' ? 'green' : s === 'pending' ? 'amber' : s === 'rejected' ? 'rose' : s === 'suspended' ? 'rose' : 'slate';
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Hotels</h1>
        <div className="w-64"><Input placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} /></div>
      </div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600"><tr><th className="text-start p-3">Hotel</th><th className="text-start p-3">City</th><th className="text-start p-3">Category</th><th className="text-start p-3">Rating</th><th className="text-start p-3">Status</th><th className="p-3"></th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(h => (
                <tr key={h.id}>
                  <td className="p-3"><div className="flex items-center gap-3"><img src={h.images[0]} alt="" className="w-12 h-10 object-cover rounded" /><span className="font-medium">{h.name}</span></div></td>
                  <td className="p-3 text-slate-600">{h.city}, {h.country}</td>
                  <td className="p-3 capitalize">{h.category}</td>
                  <td className="p-3">{h.rating} ({h.reviewCount})</td>
                  <td className="p-3"><Badge tone={tone(h.status) as any}>{h.status}</Badge></td>
                  <td className="p-3 text-end">
                    {h.status !== 'approved' && <Button size="sm" onClick={() => setStatus(h.id, 'approved')}>Approve</Button>}
                    {h.status === 'approved' && <Button size="sm" variant="outline" onClick={() => setStatus(h.id, 'suspended')}>Suspend</Button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
