
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image / Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=2000" 
          alt="Rally background" 
          className="w-full h-full object-cover grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-[2px] w-12 bg-red-600"></span>
            <span className="font-racing text-red-600 tracking-[0.3em] font-bold text-sm uppercase">Adrenaline Unleashed</span>
          </div>
          <h1 className="font-racing font-black text-6xl md:text-8xl leading-none mb-6 italic tracking-tighter">
            DON'T JUST DRIVE.<br />
            <span className="racing-text-gradient">DOMINATE.</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
            The world's most aggressive rally circuit. Brutal terrain. High stakes. Zero excuses. Are you ready to push your engine to the redline?
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 font-racing font-black text-lg skew-x-custom transition-all flex items-center justify-center group">
              <span className="unskew-x-custom">JOIN THE LINEUP</span>
            </button>
            <button className="border border-zinc-700 hover:border-red-600 px-10 py-5 font-racing font-black text-lg skew-x-custom transition-all flex items-center justify-center group">
              <span className="unskew-x-custom">WATCH TRAILER</span>
            </button>
          </div>
        </div>
      </div>

      {/* Decorative skewed element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-24 bg-red-600 skew-y-3 translate-y-12 z-10 hidden lg:block"></div>
    </section>
  );
};

export default Hero;
