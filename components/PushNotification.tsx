import React, { useState, useEffect } from 'react';

export interface NotificationData {
  id: number;
  title: string;
  message: string;
  type: 'event' | 'crowdfunding' | 'general';
  timeAgo: string;
}

const mockNotifications: NotificationData[] = [
  {
    id: 1,
    title: 'Reminder: Asake Live',
    message: 'Your event starts in 2 hours! Grab your tickets and get ready.',
    type: 'event',
    timeAgo: 'Just now'
  },
  {
    id: 2,
    title: 'Crowdfunding Target Reached!',
    message: 'Naija Renaissance World Tour just hit 75%. Let\'s keep the momentum going!',
    type: 'crowdfunding',
    timeAgo: 'Just now'
  },
  {
    id: 3,
    title: 'New Tickets Available',
    message: 'Burnaboy just dropped new VIP tickets for the Lagos show.',
    type: 'event',
    timeAgo: 'Just now'
  }
];

export const PushNotificationSystem = () => {
  const [activeNotification, setActiveNotification] = useState<NotificationData | null>(null);

  useEffect(() => {
    // Schedule simulated notifications
    const timers: NodeJS.Timeout[] = [];
    
    // First notification after 10 seconds
    timers.push(setTimeout(() => {
      setActiveNotification(mockNotifications[0]);
    }, 10000));

    // Second notification after 25 seconds
    timers.push(setTimeout(() => {
      setActiveNotification(mockNotifications[1]);
    }, 25000));

    // Third notification after 45 seconds
    timers.push(setTimeout(() => {
      setActiveNotification(mockNotifications[2]);
    }, 45000));

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    if (activeNotification) {
      const dismissTimer = setTimeout(() => {
        setActiveNotification(null);
      }, 5000);
      return () => clearTimeout(dismissTimer);
    }
  }, [activeNotification]);

  if (!activeNotification) return null;

  return (
    <div className="absolute top-4 left-4 right-4 z-[100] animate-in slide-in-from-top-10 fade-in duration-300">
      <div className="bg-slate-800/95 backdrop-blur-lg border border-slate-700/50 p-4 rounded-3xl shadow-2xl flex items-start gap-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
          activeNotification.type === 'event' ? 'bg-amber-500/20 text-amber-500' : 
          activeNotification.type === 'crowdfunding' ? 'bg-emerald-500/20 text-emerald-500' : 
          'bg-blue-500/20 text-blue-500'
        }`}>
          {activeNotification.type === 'event' ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/>
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.7c.09 1.14.95 1.83 2.14 1.83 1.3 0 2.22-.72 2.22-1.79 0-1.14-.94-1.63-2.6-2.14-2.18-.7-3.48-1.81-3.48-3.5 0-1.66 1.25-2.9 2.96-3.26V4h2.67v1.86c1.46.29 2.59 1.25 2.84 2.84h-1.72c-.17-.89-.9-1.54-2-1.54-1.07 0-1.96.65-1.96 1.63 0 1.05.97 1.5 2.65 2.06 2.22.75 3.42 1.84 3.42 3.59 0 1.6-1.18 2.87-2.85 3.25z"/>
            </svg>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-white font-bold text-sm truncate">{activeNotification.title}</h4>
            <span className="text-[10px] text-slate-400 whitespace-nowrap">{activeNotification.timeAgo}</span>
          </div>
          <p className="text-slate-300 text-xs mt-1 leading-snug">{activeNotification.message}</p>
        </div>
        <button 
          onClick={() => setActiveNotification(null)}
          className="text-slate-500 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};
