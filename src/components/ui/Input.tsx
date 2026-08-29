import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { error?: string }>(
  ({ className, error, ...rest }, ref) => (
    <div className="w-full">
      <input ref={ref} className={cn('w-full px-3 py-2 border rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition', error ? 'border-rose-400' : 'border-slate-300', className)} {...rest} />
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  )
);
Input.displayName = 'Input';
