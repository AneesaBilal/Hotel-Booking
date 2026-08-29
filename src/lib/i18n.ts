import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import ar from '../locales/ar.json';
import ur from '../locales/ur.json';

const saved = localStorage.getItem('hotelpro.lang') || (import.meta.env.VITE_DEFAULT_LANG as string) || 'en';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
    ur: { translation: ur }
  },
  lng: saved,
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export function applyDirection(lang: string) {
  const rtl = lang === 'ar' || lang === 'ur';
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
}
applyDirection(saved);
