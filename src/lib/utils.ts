import { clsx, ClassValue } from 'clsx';
export function cn(...inputs: ClassValue[]) { return clsx(inputs); }

export function formatMoney(amount: number, currency: string, symbol: string, rate: number): string {
  const converted = amount * rate;
  if (currency === 'PKR') return symbol + ' ' + Math.round(converted).toLocaleString();
  if (currency === 'AED') return symbol + ' ' + converted.toFixed(2);
  return symbol + converted.toFixed(2);
}

export function nightsBetween(a: string, b: string): number {
  const d1 = new Date(a).getTime();
  const d2 = new Date(b).getTime();
  return Math.max(1, Math.round((d2 - d1) / 86400000));
}

export function uid(prefix = 'id'): string {
  return prefix + '_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function todayISO(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
