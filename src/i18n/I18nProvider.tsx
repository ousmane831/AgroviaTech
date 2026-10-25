import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type Language } from './translations';

interface I18nContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
  formatDate: (date: Date | string | number, options?: Intl.DateTimeFormatOptions) => string;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);
const STORAGE_KEY = 'agroviatech-language';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const storedLanguage = window.localStorage.getItem(STORAGE_KEY);
    return storedLanguage === 'en' ? 'en' : 'fr';
  });

  const setLanguage = (nextLanguage: Language) => {
    window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    setLanguageState(nextLanguage);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === 'fr'
      ? 'AgroviaTech - Solution de Gestion Agricole Intelligente'
      : 'AgroviaTech - Smart Agricultural Management';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = language === 'fr'
        ? 'AgroviaTech : Plateforme de gestion agricole avec suivi des parcelles, statistiques de récoltes et prédictions IA.'
        : 'AgroviaTech: Agricultural management platform with plot tracking, harvest analytics, and AI predictions.';
    }
  }, [language]);

  const value = useMemo<I18nContextValue>(() => {
    const locale = language === 'fr' ? 'fr-FR' : 'en-US';
    return {
      language,
      setLanguage,
      t: (text) => translations[language][text] ?? text,
      formatDate: (date, options) => new Intl.DateTimeFormat(locale, options).format(new Date(date)),
      formatNumber: (number, options) => new Intl.NumberFormat(locale, options).format(number),
    };
  }, [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return context;
}
