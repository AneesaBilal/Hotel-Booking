import { ReactNode } from 'react';
import { cn } from '../../lib/utils';
export function Badge({ children, tone='slate', className }: { children: ReactNode; tone?: 'slate'|'green'|'amber'|'rose'|'blue'|'gold'; className?: string }) {
  const tones: Record<string,string> = {
    slate:'bg-slate-100 text-slate-700',
    green:'bg-emerald-100 text-emerald-700',
    amber:'bg-amber-100 text-amber-700',
    rose:'bg-rose-100 text-rose-700',
    blue:'bg-brand-100 text-brand-700',
    gold:'bg-amber-50 text-amber-700 border border-amber-200'
  };
  return <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', tones[tone], className)}>{children}</span>;
}
