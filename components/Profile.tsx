
import React, { useState } from 'react';
import { AppView } from '../types';
import { useLanguage } from './LanguageProvider';

interface ProfileProps {
  setView: (v: AppView) => void;
}

const Profile: React.FC<ProfileProps> = ({ setView }) => {
  const { language, setLanguage, t } = useLanguage();
  const [showFollowingModal, setShowFollowingModal] = useState(false);
  const [followedCreators, setFollowedCreators] = useState<{id: string, name: string, category: string}[]>([]);

  React.useEffect(() => {
    if (showFollowingModal) {
      setFollowedCreators(JSON.parse(localStorage.getItem('afrient_followed_creators') || '[]'));
    }
  }, [showFollowingModal]);

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'FR', name: 'French' },
    { code: 'SW', name: 'Swahili' }
  ];

  const menuItems = [
    { label: t('MyTickets'), icon: '🎫', action: () => setView(AppView.MY_TICKETS) },
    { label: t('SavedContent'), icon: '🔖', action: () => {} },
    { label: t('Following'), icon: '👥', action: () => setShowFollowingModal(true) },
    { label: t('Subscriptions'), icon: '💳', action: () => {} },
  ];

  const adminItems = [
    { label: 'Brand Analytics', icon: '📈', view: AppView.BRAND_ANALYTICS },
    { label: t('CreatorDashboard'), icon: '🎙️', view: AppView.CREATOR_DASHBOARD },
  ];

  return (
    <div className="min-h-full bg-slate-950 p-6 space-y-8 animate-in slide-in-from-right-4 duration-500 pb-24">
      {showFollowingModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md h-[70vh] sm:h-auto sm:max-h-[80vh] rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col relative animate-in slide-in-from-bottom-8 sm:slide-in-from-bottom-4">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-white text-lg">Following</h3>
              <button onClick={() => setShowFollowingModal(false)} className="text-slate-500 hover:text-white">✕</button>
            </div>
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
              {followedCreators.length === 0 ? (
                <div className="text-center py-10">
                  <span className="text-4xl mb-4 block">👥</span>
                  <p className="text-slate-400">You aren't following anyone yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {followedCreators.map((creator, i) => (
                    <div key={i} className="flex items-center justify-between bg-slate-800/50 p-4 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-amber-500/20 text-amber-500 flex items-center justify-center rounded-full font-bold">
                          {creator.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-white font-bold text-sm">{creator.name}</p>
                          <p className="text-slate-500 text-xs">{creator.category}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const updated = followedCreators.filter(c => c.id !== creator.id);
                          setFollowedCreators(updated);
                          localStorage.setItem('afrient_followed_creators', JSON.stringify(updated));
                        }}
                        className="text-xs font-bold text-red-400 bg-red-400/10 hover:bg-red-400/20 px-3 py-1.5 rounded-full transition-colors"
                      >
                        Unfollow
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <header className="flex flex-col items-center py-8">
        <div className="relative">
          <img src="https://picsum.photos/seed/user/200/200" className="w-24 h-24 rounded-full border-4 border-slate-800 shadow-xl" alt="Profile" />
          <button className="absolute bottom-0 right-0 bg-amber-500 text-slate-950 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 border-slate-950">✎</button>
        </div>
        <h2 className="text-2xl font-bold mt-4">Demo User</h2>
        <p className="text-slate-500 text-sm">Lagos, Nigeria</p>
      </header>

      {/* Stats */}
      <div className="flex justify-around py-4 glass rounded-3xl">
        <div className="text-center">
          <p className="text-lg font-bold">12</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">Events</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold">45</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">Saved</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold">1.2k</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">Coins</p>
        </div>
      </div>

      <section className="space-y-2">
        {menuItems.map(item => (
          <button 
            key={item.label} 
            onClick={item.action}
            className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900 rounded-2xl transition-colors group text-left"
          >
            <div className="flex items-center gap-4">
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </div>
            <span className="text-slate-700 group-hover:text-amber-500 transition-colors">→</span>
          </button>
        ))}
      </section>

      <section className="space-y-2">
        <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs px-2">Settings & Preferences</h3>
        
        <div className="w-full flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-slate-800/50 relative group">
          <div className="flex items-center gap-4">
            <span className="text-xl">🌐</span>
            <span className="font-medium text-white">Language</span>
          </div>
          <div className="relative">
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-slate-800 text-slate-300 rounded-xl px-4 py-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium text-sm appearance-none pr-10 border border-slate-700/50 hover:bg-slate-700 transition-colors"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs text-xl">
              ▾
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs px-2">Management</h3>
        {adminItems.map(item => (
          <button 
            key={item.label} 
            onClick={() => setView(item.view)}
            className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-900 rounded-2xl transition-colors group border border-slate-800/50"
          >
            <div className="flex items-center gap-4">
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium text-amber-500">{item.label}</span>
            </div>
            <span className="text-slate-700 group-hover:text-amber-500 transition-colors">→</span>
          </button>
        ))}
      </section>

      <button className="w-full p-4 text-red-400 font-bold text-sm bg-red-950/20 rounded-2xl border border-red-900/20">
        Log Out
      </button>
    </div>
  );
};

export default Profile;
