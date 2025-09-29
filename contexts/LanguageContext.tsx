import React, { createContext, useContext, useState, ReactNode } from 'react';
import { copy } from '@/constants/copy';

type LanguageCode = 'en' | 'sw' | 'fr' | 'de';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageCode>('en');

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = copy;
    
    for (const k of keys) {
      value = value[k];
      if (value === undefined) return key;
    }
    
    return typeof value === 'object' ? value[language] || value['en'] || key : value;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};