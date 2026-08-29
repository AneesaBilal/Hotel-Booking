import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Hotel } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useAuth } from '../contexts/AuthContext';

const DEMOS = [
  { role: 'Admin', email: 'admin@hotelpro.demo', password: 'Admin123!' },
  { role: 'Owner', email: 'owner@hotelpro.demo', password: 'Owner123!' },
  { role: 'Customer', email: 'customer@hotelpro.demo', password: 'Customer123!' }
];

export default function Login() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: any) => {
    e.preventDefault();
    setErr(''); setLoading(true);
    const r = await login(email, password);
    setLoading(false);
    if (!r.ok) { setErr(r.error || 'Login failed'); return; }
    nav('/');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid md:grid-cols-2">
      <div className="hidden md:block relative bg-slate-900">
        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="relative h-full flex flex-col justify-end p-10 text-white">
          <div className="flex items-center gap-2"><div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center"><Hotel className="w-5 h-5" /></div><span className="font-display text-2xl font-bold">HotelPro</span></div>
          <h2 className="font-display text-4xl font-bold mt-6">Welcome back.</h2>
          <p className="text-slate-300 mt-2 max-w-md">Sign in to manage your bookings, save favorites, and earn rewards.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <Card className="w-full max-w-md p-8">
          <h1 className="font-display text-2xl font-bold">{t('login.title')}</h1>
          <form onSubmit={submit} className="mt-5 space-y-4">
            <div><label className="text-sm font-medium">{t('login.email')}</label><Input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></div>
            <div><label className="text-sm font-medium">{t('login.password')}</label><Input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></div>
            {err && <p className="text-sm text-rose-600">{err}</p>}
            <Button className="w-full" loading={loading}>{t('login.submit')}</Button>
          </form>
          <p className="text-sm text-slate-600 mt-5">No account? <Link to="/register" className="text-brand-600 font-medium">Create one</Link></p>
          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{t('login.demo')}</div>
            <div className="space-y-1.5">
              {DEMOS.map(d => (
                <button key={d.email} type="button" onClick={() => { setEmail(d.email); setPassword(d.password); }} className="w-full text-start text-sm px-3 py-2 rounded-lg hover:bg-slate-50 flex justify-between">
                  <span className="font-medium">{d.role}</span><span className="text-slate-500 font-mono text-xs">{d.email}</span>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
