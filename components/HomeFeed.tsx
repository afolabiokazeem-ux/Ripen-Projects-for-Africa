
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';
import { MOCK_CONTENT } from '../constants';

interface HomeFeedProps {
  setView: (v: AppView) => void;
  location: string;
}

const HomeFeed: React.FC<HomeFeedProps> = ({ setView, location }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [feedData, setFeedData] = useState(MOCK_CONTENT);

  useEffect(() => {
    const cachedData = localStorage.getItem('afrient_home_feed');
    if (cachedData) {
      try {
        setFeedData(JSON.parse(cachedData));
      } catch (err) {
        console.error('Error parsing cached feed:', err);
      }
    } else {
      localStorage.setItem('afrient_home_feed', JSON.stringify(MOCK_CONTENT));
    }
  }, []);

  const handleShare = async (shareData: { title: string; text: string; url: string }) => {
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
        alert('Link copied to clipboard!');
      }
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };

  return (
    <div className="min-h-full bg-slate-950 p-6 space-y-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <p className="text-emerald-500 text-sm font-bold uppercase tracking-widest">Discovering in</p>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            {location} <span className="text-sm bg-slate-800 px-2 py-1 rounded text-slate-400 font-normal">Switch</span>
          </h2>
        </div>
        <button 
          onClick={() => setView(AppView.PROFILE)}
          className="w-12 h-12 bg-emerald-800/50 rounded-full flex items-center justify-center border border-emerald-500/30 overflow-hidden hover:scale-105 transition-transform shadow-lg"
          aria-label="View Profile"
        >
          <img src="https://picsum.photos/seed/user/100/100" alt="profile" />
        </button>
      </header>

      {/* Search Bar */}
      <div className="relative mb-8">
        <input 
          type="text" 
          placeholder="Search artists, events, comedy..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all shadow-inner"
        />
        <svg 
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* Featured Banner */}
      <div className="relative h-48 w-full rounded-3xl overflow-hidden shadow-2xl group cursor-pointer" onClick={() => setView(AppView.CROWDFUNDING)}>
        <img src="https://picsum.photos/seed/promo/800/400" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="promo" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div>
            <span className="bg-amber-500 text-slate-950 px-2 py-0.5 rounded text-[10px] font-black uppercase mb-1 inline-block">Crowdfunding</span>
            <h3 className="text-lg font-bold">New Album: Burna Boy Live in Lagos</h3>
            <p className="text-xs text-slate-300">Support the tour and unlock VIP perks.</p>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleShare({
                title: 'New Album: Burna Boy Live in Lagos',
                text: 'Support the tour and unlock VIP perks on AfriEntAr!',
                url: window.location.href,
              });
            }}
            className="w-10 h-10 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors shadow-lg"
            aria-label="Share featured event"
          >
            ➦
          </button>
        </div>
      </div>

      {/* Creators Spotlight */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="text-xl font-bold text-white border-l-4 border-amber-500 pl-2">Creators Spotlight</h3>
          <button className="text-emerald-500 text-xs font-bold uppercase tracking-widest">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 px-2 custom-scrollbar">
          {[
            { name: 'Tems', role: 'Musician', img: '1', followers: '1.2M' },
            { name: 'Sabinus', role: 'Comedian', img: '2', followers: '3.4M' },
            { name: 'Asake', role: 'Musician', img: '3', followers: '2.1M' },
            { name: 'Kunle', role: 'Director', img: '4', followers: '800K' },
          ].map((creator, i) => (
            <div key={i} className="flex-shrink-0 w-32 glass p-4 rounded-3xl flex flex-col items-center gap-3 snap-center cursor-pointer hover:bg-slate-800/80 transition-colors">
              <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-amber-500 to-emerald-500">
                <img src={`https://picsum.photos/seed/creator${creator.img}/150/150`} alt={creator.name} className="w-full h-full rounded-full object-cover border-2 border-slate-900" />
              </div>
              <div className="text-center">
                <h4 className="font-bold text-white text-sm flex items-center justify-center gap-1">
                  {creator.name}
                  {['Tems', 'Asake'].includes(creator.name) && (
                    <svg className="w-4 h-4 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.25 15L6.5 12.75l1.41-1.41L10.75 14.17l7.59-7.59L19.75 8l-9 9z" />
                    </svg>
                  )}
                </h4>
                <p className="text-[10px] text-slate-400">{creator.role}</p>
                <p className="text-[10px] text-amber-500 font-bold mt-1">{creator.followers}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Content Feed */}
      <section className="space-y-6">
        <h3 className="text-xl font-bold text-white px-2 border-l-4 border-amber-500">
          {searchQuery ? 'Search Results' : 'Trending Now'}
        </h3>
        
        {feedData.filter(item => 
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.location.toLowerCase().includes(searchQuery.toLowerCase())
        ).length === 0 ? (
          <div className="text-center py-12 px-4 glass rounded-3xl">
            <p className="text-slate-400 text-lg">No results found for "{searchQuery}"</p>
            <p className="text-slate-500 text-sm mt-2">Try searching for a different artist, event, or genre.</p>
          </div>
        ) : (
          feedData.filter(item => 
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.location.toLowerCase().includes(searchQuery.toLowerCase())
          ).map((item) => (
          <div key={item.id} className="glass rounded-3xl overflow-hidden group">
            <div className="relative aspect-[4/3]">
              <img src={item.image} className="w-full h-full object-cover" alt={item.title} />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                <button className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white text-3xl shadow-xl transition-transform hover:scale-110">
                  ▶
                </button>
              </div>
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                {item.type}
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-bold text-white">{item.title}</h4>
                  <p className="text-slate-400 text-sm flex items-center gap-1">
                    {item.artist}
                    <svg className="w-4 h-4 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-label="Verified Creator">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.25 15L6.5 12.75l1.41-1.41L10.75 14.17l7.59-7.59L19.75 8l-9 9z" />
                    </svg>
                    • {item.location}
                  </p>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-amber-500 font-bold">{item.likes}</span>
                    <span className="text-[10px] text-slate-500 uppercase">Likes</span>
                </div>
              </div>
              
              <div className="flex gap-4">
                {item.isBookable ? (
                  <button 
                    onClick={() => setView(AppView.BOOKING)}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-2xl transition-colors shadow-lg"
                  >
                    Book Ticket
                  </button>
                ) : (
                  <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 rounded-2xl transition-colors">
                    Stream Now
                  </button>
                )}
                <button className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-xl hover:bg-slate-700">
                  ♡
                </button>
                <button 
                  onClick={() => handleShare({
                    title: `Check out ${item.title} by ${item.artist} on AfriEntAr!`,
                    text: `Don't miss ${item.title} in ${item.location}.`,
                    url: window.location.href,
                  })}
                  className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-xl hover:bg-slate-700 active:bg-slate-600 transition-colors"
                  aria-label={`Share ${item.title}`}
                >
                  ➦
                </button>
              </div>
            </div>
          </div>
        )))}
      </section>

      {/* Sponsor Banner */}
      <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-[10px] text-blue-300 uppercase font-bold tracking-widest">Sponsored by MTN</span>
          <h4 className="text-xl font-bold mt-1">Get 5GB Data for Streaming</h4>
          <button className="mt-4 px-6 py-2 bg-white text-blue-900 font-bold rounded-xl text-sm">Claim Offer</button>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
      </div>
    </div>
  );
};

export default HomeFeed;
