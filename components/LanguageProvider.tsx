import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type Language = 'EN' | 'FR' | 'SW';

interface Translations {
  [key: string]: {
    EN: string;
    FR: string;
    SW: string;
  };
}

const translations: Translations = {
  Home: { EN: 'Home', FR: 'Accueil', SW: 'Nyumbani' },
  Explore: { EN: 'Explore', FR: 'Explorer', SW: 'Gundua' },
  MyTickets: { EN: 'My Tickets', FR: 'Mes Billets', SW: 'Tiketi Zangu' },
  Profile: { EN: 'Profile', FR: 'Profil', SW: 'Wasifu' },
  Following: { EN: 'Following', FR: 'Abonnements', SW: 'Kufuatia' },
  Subscriptions: { EN: 'Subscriptions', FR: 'Abonnements', SW: 'Usajili' },
  SavedContent: { EN: 'Saved Content', FR: 'Contenu Enregistré', SW: 'Maudhui Yaliyohifadhiwa' },
  CreatorDashboard: { EN: 'Creator Dashboard', FR: 'Tableau de bord Créateur', SW: 'Dashibodi ya Muumbaji' }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('EN');

  useEffect(() => {
    const savedLang = localStorage.getItem('afrient_language') as Language;
    if (savedLang && ['EN', 'FR', 'SW'].includes(savedLang)) {
      setLanguage(savedLang);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('afrient_language', lang);
  };

  const t = (key: string): string => {
    if (translations[key] && translations[key][language]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
