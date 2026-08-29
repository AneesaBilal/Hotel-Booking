import { Card } from '../../components/ui/Card';
export default function AdminSettings() {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">Settings</h1>
      <Card className="p-6">
        <p className="text-slate-600">Platform settings, taxes, service fees, and global configuration.</p>
      </Card>
    </div>
  );
}
