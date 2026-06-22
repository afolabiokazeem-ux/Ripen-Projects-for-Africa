
import React from 'react';
import { AppView } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

interface BrandDashboardProps {
  setView: (v: AppView) => void;
}

const engagementData = [
  { day: 'Dec 01', engagement: 4000 },
  { day: 'Dec 02', engagement: 7000 },
  { day: 'Dec 03', engagement: 4500 },
  { day: 'Dec 04', engagement: 9000 },
  { day: 'Dec 05', engagement: 6500 },
  { day: 'Dec 06', engagement: 8500 },
  { day: 'Dec 07', engagement: 5500 },
  { day: 'Dec 08', engagement: 10000 },
  { day: 'Dec 09', engagement: 7500 },
  { day: 'Dec 10', engagement: 9500 },
];

const genreData = [
  { name: 'Afrobeats', value: 85, color: '#3b82f6' },
  { name: 'Amapiano', value: 65, color: '#10b981' },
  { name: 'Highlife', value: 45, color: '#f59e0b' },
  { name: 'Bongo', value: 30, color: '#8b5cf6' },
  { name: 'Gengetone', value: 20, color: '#ec4899' },
];

const BrandDashboard: React.FC<BrandDashboardProps> = ({ setView }) => {
  return (
    <div className="min-h-full bg-slate-950 p-6 space-y-8">
      <header>
          <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-xs font-bold text-blue-500 uppercase">Sponsorship Insights</span>
          </div>
        <h2 className="text-2xl font-bold">Campaign Performance</h2>
      </header>

      {/* Hero Analytics Card */}
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-8 rounded-[2.5rem] border border-indigo-500/20 shadow-xl">
        <p className="text-indigo-300 text-sm font-medium">Total Campaign Reach</p>
        <h3 className="text-5xl font-black mt-2">1.2M <span className="text-lg font-normal text-slate-500">Users</span></h3>
        <div className="flex gap-4 mt-8">
            <div className="flex-1">
                <p className="text-xs text-slate-500">Conversions</p>
                <p className="text-xl font-bold">12.4%</p>
            </div>
            <div className="flex-1">
                <p className="text-xs text-slate-500">Engagement</p>
                <p className="text-xl font-bold">8.1k</p>
            </div>
        </div>
      </div>

      {/* Daily Engagement Trend Chart */}
      <section className="glass p-6 rounded-3xl">
        <h4 className="font-bold mb-6">Daily Engagement Trend</h4>
        <div className="h-40 w-full mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={engagementData}>
              <defs>
                <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#818cf8' }}
              />
              <Area type="monotone" dataKey="engagement" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorEngagement)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            <span>Dec 01</span>
            <span>Dec 10</span>
        </div>
      </section>

      {/* Top Performing Genres Chart */}
      <section className="glass p-6 rounded-3xl">
        <h4 className="font-bold mb-6">Top Performing Genres</h4>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={genreData} layout="vertical" >
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} width={80} />
              <Tooltip 
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff' }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                {genreData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Ad Inventory */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
            <h4 className="font-bold">Active Placements</h4>
            <button className="text-blue-400 text-xs font-bold underline">Add New</button>
        </div>
        
        <div className="space-y-3">
          {[
            { name: 'Home Feed Interstitial', status: 'Active', roi: '14.2x' },
            { name: 'Artist Spotlight Banner', status: 'Active', roi: '9.8x' },
            { name: 'Mega Concert Main Sponsor', status: 'Paused', roi: 'N/A' }
          ].map((ad, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex justify-between items-center">
              <div>
                <p className="font-bold text-sm">{ad.name}</p>
                <p className={`text-[10px] font-black uppercase ${ad.status === 'Active' ? 'text-emerald-500' : 'text-slate-500'}`}>{ad.status}</p>
              </div>
              <div className="text-right">
                  <p className="text-slate-400 text-[10px] uppercase font-bold">ROI</p>
                  <p className="font-black text-amber-500">{ad.roi}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BrandDashboard;
