import { createContext, useContext, useState, ReactNode } from 'react';
import { CURRENCIES, CurrencyCode } from '../config/currencies';

interface Ctx { currency: CurrencyCode; setCurrency: (c: CurrencyCode) => void; info: typeof CURRENCIES[number]; all: typeof CURRENCIES; }
const CtxObj = createContext<Ctx | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>((localStorage.getItem('hotelpro.currency') as CurrencyCode) || 'USD');
  const info = CURRENCIES.find(c => c.code === currency)!;
  const setCurrency = (c: CurrencyCode) => { setCurrencyState(c); localStorage.setItem('hotelpro.currency', c); };
  return <CtxObj.Provider value={{ currency, setCurrency, info, all: CURRENCIES }}>{children}</CtxObj.Provider>;
}
export function useCurrency() { const c = useContext(CtxObj); if (!c) throw new Error('no'); return c; }
