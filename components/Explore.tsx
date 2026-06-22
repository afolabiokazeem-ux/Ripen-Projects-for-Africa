
import React, { useState } from 'react';
import { AppView } from '../types';
import { GENRES } from '../constants';

interface ExploreProps {
  setView: (v: AppView) => void;
}

const mockSearchData = [
  { id: 1, title: 'Burna Boy Live at MSG', creator: 'Burna Boy', type: 'Live Event', icon: '🎫' },
  { id: 2, title: 'Brotherhood', creator: 'Jade Osiberu', type: 'Film', icon: '🎬' },
  { id: 3, title: 'Naija Renaissance World Tour', creator: 'Various Artists', type: 'Live Event', icon: '🎫' },
  { id: 4, title: 'Bovi: Naughty by Nature', creator: 'Bovi', type: 'Comedy', icon: '🤣' },
  { id: 5, title: 'Amapiano Grooves', creator: 'DJ Maphorisa', type: 'Music', icon: '🎹' },
  { id: 6, title: 'Asake: Work of Art', creator: 'Asake', type: 'Music', icon: '🎵' },
  { id: 7, title: 'Gangs of Lagos', creator: 'Jade Osiberu', type: 'Film', icon: '🎬' },
  { id: 8, title: 'Basketmouth Live', creator: 'Basketmouth', type: 'Comedy', icon: '🤣' }
];

const Explore: React.FC<ExploreProps> = ({ setView }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'Afrobeat', color: 'bg-orange-600', icon: '🎵' },
    { name: 'Nollywood', color: 'bg-purple-600', icon: '🎬' },
    { name: 'Comedy', color: 'bg-yellow-600', icon: '🤣' },
    { name: 'Amapiano', color: 'bg-blue-600', icon: '🎹' },
    { name: 'Documentary', color: 'bg-emerald-600', icon: '📹' },
    { name: 'Live Events', color: 'bg-pink-600', icon: '🎫' },
  ];

  const searchResults = searchQuery.trim() !== '' 
    ? mockSearchData.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.type.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-full bg-slate-950 p-6 space-y-8 animate-in fade-in duration-500 pb-24">
      <header>
        <h2 className="text-3xl font-black">Explore</h2>
        <p className="text-slate-400">Discover the pulse of Africa</p>
      </header>

      {/* Search Bar */}
      <div className="relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors">🔍</span>
        <input 
          type="text" 
          placeholder="Search artists, movies, or events..." 
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-amber-500 transition-all text-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {searchQuery.trim() !== '' ? (
        <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center bg-slate-900 p-4 rounded-2xl">
            <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs">Search Results</h3>
            <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded-full">{searchResults.length} found</span>
          </div>
          
          <div className="space-y-3">
            {searchResults.length > 0 ? (
              searchResults.map(result => (
                <div key={result.id} className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center gap-4 hover:border-slate-700 transition-colors cursor-pointer">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-2xl">
                    {result.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-bold truncate text-sm">{result.title}</h4>
                    <p className="text-slate-400 text-xs truncate mt-0.5">{result.creator} • {result.type}</p>
                  </div>
                  <button className="text-slate-500 hover:text-white transition-colors">
                    <span className="text-xl">›</span>
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <span className="text-4xl">🏜️</span>
                <p className="text-slate-400 mt-4 text-sm">No results found for "{searchQuery}"</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-4 text-xs font-bold text-amber-500 hover:text-amber-400"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Category Grid */}
          <section className="space-y-4">
            <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs">Categories</h3>
            <div className="grid grid-cols-2 gap-4">
              {categories.map((cat) => (
                <button 
                  key={cat.name}
                  className={`${cat.color} h-32 rounded-3xl p-4 flex flex-col justify-between items-start text-left shadow-lg transform transition-transform active:scale-95`}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="font-bold text-white text-lg leading-tight">{cat.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Suggested Artists */}
          <section className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs">Trending Creators</h3>
              <button className="text-amber-500 text-xs font-bold">See All</button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex-shrink-0 flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-2 border-amber-500 p-0.5">
                    <img src={`https://picsum.photos/seed/art${i}/100/100`} className="w-full h-full rounded-full object-cover" alt="Artist" />
                  </div>
                  <span className="text-[10px] font-bold">Artist {i}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Explore;
