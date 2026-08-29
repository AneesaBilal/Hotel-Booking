import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { dataProvider } from '../../lib/dataProvider';
import type { OwnerApplication, User } from '../../types';

export default function AdminOwners() {
  const [apps, setApps] = useState<OwnerApplication[]>([]);
  const [users, setUsers] = useState<Record<string, User>>({});
  useEffect(() => {
    (async () => {
      const all = await import('../../lib/db').then(m => m.getAll('applications'));
      setApps(all);
      const us = await dataProvider.users.all();
      const map: Record<string, User> = {};
      for (const u of us) map[u.id] = u;
      setUsers(map);
    })();
  }, []);
  const update = async (id: string, status: OwnerApplication['status']) => {
    const { put } = await import('../../lib/db');
    const a = apps.find(x => x.id === id);
    if (!a) return;
    a.status = status;
    await put('applications', a);
    setApps(apps.map(x => x.id === id ? a : x));
  };
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">Owner approvals</h1>
      {apps.length === 0 ? <Card className="p-10 text-center text-slate-500">No pending applications.</Card> : (
        <div className="space-y-3">
          {apps.map(a => (
            <Card key={a.id} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold">{a.hotelName}</div>
                  <div className="text-sm text-slate-600">{a.businessName} · {a.city}, {a.country}</div>
                  <div className="text-sm text-slate-600">Applicant: {users[a.userId]?.fullName}</div>
                  <p className="text-sm text-slate-700 mt-2">{a.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge tone={a.status === 'approved' ? 'green' : a.status === 'rejected' ? 'rose' : 'amber'}>{a.status}</Badge>
                  {a.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => update(a.id, 'approved')}>Approve</Button>
                      <Button size="sm" variant="danger" onClick={() => update(a.id, 'rejected')}>Reject</Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
