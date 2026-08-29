import { useEffect, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { dataProvider } from '../../lib/dataProvider';
import type { Notification } from '../../types';

export default function Notifications() {
  const { user } = useAuth();
  const [list, setList] = useState<Notification[]>([]);
  useEffect(() => {
    if (!user) return;
    dataProvider.notifications.listByUser(user.id).then(setList);
  }, [user]);
  const markRead = async (id: string) => {
    await dataProvider.notifications.markRead(id);
    setList(ls => ls.map(n => n.id === id ? { ...n, read: true } : n));
  };
  const markAll = async () => {
    if (!user) return;
    await dataProvider.notifications.markAllRead(user.id);
    setList(ls => ls.map(n => ({ ...n, read: true })));
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Notifications</h1>
        <Button size="sm" variant="outline" onClick={markAll}><CheckCheck className="w-4 h-4" />Mark all read</Button>
      </div>
      {list.length === 0 ? <Card className="p-10 text-center text-slate-500"><Bell className="w-8 h-8 mx-auto mb-2 text-slate-300" />No notifications.</Card> : (
        <div className="space-y-2">
          {list.map(n => (
            <Card key={n.id} className={`p-4 flex items-start gap-3 ${n.read?'opacity-70':''}`}>
              <div className="w-9 h-9 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0"><Bell className="w-4 h-4" /></div>
              <div className="flex-1">
                <div className="font-medium">{n.title}</div>
                <div className="text-sm text-slate-600">{n.body}</div>
                <div className="text-xs text-slate-400 mt-1">{n.createdAt.slice(0,16).replace('T',' ')}</div>
              </div>
              {!n.read && <Button size="sm" variant="ghost" onClick={() => markRead(n.id)}>Mark read</Button>}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
