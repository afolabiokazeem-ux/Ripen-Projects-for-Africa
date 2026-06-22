import React, { useState, useEffect } from 'react';

interface PaymentGatewayProps {
  amount: number | string;
  onSuccess: () => void;
  onCancel: () => void;
  description?: string;
}

const PaymentGateway: React.FC<PaymentGatewayProps> = ({ amount, onSuccess, onCancel, description }) => {
  const [loadingMsg, setLoadingMsg] = useState('Initializing secure connection...');
  const [step, setStep] = useState<'init' | 'form' | 'processing'>('init');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep('form');
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setLoadingMsg('Processing payment...');
    
    setTimeout(() => {
      setLoadingMsg('Verifying with bank...');
    }, 1500);

    setTimeout(() => {
      setLoadingMsg('Payment successful!');
    }, 3000);

    setTimeout(() => {
      onSuccess();
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col relative">
        <button 
          onClick={onCancel}
          disabled={step === 'processing'}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white disabled:opacity-50 transition-colors"
        >
          ×
        </button>

        <div className="p-6 pb-0">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center font-bold text-white">
              A
            </div>
            <h3 className="font-bold text-white text-lg">AfriPay Secure Checkout</h3>
          </div>
          
          <div className="mb-6">
            <p className="text-slate-400 text-sm">{description || 'Payment for AfriEntAr Services'}</p>
            <p className="text-3xl font-black text-white mt-1">₦{amount.toLocaleString()}</p>
          </div>
        </div>

        {step === 'init' || step === 'processing' ? (
          <div className="p-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-12 h-12 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></div>
            <p className="text-slate-400 animate-pulse">{loadingMsg}</p>
          </div>
        ) : (
          <form onSubmit={handlePay} className="p-6 pt-0 space-y-4 animate-in slide-in-from-bottom-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Card Number</label>
              <input 
                type="text" 
                required
                maxLength={19}
                placeholder="0000 0000 0000 0000" 
                value={cardNumber}
                onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 '))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Expiry (MM/YY)</label>
                <input 
                  type="text" 
                  required
                  maxLength={5}
                  placeholder="MM/YY" 
                  value={expiry}
                  onChange={e => {
                    let val = e.target.value.replace(/\D/g, '');
                    if (val.length >= 2) val = val.substring(0, 2) + '/' + val.substring(2);
                    setExpiry(val);
                  }}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">CVV</label>
                <input 
                  type="text" 
                  required
                  maxLength={3}
                  placeholder="123" 
                  value={cvv}
                  onChange={e => setCvv(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>
            
            <div className="pt-4">
              <button 
                type="submit"
                disabled={cardNumber.length < 16 || expiry.length < 5 || cvv.length < 3}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 py-4 rounded-xl font-bold text-white transition-colors"
              >
                Pay ₦{amount.toLocaleString()}
              </button>
            </div>
            <p className="text-center text-[10px] text-slate-500 flex items-center justify-center gap-1 mt-2">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
              </svg>
              Secured by AfriPay
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default PaymentGateway;
