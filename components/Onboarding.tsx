
import React, { useState } from 'react';
import { AppView } from '../types';
import { GENRES, LOCATIONS } from '../constants';

interface OnboardingProps {
  setView: (v: AppView) => void;
  setLocation: (l: string) => void;
}

type OnboardingPhase = 'CAROUSEL' | 'KYC' | 'GENRES' | 'LOCATION';

const Onboarding: React.FC<OnboardingProps> = ({ setView, setLocation }) => {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<OnboardingPhase>('CAROUSEL');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [kycStatus, setKycStatus] = useState<'IDLE' | 'SCANNING' | 'VERIFIED'>('IDLE');

  const carouselItems = [
    {
      title: "Discover African Excellence",
      subtitle: "The best music, comedy, and film from Lagos to Nairobi.",
      icon: "🌍"
    },
    {
      title: "Live Every Moment",
      subtitle: "Book tickets to the hottest concerts and festivals across the continent.",
      icon: "🎫"
    },
    {
      title: "Support Your Creators",
      subtitle: "Back new projects directly through integrated fan-funding tools.",
      icon: "💎"
    }
  ];

  const handleNextCarousel = () => {
    if (step < 2) setStep(step + 1);
    else setPhase('KYC');
  };

  const handleKycVerification = () => {
    setKycStatus('SCANNING');
    setTimeout(() => {
      setKycStatus('VERIFIED');
      setTimeout(() => setPhase('GENRES'), 1500);
    }, 2000);
  };

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  if (phase === 'CAROUSEL') {
    return (
      <div className="h-full flex flex-col justify-between p-8 bg-slate-900 transition-all duration-500">
        <div className="mt-20">
          <div className="text-7xl mb-6 animate-bounce">{carouselItems[step].icon}</div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">{carouselItems[step].title}</h2>
          <p className="text-slate-400 text-lg leading-relaxed">{carouselItems[step].subtitle}</p>
        </div>

        <div className="mb-12">
          <div className="flex gap-2 mb-8">
            {carouselItems.map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-amber-500' : 'w-2 bg-slate-700'}`}></div>
            ))}
          </div>
          <button 
            onClick={handleNextCarousel}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-5 rounded-2xl shadow-lg transition-transform active:scale-95"
          >
            {step === 2 ? 'Let\'s Get Started' : 'Next'}
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'KYC') {
    return (
      <div className="h-full flex flex-col p-8 bg-slate-900">
        <div className="mt-12 flex-1">
          <h2 className="text-3xl font-bold text-white mb-2">Identity Verification</h2>
          <p className="text-slate-400 mb-8">To maintain trust and safety, we require a brief identity check before joining the network.</p>
          
          <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 relative overflow-hidden">
            {kycStatus === 'IDLE' && (
              <div className="flex flex-col items-center py-8">
                <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center text-4xl mb-6 border-4 border-slate-700">
                  📷
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Provide ID / OID</h3>
                <p className="text-slate-400 text-sm text-center">Scan your Government ID or Official ID document to verify your identity.</p>
              </div>
            )}
            
            {kycStatus === 'SCANNING' && (
              <div className="flex flex-col items-center py-8">
                <div className="relative w-32 h-20 bg-slate-900 rounded-xl mb-6 overflow-hidden border border-emerald-500/30">
                  <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 shadow-[0_0_10px_#10b981] animate-[scan_2s_ease-in-out_infinite]" />
                </div>
                <h3 className="text-emerald-400 font-bold text-lg mb-2 animate-pulse">Scanning Identity...</h3>
                <p className="text-slate-400 text-sm text-center">Please hold your ID steady in the frame.</p>
              </div>
            )}

            {kycStatus === 'VERIFIED' && (
              <div className="flex flex-col items-center py-8 animate-in zoom-in duration-300">
                <div className="w-24 h-24 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center text-5xl mb-6 border-4 border-emerald-500">
                  ✓
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Identity Verified</h3>
                <p className="text-emerald-400 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Trusted Member Status
                </p>
              </div>
            )}
          </div>
          
          <div className="mt-8 p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
            <p className="text-amber-500 text-sm font-medium flex items-center gap-2">
              <span className="text-lg">🛡️</span> Your data is encrypted and never shared.
            </p>
          </div>
        </div>

        <div className="mb-12">
          {kycStatus === 'IDLE' ? (
            <button 
              onClick={handleKycVerification}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-5 rounded-2xl shadow-lg transition-transform active:scale-95"
            >
              Start Verification
            </button>
          ) : (
             <button 
              onClick={() => setPhase('GENRES')}
              disabled={kycStatus === 'SCANNING'}
              className={`w-full font-bold py-5 rounded-2xl shadow-lg transition-all ${
                kycStatus === 'VERIFIED' ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              Continue
            </button>
          )}
          <button 
            onClick={() => setPhase('GENRES')}
            className="w-full text-slate-500 font-medium py-4 mt-2 hover:text-slate-300 transition-colors text-sm"
          >
            Skip for now
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'GENRES') {
    return (
      <div className="h-full flex flex-col p-8 bg-slate-900">
        <div className="mt-12 flex-1">
          <h2 className="text-3xl font-bold text-white mb-2">Tailor Your Feed</h2>
          <p className="text-slate-400 mb-8">Select 3 or more genres you love.</p>
          
          <div className="flex flex-wrap gap-3">
            {GENRES.map(genre => (
              <button
                key={genre}
                onClick={() => toggleGenre(genre)}
                className={`px-6 py-3 rounded-full border transition-all ${
                  selectedGenres.includes(genre) 
                  ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold' 
                  : 'border-slate-700 text-slate-400'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12">
           <button 
            onClick={() => setPhase('LOCATION')}
            disabled={selectedGenres.length < 3}
            className={`w-full font-bold py-5 rounded-2xl shadow-lg transition-transform active:scale-95 ${
              selectedGenres.length >= 3 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            {selectedGenres.length >= 3 ? 'Continue' : `Select ${Math.max(0, 3 - selectedGenres.length)} more`}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full p-8 flex flex-col bg-slate-900">
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-white mb-2">Location</h2>
        <p className="text-slate-400 mb-6">Where are you based?</p>
        <div className="grid grid-cols-1 gap-3">
          {LOCATIONS.map(loc => (
            <button
              key={loc}
              onClick={() => { setLocation(loc); setView(AppView.HOME); }}
              className="w-full p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 flex justify-between items-center group text-white"
            >
              <span>{loc}</span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
