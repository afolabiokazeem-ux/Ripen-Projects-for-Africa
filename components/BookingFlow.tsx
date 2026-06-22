
import React, { useState } from 'react';
import { AppView } from '../types';
import PaymentGateway from './PaymentGateway';

interface BookingFlowProps {
  setView: (v: AppView) => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ setView }) => {
  const [step, setStep] = useState(1);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [ticketType, setTicketType] = useState('Regular');
  const [showPayment, setShowPayment] = useState(false);

  const rows = 6;
  const cols = 8;
  const totalSeats = rows * cols;
  
  // prices based on type
  const getPriceMultiplier = (type: string) => {
    if (type.includes('VIP')) return 15000;
    if (type.includes('Early Bird')) return 3500;
    return 5000; // Regular
  };

  const totalPrice = selectedSeats.length * getPriceMultiplier(ticketType);

  const toggleSeat = (id: number) => {
    setSelectedSeats(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleBooking = () => {
    setShowPayment(true);
  };

  const onPaymentSuccess = () => {
    setShowPayment(false);
    setStep(4);
  };

  const downloadTicket = () => {
    const ticketInfo = `
      AFRIENTAR - BOOKING CONFIRMATION
      Event: Mega Concert Night
      Tier: ${ticketType}
      Seats: ${selectedSeats.join(', ')}
      Total Paid: ₦${selectedSeats.length * 5000}
      Date: Dec 24, 2025
      Location: Lagos, Nigeria
      Booking ID: AE-${Math.random().toString(36).substr(2, 9).toUpperCase()}
    `;
    const blob = new Blob([ticketInfo], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'AfriEntAr_Ticket.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (step === 4) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-slate-950 p-8 text-center animate-in fade-in zoom-in duration-700">
        <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-4xl mb-6 animate-bounce" aria-hidden="true">
          ✓
        </div>
        <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
        <p className="text-slate-400 mb-8">Your ticket is ready. Present this QR code at the entrance.</p>
        
        <div className="bg-white p-6 rounded-3xl shadow-[0_0_50px_rgba(255,255,255,0.1)] mb-8" role="img" aria-label="Electronic ticket QR code">
          {/* Simulated QR Code */}
          <div className="grid grid-cols-4 gap-2 w-48 h-48">
            {Array.from({length: 16}).map((_, i) => (
              <div key={i} className={`rounded-sm ${Math.random() > 0.4 ? 'bg-slate-950' : 'bg-transparent'}`}></div>
            ))}
          </div>
        </div>

        <div className="w-full space-y-4">
          <button 
            onClick={downloadTicket}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-transform active:scale-95"
            aria-label="Download ticket as a file"
          >
            <span>📥</span> Download Ticket
          </button>
          <button 
            onClick={() => setView(AppView.HOME)}
            className="w-full bg-slate-800 text-white font-bold py-4 rounded-2xl"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-950 p-6">
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => setView(AppView.HOME)} 
          className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-xl hover:bg-slate-800"
          aria-label="Go back to home"
        >
          ←
        </button>
        <h2 className="text-xl font-bold">Book: Mega Concert</h2>
      </header>

      {step === 1 ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section>
            <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">Select Ticket Tier</h3>
            <div className="grid grid-cols-1 gap-4" role="radiogroup" aria-label="Ticket tiers">
              {['Regular - ₦5,000', 'VIP - ₦15,000', 'Early Bird - ₦3,500'].map(tier => (
                <button
                  key={tier}
                  onClick={() => setTicketType(tier)}
                  aria-checked={ticketType === tier}
                  role="radio"
                  className={`p-6 rounded-3xl border text-left transition-all ${
                    ticketType === tier ? 'border-amber-500 bg-amber-500/10' : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                  }`}
                >
                  <p className="font-bold text-lg">{tier}</p>
                  <p className="text-xs text-slate-500 mt-1">Includes access to main stage and floor.</p>
                </button>
              ))}
            </div>
          </section>
          <button 
            onClick={() => setStep(2)} 
            className="w-full bg-emerald-600 py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-emerald-500 transition-colors"
          >
            Select Seats
          </button>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="w-full h-8 bg-slate-800 rounded-t-full flex items-center justify-center text-[10px] text-slate-500 uppercase tracking-[0.3em] mb-12">Stage</div>
          
          <div className="grid grid-cols-8 gap-2 px-4" aria-label="Seat selection grid">
            {Array.from({length: totalSeats}).map((_, i) => (
              <button
                key={i}
                onClick={() => toggleSeat(i)}
                aria-label={`Seat ${i + 1}`}
                aria-pressed={selectedSeats.includes(i)}
                className={`aspect-square rounded-md transition-all ${
                  selectedSeats.includes(i) ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'bg-slate-800 hover:bg-slate-700'
                }`}
              ></button>
            ))}
          </div>

          <div className="flex justify-around text-xs text-slate-400 mt-8" aria-hidden="true">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-800 rounded-sm"></div> Available</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-500 rounded-sm"></div> Selected</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-700 rounded-sm"></div> Booked</div>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-md p-6 rounded-3xl border border-slate-800">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-slate-400 text-sm">Seats Selected</p>
                <p className="font-bold">{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</p>
              </div>
              <div className="text-right">
                <p className="text-slate-400 text-sm">Total Price</p>
                <p className="text-xl font-black text-emerald-500">₦{totalPrice.toLocaleString()}</p>
              </div>
            </div>
            <button 
              disabled={selectedSeats.length === 0}
              onClick={handleBooking}
              className={`w-full py-4 rounded-2xl font-bold transition-all ${
                selectedSeats.length > 0 ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-slate-800 text-slate-500'
              }`}
            >
              Confirm & Pay
            </button>
          </div>
        </div>
      )}
      
      {showPayment && (
        <PaymentGateway 
          amount={totalPrice} 
          onSuccess={onPaymentSuccess} 
          onCancel={() => setShowPayment(false)} 
          description={`Mega Concert Night (${ticketType} x${selectedSeats.length})`}
        />
      )}
    </div>
  );
};

export default BookingFlow;
