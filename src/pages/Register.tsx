import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
  const { t } = useTranslation();
  const { register } = useAuth();
  const nav = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: any) => {
    e.preventDefault();
    setErr(''); setLoading(true);
    const r = await register({ fullName, email, password });
    setLoading(false);
    if (!r.ok) { setErr(r.error || 'Registration failed'); return; }
    nav('/');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8">
        <h1 className="font-display text-2xl font-bold">{t('register.title')}</h1>
        <form onSubmit={submit} className="mt-5 space-y-4">
          <div><label className="text-sm font-medium">{t('register.name')}</label><Input value={fullName} onChange={e => setFullName(e.target.value)} required /></div>
          <div><label className="text-sm font-medium">{t('login.email')}</label><Input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></div>
          <div><label className="text-sm font-medium">{t('login.password')}</label><Input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} /></div>
          {err && <p className="text-sm text-rose-600">{err}</p>}
          <Button className="w-full" loading={loading}>{t('register.submit')}</Button>
        </form>
        <p className="text-sm text-slate-600 mt-5">Have an account? <Link to="/login" className="text-brand-600 font-medium">Log in</Link></p>
      </Card>
    </div>
  );
}
