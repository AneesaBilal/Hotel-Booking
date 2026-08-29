import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { applyDirection } from '../lib/i18n';

interface Ctx { lang: string; setLang: (l: string) => void; }
const CtxObj = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const [lang, setLangState] = useState(i18n.language);
  const setLang = (l: string) => { i18n.changeLanguage(l); localStorage.setItem('hotelpro.lang', l); applyDirection(l); setLangState(l); };
  useEffect(() => { applyDirection(lang); }, [lang]);
  return <CtxObj.Provider value={{ lang, setLang }}>{children}</CtxObj.Provider>;
}
export function useLang() { const c = useContext(CtxObj); if (!c) throw new Error('no'); return c; }
