
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';
import { useLanguage } from './LanguageProvider';

interface NavProps {
  currentView: AppView;
  setView: (v: AppView) => void;
}

const NavigationBar: React.FC<NavProps> = ({ currentView, setView }) => {
  const [isLightMode, setIsLightMode] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [isLightMode]);

  const tabs = [
    { view: AppView.HOME, icon: '🏠', label: t('Home') },
    { view: AppView.EXPLORE, icon: '🧭', label: t('Explore') },
    { view: AppView.CROWDFUNDING, icon: '💎', label: 'Fund' },
    { view: AppView.CREATOR_DASHBOARD, icon: '🎙️', label: 'Creator' },
    { view: AppView.PROFILE, icon: '👤', label: t('Profile') }
  ];

  return (
    <div className="absolute bottom-6 left-6 right-6 h-18 glass rounded-full shadow-2xl flex items-center justify-around px-2 py-3 z-50 ring-1 ring-white/10">
      {tabs.map(tab => (
        <button
          key={tab.view}
          onClick={() => setView(tab.view)}
          className={`flex flex-col items-center gap-1 transition-all ${
            currentView === tab.view ? 'scale-110' : 'opacity-40 hover:opacity-100'
          }`}
        >
          <span className="text-xl leading-none">{tab.icon}</span>
          <span className={`text-[8px] font-bold uppercase tracking-widest ${
            currentView === tab.view ? 'text-amber-500' : 'text-slate-400'
          }`}>
            {tab.label}
          </span>
          {currentView === tab.view && (
            <div className="w-1 h-1 bg-amber-500 rounded-full mt-0.5"></div>
          )}
        </button>
      ))}
      <button
        onClick={() => setIsLightMode(!isLightMode)}
        className="flex flex-col items-center gap-1 transition-all opacity-40 hover:opacity-100"
      >
        <span className="text-xl leading-none">{isLightMode ? '🌙' : '🌞'}</span>
        <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400">
          Theme
        </span>
      </button>
    </div>
  );
};

export default NavigationBar;
