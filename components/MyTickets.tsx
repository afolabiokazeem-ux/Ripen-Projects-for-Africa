
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';

interface Ticket {
  id: string;
  eventName: string;
  artist: string;
  date: string;
  seats: string;
  price: string;
}

interface MyTicketsProps {
  setView: (v: AppView) => void;
}

const MOCK_TICKETS: Ticket[] = [
  {
    id: 'AE-XJ9821',
    eventName: 'Mega Concert Night',
    artist: 'Various Artists',
    date: 'Dec 24, 2025',
    seats: 'A4, A5',
    price: '₦10,000'
  },
  {
    id: 'AE-KL4420',
    eventName: 'Laff Riot',
    artist: 'Basketmouth',
    date: 'Jan 15, 2026',
    seats: 'VIP Row 2',
    price: '₦15,000'
  }
];

const MyTickets: React.FC<MyTicketsProps> = ({ setView }) => {
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);

  useEffect(() => {
    const cachedTickets = localStorage.getItem('afrient_user_tickets');
    if (cachedTickets) {
      try {
        setTickets(JSON.parse(cachedTickets));
      } catch (err) {
        console.error('Error parsing cached tickets:', err);
      }
    } else {
      localStorage.setItem('afrient_user_tickets', JSON.stringify(MOCK_TICKETS));
    }
  }, []);

  const downloadTicket = (ticket: Ticket) => {
    const ticketInfo = `
      AFRIENTAR - OFFICIAL TICKET
      Booking ID: ${ticket.id}
      Event: ${ticket.eventName}
      Artist: ${ticket.artist}
      Date: ${ticket.date}
      Seats: ${ticket.seats}
      Price: ${ticket.price}
      Location: Lagos, Nigeria
    `;
    const blob = new Blob([ticketInfo], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Ticket_${ticket.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-full bg-slate-950 p-6 space-y-6 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4">
        <button 
          onClick={() => setView(AppView.PROFILE)} 
          className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-xl hover:bg-slate-800"
          aria-label="Back to profile"
        >
          ←
        </button>
        <h2 className="text-2xl font-bold">My Tickets</h2>
      </header>

      <div className="space-y-6">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="bg-slate-900/50 border border-slate-800 rounded-[2rem] overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{ticket.eventName}</h3>
                  <p className="text-amber-500 text-sm font-semibold">{ticket.artist}</p>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-500 px-2 py-1 rounded-full font-bold uppercase">
                  Confirmed
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Date</p>
                  <p className="text-sm font-medium">{ticket.date}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Seats</p>
                  <p className="text-sm font-medium">{ticket.seats}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="bg-white p-2 rounded-lg shrink-0">
                  {/* Small QR Simulation */}
                  <div className="grid grid-cols-4 gap-1 w-12 h-12">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div key={i} className={`rounded-[1px] ${Math.random() > 0.4 ? 'bg-slate-950' : 'bg-transparent'}`}></div>
                    ))}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Booking ID</p>
                  <p className="font-mono text-xs font-bold text-slate-300">{ticket.id}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <button 
                onClick={() => downloadTicket(ticket)}
                className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-amber-500 font-bold text-sm transition-colors border-t border-slate-800 flex items-center justify-center gap-2"
              >
                <span>📥</span> Download Digital Copy
              </button>
              
              <button 
                onClick={() => downloadTicket(ticket)}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>🔄</span> Re-download Ticket
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-center">
        <p className="text-amber-500 text-xs font-medium">Need help? Contact support via Live Chat in Creator Suite.</p>
      </div>
    </div>
  );
};

export default MyTickets;
