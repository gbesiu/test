
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EventCard from './components/EventCard';
import ChatBot from './components/ChatBot';
import { RACE_EVENTS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Stats Ticker */}
      <div className="bg-red-600 overflow-hidden py-4 -rotate-1 relative z-20 shadow-xl">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(20)].map((_, i) => (
            <span key={i} className="font-racing font-black text-2xl mx-8 tracking-tighter italic">
              LIMITS ARE MADE TO BE BROKEN • 100% ADRENALINE • NitroRally Pro •
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>

      {/* Events Section */}
      <section className="py-24 bg-zinc-950 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-racing text-red-600 font-bold tracking-[0.2em] text-sm uppercase mb-4">Upcoming Circuits</h2>
            <h3 className="font-racing font-black text-4xl md:text-5xl italic tracking-tight">CHOOSE YOUR <span className="text-zinc-500">WARZONE</span></h3>
          </div>
          <p className="text-zinc-500 max-w-sm text-sm uppercase font-bold tracking-widest leading-relaxed">
            From the frozen peaks to the dusty valleys, we organize events that push both man and machine beyond their breaking points.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RACE_EVENTS.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-zinc-900/50 border-t border-b border-zinc-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-racing font-black text-5xl md:text-7xl mb-8 italic italic tracking-tighter">
            HAVE THE <span className="text-red-600">GUTS</span> TO JOIN?
          </h2>
          <p className="text-zinc-400 mb-12 text-lg max-w-2xl mx-auto">
            Our registration portal is open for a limited time. Verify your team credentials and secure your spot on the grid today.
          </p>
          <div className="flex justify-center">
            <button className="bg-white text-black px-12 py-5 font-racing font-black text-xl skew-x-custom hover:bg-red-600 hover:text-white transition-all">
              <span className="unskew-x-custom">TEAM REGISTRATION portal</span>
            </button>
          </div>
        </div>
        {/* Decorative Watermark */}
        <div className="absolute top-0 right-0 opacity-[0.03] pointer-events-none -translate-y-1/4 translate-x-1/4">
          <span className="font-racing font-black text-[20rem] italic uppercase leading-none select-none">RALLY</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-16 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
              <span className="font-racing font-black text-sm italic italic">N</span>
            </div>
            <span className="font-racing font-black text-xl tracking-tighter uppercase">Nitro<span className="text-red-600">Rally</span></span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-zinc-500 hover:text-white font-racing text-xs uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-zinc-500 hover:text-white font-racing text-xs uppercase tracking-widest">Sponsors</a>
            <a href="#" className="text-zinc-500 hover:text-white font-racing text-xs uppercase tracking-widest">Media Kit</a>
          </div>
          <p className="text-zinc-600 font-racing text-[10px] tracking-widest uppercase">© 2024 NitroRally Pro. Driven by adrenaline.</p>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
};

export default App;
