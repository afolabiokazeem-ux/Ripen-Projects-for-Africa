
import React, { useState, useEffect, useRef } from 'react';
import { AppView } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface CreatorDashboardProps {
  setView: (v: AppView) => void;
}

const streamData = [
  { name: 'Mon', streams: 1200 },
  { name: 'Tue', streams: 1900 },
  { name: 'Wed', streams: 1500 },
  { name: 'Thu', streams: 2100 },
  { name: 'Fri', streams: 2800 },
  { name: 'Sat', streams: 3500 },
  { name: 'Sun', streams: 3100 },
];

const CreatorDashboard: React.FC<CreatorDashboardProps> = ({ setView }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [isUploading, setIsUploading] = useState(false);
  const [isLiveStreaming, setIsLiveStreaming] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ id: number; user: string; text: string; isTip: boolean }[]>([
    { id: 1, user: 'fanBoy99', text: 'Waiting for this! 🔥', isTip: false },
    { id: 2, user: 'musiclover', text: 'Let\'s goooo', isTip: false },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const stats = [
    { label: 'Streams', value: '12,540', change: '+12%', color: 'text-blue-400' },
    { label: 'Fan Tips', value: '₦450k', change: '+5%', color: 'text-emerald-400' },
    { label: 'Active Subs', value: '3,200', change: '+20%', color: 'text-amber-400' }
  ];

  const simulateUpload = () => {
    setIsUploading(true);
    setTimeout(() => setIsUploading(false), 3000);
  };

  useEffect(() => {
    if (isLiveStreaming) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isLiveStreaming]);

  // Simulated live chat incoming messages
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLiveStreaming) {
      const liveMessages = [
        { user: 'afrobeats_king', text: 'The setup is looking fresh! 🎤' },
        { user: 'lagos_nights', text: 'When is the new album dropping?' },
        { user: 'stargirl', text: '❤️❤️❤️❤️' },
        { user: 'davido_fan', text: 'Play that new track pls!', isTip: true }
      ];
      let i = 0;
      interval = setInterval(() => {
        if (i < liveMessages.length) {
          const msg = liveMessages[i];
          setChatMessages(prev => [...prev, { id: Date.now(), user: msg.user, text: msg.text, isTip: !!msg.isTip }]);
          i++;
        } else {
          clearInterval(interval);
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages(prev => [...prev, { id: Date.now(), user: 'Host (You)', text: newMessage, isTip: false }]);
      setNewMessage('');
    }
  };

  if (isLiveStreaming) {
    return (
      <div className="relative w-full h-full bg-black overflow-hidden flex flex-col justify-end isolate">
        {/* Video Placeholder */}
        <div className="absolute inset-0 z-0">
          <img src="https://picsum.photos/seed/live/400/850" className="w-full h-full object-cover opacity-90" alt="Live stream camera" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 inset-x-0 z-10 p-6 flex justify-between items-start">
          <div className="flex gap-3 items-center bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-4 py-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_12px_rgba(239,68,68,1)]" />
            <span className="text-white text-xs font-bold tracking-widest uppercase">Live</span>
            <div className="w-px h-4 bg-white/20 mx-1" />
            <span className="text-white text-xs flex items-center font-medium gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              1.2k
            </span>
          </div>
          <button 
            onClick={() => setIsLiveStreaming(false)}
            className="w-10 h-10 flex items-center justify-center bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Chat Overlay */}
        <div className="relative z-10 p-4 w-full h-[60%] flex flex-col justify-end pb-8">
          <div className="space-y-3 mb-4 overflow-y-auto no-scrollbar scroll-smooth flex-1 flex flex-col">
            <div className="mt-auto flex flex-col gap-3">
              {chatMessages.map(msg => (
                <div key={msg.id} className={`max-w-[90%] ${msg.isTip ? 'bg-amber-500/90 text-slate-900 border border-amber-400' : 'bg-black/30 text-white'} backdrop-blur-md rounded-2xl p-3 px-4 shadow-lg animate-in slide-in-from-bottom-2`}>
                  <span className={`font-bold text-xs ${msg.isTip ? 'text-slate-900 flex items-center gap-1.5' : 'text-amber-400'} block mb-0.5`}>
                    {msg.user} {msg.isTip && <><span className="w-1 h-1 rounded-full bg-slate-900" />💡 Tipped ₦5,000</>}
                  </span>
                  <span className="text-sm">{msg.text}</span>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
          </div>

          <div className="flex gap-2 items-center">
            <input 
              type="text" 
              placeholder="Send a message as Host..." 
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              className="flex-1 bg-black/40 backdrop-blur-md border border-white/20 rounded-full py-3.5 px-5 text-white placeholder:text-white/50 focus:outline-none focus:border-amber-500 transition-colors text-sm"
            />
            <button 
              onClick={handleSendMessage}
              className="w-12 h-12 flex items-center justify-center bg-amber-500 text-slate-900 rounded-full font-black shrink-0 hover:bg-amber-400 transition-colors"
            >
              <svg className="w-5 h-5 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-950 p-6 space-y-8 pb-32">
      <header className="flex justify-between items-center bg-slate-950 sticky top-0 py-4 z-20">
        <h2 className="text-2xl font-bold text-white">Creator Suite</h2>
        <div className="bg-amber-500 text-slate-950 px-3 py-1 rounded-full text-xs font-black uppercase">Pro Mode</div>
      </header>

      <div className="flex items-center gap-4 glass p-4 rounded-3xl">
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-amber-500 p-0.5 relative">
          <img src="https://picsum.photos/seed/creator1/150/150" alt="Creator Avatar" className="w-full h-full rounded-full object-cover" />
        </div>
        <div className="flex-1">
           <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
             Tems
             <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.25 15L6.5 12.75l1.41-1.41L10.75 14.17l7.59-7.59L19.75 8l-9 9z" />
             </svg>
           </h3>
           <p className="text-sm text-slate-400">Verified Top-Tier Artist</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl">
            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            <div className="flex justify-between items-end mt-1">
              <h3 className={`text-3xl font-black ${stat.color}`}>{stat.value}</h3>
              <span className="text-xs text-emerald-500 font-bold mb-1">{stat.change}</span>
            </div>
            <div className="w-full h-1 bg-slate-800 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-slate-700 w-2/3"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Audience Growth Chart */}
      <section className="space-y-4">
        <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Audience Growth</h3>
        <div className="glass p-6 rounded-3xl h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={streamData}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
              <Tooltip 
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff' }}
              />
              <Bar dataKey="streams" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Action Center */}
      <section className="space-y-4">
        <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Content Management</h3>
        <button 
          onClick={simulateUpload}
          disabled={isUploading}
          className="w-full p-6 bg-slate-900 border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center gap-3 transition-colors hover:border-emerald-500/50"
        >
          {isUploading ? (
            <>
              <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-emerald-500 font-bold">Uploading "My New Hit Single"...</span>
            </>
          ) : (
            <>
              <div className="text-3xl">📤</div>
              <span className="font-bold text-white">Upload New Content</span>
              <span className="text-xs text-slate-500">Audio, Video, or Event Stream</span>
            </>
          )}
        </button>
      </section>

      {/* Fan Interaction */}
      <section className="space-y-4">
        <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Engagement Tools</h3>
        <div className="flex gap-4">
          <button className="flex-1 bg-slate-900 text-white p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-slate-800 transition-colors">
            <span className="text-xl">📊</span>
            <span className="text-xs font-bold">Start Poll</span>
          </button>
          <button 
            onClick={() => setIsLiveStreaming(true)}
            className="flex-1 bg-amber-500 text-slate-950 p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
          >
            <span className="text-xl">🔴</span>
            <span className="text-xs font-bold uppercase">Go Live!</span>
          </button>
          <button className="flex-1 bg-slate-900 text-white p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-slate-800 transition-colors">
            <span className="text-xl">💰</span>
            <span className="text-xs font-bold">Mass Tip</span>
          </button>
        </div>
      </section>

      {/* Subscription Tiers */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Subscription Tiers</h3>
          <button className="text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors">
            + New Tier
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-900 border border-[#cd7f32] p-5 rounded-3xl relative overflow-hidden hover:bg-slate-800 transition-colors cursor-pointer group">
             <div className="absolute inset-0 bg-gradient-to-r from-[#cd7f32]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute top-0 right-0 p-4">
                 <button className="text-slate-500 hover:text-white transition-colors" aria-label="Edit Tier">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                 </button>
             </div>
             <div className="relative">
               <p className="font-black text-[#cd7f32] tracking-wider text-sm uppercase flex items-center gap-2">Bronze Fans</p>
               <h4 className="text-2xl font-bold text-white mt-1">₦2,500<span className="text-sm text-slate-500 font-medium">/mo</span></h4>
               <p className="text-xs text-slate-400 mt-2 line-clamp-2">Exclusive behind-the-scenes content and early ticket access.</p>
               <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-white bg-slate-800 px-3 py-1.5 rounded-full uppercase tracking-wider">1,204 Active</span>
               </div>
             </div>
          </div>

          <div className="bg-slate-900 border border-slate-300 p-5 rounded-3xl relative overflow-hidden hover:bg-slate-800 transition-colors cursor-pointer group">
             <div className="absolute inset-0 bg-gradient-to-r from-slate-300/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute top-0 right-0 p-4">
                 <button className="text-slate-500 hover:text-white transition-colors" aria-label="Edit Tier">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                 </button>
             </div>
             <div className="relative">
               <p className="font-black text-slate-300 tracking-wider text-sm uppercase flex items-center gap-2">Silver Squad</p>
               <h4 className="text-2xl font-bold text-white mt-1">₦5,000<span className="text-sm text-slate-500 font-medium">/mo</span></h4>
               <p className="text-xs text-slate-400 mt-2 line-clamp-2">Bronze perks + exclusive monthly live Q&A sessions.</p>
               <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-white bg-slate-800 px-3 py-1.5 rounded-full uppercase tracking-wider">856 Active</span>
               </div>
             </div>
          </div>

          <div className="bg-slate-900 border border-amber-400 p-5 rounded-3xl relative overflow-hidden hover:bg-slate-800 transition-colors cursor-pointer group">
             <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute top-0 right-0 p-4">
                 <button className="text-slate-500 hover:text-white transition-colors" aria-label="Edit Tier">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                 </button>
             </div>
             <div className="relative">
               <p className="font-black text-amber-400 tracking-wider text-sm uppercase flex items-center gap-2">Gold VIP</p>
               <h4 className="text-2xl font-bold text-white mt-1">₦15,000<span className="text-sm text-slate-500 font-medium">/mo</span></h4>
               <p className="text-xs text-slate-400 mt-2 line-clamp-2">Silver perks + VIP merch drops and meet & greet lotteries.</p>
               <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-white bg-slate-800 px-3 py-1.5 rounded-full uppercase tracking-wider">340 Active</span>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="glass p-6 rounded-3xl">
        <h4 className="font-bold text-white mb-4">Recent Payouts</h4>
        <div className="space-y-4">
          {[1,2].map(i => (
            <div key={i} className="flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-900/50 rounded-xl flex items-center justify-center text-emerald-500">₦</div>
                <div>
                  <p className="text-sm font-bold">Weekly Stream Revenue</p>
                  <p className="text-[10px] text-slate-500">Dec {12 + i}, 2025</p>
                </div>
              </div>
              <span className="font-bold text-emerald-400">+₦42,000</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CreatorDashboard;

