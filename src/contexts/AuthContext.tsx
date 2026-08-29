import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User } from '../types';
import { dataProvider } from '../lib/dataProvider';

interface AuthCtx {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (data: { email: string; password: string; fullName: string }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (u: User) => Promise<void>;
}
const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = localStorage.getItem('hotelpro.userId');
    if (id) {
      dataProvider.users.getById(id).then(u => { if (u) setUser(u); setLoading(false); });
    } else setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const u = await dataProvider.auth.login(email, password);
    if (!u) return { ok: false, error: 'Invalid email or password' };
    setUser(u);
    localStorage.setItem('hotelpro.userId', u.id);
    return { ok: true };
  };

  const register = async (data: { email: string; password: string; fullName: string }) => {
    try {
      const u = await dataProvider.auth.register(data);
      setUser(u);
      localStorage.setItem('hotelpro.userId', u.id);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hotelpro.userId');
  };

  const updateProfile = async (u: User) => {
    await dataProvider.auth.updateProfile(u);
    setUser(u);
  };

  return <Ctx.Provider value={{ user, loading, login, register, logout, updateProfile }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth must be inside AuthProvider');
  return c;
}
