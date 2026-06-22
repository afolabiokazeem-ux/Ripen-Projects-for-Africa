
import React, { useState, useEffect } from 'react';
import { AppView } from './types';
import SplashScreen from './components/SplashScreen';
import Onboarding from './components/Onboarding';
import HomeFeed from './components/HomeFeed';
import BookingFlow from './components/BookingFlow';
import CreatorDashboard from './components/CreatorDashboard';
import Crowdfunding from './components/Crowdfunding';
import BrandDashboard from './components/BrandDashboard';
import NavigationBar from './components/NavigationBar';
import Explore from './components/Explore';
import Profile from './components/Profile';
import MyTickets from './components/MyTickets';
import { PushNotificationSystem } from './components/PushNotification';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.SPLASH);
  const [selectedLocation, setSelectedLocation] = useState('Lagos');

  useEffect(() => {
    if (view === AppView.SPLASH) {
      const timer = setTimeout(() => setView(AppView.ONBOARDING), 2500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  const renderView = () => {
    switch (view) {
      case AppView.SPLASH:
        return <SplashScreen />;
      case AppView.ONBOARDING:
      case AppView.GENRE_SELECT:
      case AppView.LOCATION_SELECT:
        return <Onboarding setView={setView} setLocation={setSelectedLocation} />;
      case AppView.HOME:
        return <HomeFeed setView={setView} location={selectedLocation} />;
      case AppView.EXPLORE:
        return <Explore setView={setView} />;
      case AppView.BOOKING:
      case AppView.TICKET_QR:
        return <BookingFlow setView={setView} />;
      case AppView.CREATOR_DASHBOARD:
        return <CreatorDashboard setView={setView} />;
      case AppView.CROWDFUNDING:
        return <Crowdfunding setView={setView} />;
      case AppView.BRAND_ANALYTICS:
        return <BrandDashboard setView={setView} />;
      case AppView.PROFILE:
        return <Profile setView={setView} />;
      case AppView.MY_TICKETS:
        return <MyTickets setView={setView} />;
      default:
        return <HomeFeed setView={setView} location={selectedLocation} />;
    }
  };

  const downloadPitch = () => {
    const pitch = `
      AFRIENTAR 2026 - PROJECT SUMMARY
      Developer: Ripen Projects
      Vision: To build the world's most inclusive Pan-African entertainment economy.
      Key Features:
      - Live Ticketing with QR Validation
      - Direct Fan-Funding for Creators
      - Brand ROI Tracking for Sponsors
      - Localized Discovery Feed
      Platform: Mobile First (PWA Ready)
    `;
    const blob = new Blob([pitch], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'AfriEntAr_Project_Pitch.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const showNav = ![AppView.SPLASH, AppView.ONBOARDING, AppView.GENRE_SELECT, AppView.LOCATION_SELECT].includes(view);

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-950 p-4 md:p-8" role="main">
      {/* Mobile Frame Container */}
      <div 
        className="relative w-full max-w-[400px] h-[850px] bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-slate-800 ring-4 ring-slate-800/30"
        aria-label="Mobile application simulation"
      >
        <PushNotificationSystem />
        <div className="h-full overflow-y-auto custom-scrollbar pb-20">
          {renderView()}
        </div>
        {showNav && <NavigationBar currentView={view} setView={setView} />}
      </div>
      
      {/* Desktop Preview Description */}
      <div className="hidden lg:block ml-12 max-w-md">
        <h1 className="text-4xl font-bold text-white mb-4">AfriEntAr <span className="text-amber-500">2026</span></h1>
        <p className="text-slate-400 text-lg leading-relaxed">
          The future of Pan-African entertainment. Explore music, film, comedy, and events with integrated fan-funding and creator monetization.
        </p>
        
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3 text-emerald-400">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span>Revenue Ready: Subscriptions & Ads</span>
          </div>
          <div className="flex items-center gap-3 text-amber-400">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></div>
            <span>Creative Economy: Fan Funding</span>
          </div>
          <div className="flex items-center gap-3 text-blue-400">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
            <span>Real-time Ticketing: QR Simulation</span>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          <button 
            onClick={downloadPitch}
            className="group flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all"
            aria-label="Download project business summary"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">📄</span>
              <div className="text-left">
                <p className="text-white font-bold">Download Project Pitch</p>
                <p className="text-slate-500 text-xs">Summary of features & goals</p>
              </div>
            </div>
            <span className="text-slate-600 group-hover:text-emerald-500 transition-colors">📥</span>
          </button>
          
          <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-2xl">
            <p className="text-emerald-500 text-sm font-bold flex items-center gap-2">
              <span>📱</span> PWA Enabled
            </p>
            <p className="text-slate-400 text-xs mt-1">To install, open this demo on your mobile browser and select "Add to Home Screen".</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
