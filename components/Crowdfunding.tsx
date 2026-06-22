
import React, { useState } from 'react';
import { AppView } from '../types';
import PaymentGateway from './PaymentGateway';

interface CrowdfundingProps {
  setView: (v: AppView) => void;
}

const CircularProgress = ({ percentage }: { percentage: number }) => (
  <div className="relative w-14 h-14 flex items-center justify-center bg-black/60 backdrop-blur-md rounded-full shadow-lg border border-white/10">
    <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
      <path
        className="text-slate-700"
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]"
        strokeDasharray={`${percentage}, 100`}
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
    <span className="absolute text-[11px] font-black text-white">{percentage}%</span>
  </div>
);

const Crowdfunding: React.FC<CrowdfundingProps> = ({ setView }) => {
  const [isFunding, setIsFunding] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [currentAmount, setCurrentAmount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(() => {
    const followed = JSON.parse(localStorage.getItem('afrient_followed_creators') || '[]');
    return followed.some((c: any) => c.id === 'naija-renaissance');
  });
  const [comments, setComments] = useState<{ id: number; user: string; text: string; isBacker?: boolean }[]>([
    { id: 1, user: 'stargirl22', text: 'Can\'t wait for the tour! 🔥', isBacker: true },
    { id: 2, user: 'lagos_boy', text: 'Supporting from day one.', isBacker: false },
  ]);
  const [newComment, setNewComment] = useState('');

  const handleFundClick = (amount: number) => {
    setCurrentAmount(amount);
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    setSuccess(true);
  };

  const handlePostComment = () => {
    if (newComment.trim()) {
      setComments([...comments, { id: Date.now(), user: 'You', text: newComment, isBacker: true }]);
      setNewComment('');
    }
  };

  if (success) {
    return (
      <div className="h-full bg-slate-950 p-8 flex flex-col items-center justify-center text-center">
        <div className="w-32 h-32 bg-amber-500 rounded-full flex items-center justify-center text-5xl animate-bounce mb-8">💎</div>
        <h2 className="text-3xl font-black mb-4">You're a Patron!</h2>
        <p className="text-slate-400 mb-8">You just backed "Naija Renaissance" tour. Exclusive behind-the-scenes content unlocked.</p>
        <button onClick={() => setView(AppView.HOME)} className="w-full py-4 bg-slate-800 rounded-2xl font-bold">Explore Perks</button>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-950 pb-20">
      <div className="h-64 relative">
        <img src="https://picsum.photos/seed/funding/800/600" className="w-full h-full object-cover" alt="Project" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-900/50"></div>
        <button onClick={() => setView(AppView.HOME)} className="absolute top-6 left-6 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors">←</button>
        <div className="absolute top-4 right-4">
          <CircularProgress percentage={75} />
        </div>
      </div>

      <div className="p-6 space-y-8">
        <div>
          <div className="flex items-start justify-between">
            <span className="bg-amber-500 text-slate-950 px-3 py-1 rounded-full text-[10px] font-black uppercase">Featured Project</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setCurrentAmount(1000);
                  setShowPayment(true);
                }}
                className="px-4 py-1.5 rounded-full text-xs font-bold transition-colors bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 border border-amber-500/30"
              >
                💸 Quick Tip
              </button>
              <button 
                onClick={() => {
                  const isNowFollowing = !isFollowing;
                  setIsFollowing(isNowFollowing);
                  
                  const followed = JSON.parse(localStorage.getItem('afrient_followed_creators') || '[]');
                  if (isNowFollowing) {
                    localStorage.setItem('afrient_followed_creators', JSON.stringify([...followed, { id: 'naija-renaissance', name: 'Naija Renaissance World Tour', category: 'EVENT' }]));
                  } else {
                    localStorage.setItem('afrient_followed_creators', JSON.stringify(followed.filter((c: any) => c.id !== 'naija-renaissance')));
                  }
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${isFollowing ? 'bg-slate-800 text-emerald-500 border border-emerald-500/50' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
              >
                {isFollowing ? '✓ Following' : '+ Follow'}
              </button>
            </div>
          </div>
          <h2 className="text-3xl font-black mt-4 text-white">Naija Renaissance World Tour</h2>
          <p className="text-slate-400 mt-2">The continent's biggest stars are uniting for a 12-city tour. We need your help to bring the production to a world-class level.</p>
        </div>

        {/* Funding Progress (Linear) */}
        <div className="glass p-6 rounded-3xl border border-amber-500/20 shadow-lg shadow-amber-500/5">
          <div className="flex justify-between items-end mb-4 text-white">
            <div>
              <p className="text-slate-400 text-sm">Raised</p>
              <h3 className="text-2xl font-black text-amber-500">₦750,000</h3>
            </div>
            <div className="text-right">
                <p className="text-slate-400 text-sm">Goal</p>
                <p className="font-bold">₦1,000,000</p>
            </div>
          </div>
          <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 w-3/4 animate-pulse"></div>
          </div>
          <div className="flex justify-between mt-4 text-xs font-bold text-slate-500">
            <span>75% Funded</span>
            <span>22 Days Left</span>
          </div>
        </div>

        {/* Reward Tiers */}
        <section className="space-y-4">
          <h4 className="font-bold text-lg text-white">Choose Your Perk</h4>
          {[
            { price: '₦5,000', rawPrice: 5000, title: 'Digital Supporter', perk: 'Exclusive wallpaper + Digital Tour Book' },
            { price: '₦25,000', rawPrice: 25000, title: 'Super Fan', perk: 'Early Access + Signed Poster + Name in credits' },
            { price: '₦100,000', rawPrice: 100000, title: 'Legendary Patron', perk: 'Backstage Pass + Private Listening Party access' }
          ].map((tier, i) => (
            <button 
              key={i} 
              onClick={() => handleFundClick(tier.rawPrice)}
              disabled={isFunding}
              className="w-full p-6 bg-slate-900 rounded-3xl text-left border border-slate-800 hover:border-emerald-500/50 transition-all flex justify-between items-center group shadow-md"
            >
              <div>
                <p className="text-emerald-500 font-black">{tier.price}</p>
                <p className="font-bold text-lg text-white">{tier.title}</p>
                <p className="text-xs text-slate-500 mt-1">{tier.perk}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                +
              </div>
            </button>
          ))}
        </section>

        {/* Comments Section */}
        <section className="space-y-4 pt-6 border-t border-slate-800">
          <h4 className="font-bold text-lg text-white">Supporter Comments</h4>
          <div className="space-y-4 max-h-64 overflow-y-auto custom-scrollbar pr-2">
            {comments.map(c => (
              <div key={c.id} className="bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-sm animate-in slide-in-from-bottom-2">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-amber-500 text-sm">{c.user}</p>
                  {c.isBacker && (
                    <span className="bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1">
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.25 15L6.5 12.75l1.41-1.41L10.75 14.17l7.59-7.59L19.75 8l-9 9z" />
                      </svg>
                      Backer
                    </span>
                  )}
                </div>
                <p className="text-white text-sm mt-1">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handlePostComment();
              }}
              placeholder="Leave a message of support..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button 
              onClick={handlePostComment}
              disabled={!newComment.trim()}
              className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold px-6 rounded-xl transition-colors shrink-0"
            >
              Post
            </button>
          </div>
        </section>

        {/* More Active Projects */}
        <section className="space-y-4 pt-6 border-t border-slate-800">
          <h4 className="font-bold text-lg text-white">More Active Projects</h4>
          <div className="grid grid-cols-1 gap-4">
            {[
              { title: 'Docu-Series: Sounds of Accra', goal: '45%', img: 'accra', days: 12, percent: 45 },
              { title: 'Independent Sci-Fi Short', goal: '88%', img: 'film', days: 3, percent: 88 },
            ].map((proj, i) => (
              <div key={i} className="relative h-40 w-full overflow-hidden rounded-3xl group cursor-pointer border border-slate-800 hover:border-amber-500/40 transition-colors">
                <img src={`https://picsum.photos/seed/${proj.img}/600/300`} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={proj.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
                <div className="absolute top-3 right-3">
                  <CircularProgress percentage={proj.percent} />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h5 className="font-bold text-white text-lg leading-tight">{proj.title}</h5>
                  <p className="text-[10px] text-slate-300 font-medium mt-1">{proj.days} Days Left to Fund</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {showPayment && (
        <PaymentGateway 
          amount={currentAmount} 
          onSuccess={handlePaymentSuccess} 
          onCancel={() => setShowPayment(false)} 
          description="Naija Renaissance World Tour Support"
        />
      )}
    </div>
  );
};

export default Crowdfunding;
