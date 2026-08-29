import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Hotel, Menu, X, User as UserIcon, LogOut, Bell, Heart, Globe } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { useLang } from '../../contexts/LangContext';
import { Button } from '../ui/Button';
import { dataProvider } from '../../lib/dataProvider';

export function Header() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { currency, setCurrency, all } = useCurrency();
  const { lang, setLang } = useLang();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [unread, setUnread] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) { setUnread(0); return; }
    dataProvider.notifications.listByUser(user.id).then(list => setUnread(list.filter(n => !n.read).length));
  }, [user]);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const dash = user?.role === 'admin' ? '/admin' : user?.role === 'owner' ? '/owner' : '/dashboard';

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center text-white">
              <Hotel className="w-5 h-5" />
            </div>
            <span className="font-display text-xl font-bold text-slate-900">{t('brand')}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            <Link to="/" className="text-sm font-medium text-slate-700 hover:text-brand-600">{t('nav.home')}</Link>
            <Link to="/hotels" className="text-sm font-medium text-slate-700 hover:text-brand-600">{t('nav.hotels')}</Link>
            <Link to="/destinations" className="text-sm font-medium text-slate-700 hover:text-brand-600">{t('nav.destinations')}</Link>
            <Link to="/offers" className="text-sm font-medium text-slate-700 hover:text-brand-600">{t('nav.offers')}</Link>
          </nav>

          <div className="flex items-center gap-2">
            <select value={currency} onChange={e => setCurrency(e.target.value as any)} className="hidden sm:block text-sm border border-slate-200 rounded-lg px-2 py-1.5 bg-white">
              {all.map(c => <option key={c.code} value={c.code}>{c.symbol} {c.code}</option>)}
            </select>
            <select value={lang} onChange={e => setLang(e.target.value)} className="hidden sm:block text-sm border border-slate-200 rounded-lg px-2 py-1.5 bg-white">
              <option value="en">EN</option>
              <option value="ar">AR</option>
              <option value="ur">UR</option>
            </select>

            {user ? (
              <div className="relative" ref={menuRef}>
                <button onClick={() => setMenu(v => !v)} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100">
                  {user.avatar ? <img src={user.avatar} alt="" className="w-8 h-8 rounded-full object-cover" /> : <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-semibold">{user.fullName[0]}</div>}
                </button>
                {menu && (
                  <div className="absolute end-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-2">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-sm font-medium text-slate-900 truncate">{user.fullName}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                    <Link to={dash} onClick={() => setMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"><UserIcon className="w-4 h-4" />{t('nav.dashboard')}</Link>
                    <Link to="/favorites" onClick={() => setMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"><Heart className="w-4 h-4" />{t('dashboard.favorites')}</Link>
                    <Link to="/notifications" onClick={() => setMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"><Bell className="w-4 h-4" />{t('dashboard.notifications')}{unread > 0 && <span className="ms-auto bg-rose-500 text-white text-xs rounded-full px-1.5">{unread}</span>}</Link>
                    <div className="border-t border-slate-100 my-1" />
                    <button onClick={() => { logout(); setMenu(false); nav('/'); }} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50"><LogOut className="w-4 h-4" />{t('nav.logout')}</button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => nav('/login')}>{t('nav.login')}</Button>
                <Button size="sm" onClick={() => nav('/register')}>{t('nav.register')}</Button>
              </>
            )}

            <button onClick={() => setOpen(v => !v)} className="md:hidden p-2 rounded-lg hover:bg-slate-100" aria-label="Menu">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4 space-y-1">
            <Link to="/" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100">{t('nav.home')}</Link>
            <Link to="/hotels" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100">{t('nav.hotels')}</Link>
            <Link to="/destinations" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100">{t('nav.destinations')}</Link>
            <Link to="/offers" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100">{t('nav.offers')}</Link>
          </div>
        )}
      </div>
    </header>
  );
}
