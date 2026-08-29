import { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { dataProvider } from '../../lib/dataProvider';
import type { User } from '../../types';

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [q, setQ] = useState('');
  useEffect(() => { dataProvider.users.all().then(setUsers); }, []);
  const filtered = users.filter(u => u.fullName.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase()));
  const tone = (r: string) => r === 'admin' ? 'rose' : r === 'owner' ? 'blue' : 'slate';
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Users</h1>
        <div className="w-64"><Input placeholder="Search users..." value={q} onChange={e => setQ(e.target.value)} /></div>
      </div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600"><tr><th className="text-start p-3">Name</th><th className="text-start p-3">Email</th><th className="text-start p-3">Role</th><th className="text-start p-3">Joined</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(u => (
                <tr key={u.id}>
                  <td className="p-3"><div className="flex items-center gap-2">{u.avatar && <img src={u.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />}<span className="font-medium">{u.fullName}</span></div></td>
                  <td className="p-3 text-slate-600">{u.email}</td>
                  <td className="p-3"><Badge tone={tone(u.role) as any}>{u.role}</Badge></td>
                  <td className="p-3 text-slate-500">{u.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
