'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import en from '@/locales/en.json';
import fr from '@/locales/fr.json';
import ar from '@/locales/ar.json';

const translations = { en, fr, ar };

export type Locale = 'en' | 'fr' | 'ar';

type LanguageProviderProps = {
  children: ReactNode;
  defaultLocale?: Locale;
  storageKey?: string;
};

type LanguageProviderState = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
};

const initialState: LanguageProviderState = {
  locale: 'en',
  setLocale: () => null,
  t: () => '',
};

const LanguageProviderContext = createContext<LanguageProviderState>(initialState);

// Helper function to get nested keys from a JSON object
const getNestedValue = (obj: any, key: string): string | undefined => {
  return key.split('.').reduce((acc, part) => acc && acc[part], obj);
};


export function LanguageProvider({
  children,
  defaultLocale = 'en',
  storageKey = 'bady-parfum-locale',
  ...props
}: LanguageProviderProps) {
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const storedLocale = localStorage.getItem(storageKey) as Locale | null;
    if (storedLocale && translations[storedLocale]) {
      setLocale(storedLocale);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.lang = locale;
    root.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  const t = (key: string, params?: Record<string, string | number>): string => {
    const translationData = translations[locale];
    // Fallback to English if key not found in current locale
    let translation = getNestedValue(translationData, key) || getNestedValue(translations.en, key);

    if (typeof translation !== 'string') {
      console.warn(`Translation key '${key}' not found for locale '${locale}'.`);
      return key;
    }
    
    if (params) {
      Object.keys(params).forEach(paramKey => {
        translation = translation.replace(`{${paramKey}}`, String(params[paramKey]));
      });
    }

    return translation;
  };

  const value = {
    locale,
    setLocale: (newLocale: Locale) => {
      localStorage.setItem(storageKey, newLocale);
      setLocale(newLocale);
    },
    t
  };

  return (
    <LanguageProviderContext.Provider {...props} value={value}>
      {children}
    </LanguageProviderContext.Provider>
  );
}

export const useTranslation = () => {
  const context = useContext(LanguageProviderContext);

  if (context === undefined)
    throw new Error('useTranslation must be used within a LanguageProvider');

  return context;
};
