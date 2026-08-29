import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Calendar, Heart, MessageSquare, Bell, User, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

const LINKS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'dashboard.overview', end: true },
  { to: '/dashboard/bookings', icon: Calendar, label: 'dashboard.bookings' },
  { to: '/dashboard/favorites', icon: Heart, label: 'dashboard.favorites' },
  { to: '/dashboard/reviews', icon: MessageSquare, label: 'dashboard.reviews' },
  { to: '/dashboard/notifications', icon: Bell, label: 'dashboard.notifications' },
  { to: '/dashboard/profile', icon: User, label: 'dashboard.profile' },
  { to: '/dashboard/settings', icon: Settings, label: 'dashboard.settings' }
];

export default function DashboardLayout() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <aside className="lg:col-span-3">
        <nav className="bg-white border border-slate-200 rounded-xl p-2 space-y-1">
          {LINKS.map(l => {
            const active = l.end ? loc.pathname === l.to : loc.pathname.startsWith(l.to);
            return (
              <Link key={l.to} to={l.to} className={cn('flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium', active ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-50')}>
                <l.icon className="w-4 h-4" />{t(l.label)}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="lg:col-span-9"><Outlet /></main>
    </div>
  );
}
