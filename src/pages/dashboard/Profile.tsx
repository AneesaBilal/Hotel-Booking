import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [saved, setSaved] = useState(false);
  const save = async () => {
    if (!user) return;
    await updateProfile({ ...user, fullName: name, phone });
    setSaved(true); setTimeout(() => setSaved(false), 2000);
  };
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">Profile</h1>
      <Card className="p-6 max-w-xl">
        <div className="space-y-4">
          <div><label className="text-sm font-medium">Full name</label><Input value={name} onChange={e => setName(e.target.value)} /></div>
          <div><label className="text-sm font-medium">Email</label><Input value={user?.email} disabled /></div>
          <div><label className="text-sm font-medium">Phone</label><Input value={phone} onChange={e => setPhone(e.target.value)} /></div>
          <div className="flex items-center gap-3">
            <Button onClick={save}>Save</Button>
            {saved && <span className="text-sm text-emerald-600">Saved!</span>}
          </div>
        </div>
      </Card>
    </div>
  );
}
