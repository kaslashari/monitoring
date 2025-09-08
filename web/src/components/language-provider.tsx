'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

type Lang = 'en' | 'es';
interface LangContext {
  language: Lang;
  toggle: () => void;
  t: (key: string) => string;
}

const translations: Record<Lang, Record<string, string>> = {
  en: { dashboard: 'Dashboard', violations: 'Violations', alerts: 'Alerts' },
  es: { dashboard: 'Tablero', violations: 'Infracciones', alerts: 'Alertas' }
};

const Context = createContext<LangContext | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Lang>('en');
  const toggle = () => setLanguage(language === 'en' ? 'es' : 'en');
  const t = (key: string) => translations[language][key] || key;
  return (
    <Context.Provider value={{ language, toggle, t }}>
      {children}
    </Context.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
