
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-b from-emerald-950 via-green-900 to-amber-950">
      <div className="relative">
        <div className="w-32 h-32 bg-amber-500 rounded-2xl rotate-45 animate-pulse flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.3)]">
          <div className="rotate-[-45deg] text-slate-900 font-black text-4xl">AE</div>
        </div>
        <div className="absolute -inset-4 border-2 border-emerald-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
      </div>
      <h1 className="mt-12 text-3xl font-extrabold tracking-tighter">
        AFRI<span className="text-amber-500">ENT</span> HUB
      </h1>
      <p className="mt-2 text-emerald-400/80 uppercase tracking-widest text-xs font-bold">
        By Ripen Projects for Africa
      </p>
    </div>
  );
};

export default SplashScreen;
