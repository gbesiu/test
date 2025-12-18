
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 skew-x-custom flex items-center justify-center">
              <span className="unskew-x-custom font-racing font-black text-xl italic italic">N</span>
            </div>
            <span className="font-racing font-black text-2xl tracking-tighter uppercase">Nitro<span className="text-red-600">Rally</span></span>
          </div>
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-8">
              <a href="#" className="font-racing text-sm uppercase tracking-widest hover:text-red-600 transition-colors">Calendar</a>
              <a href="#" className="font-racing text-sm uppercase tracking-widest hover:text-red-600 transition-colors">Teams</a>
              <a href="#" className="font-racing text-sm uppercase tracking-widest hover:text-red-600 transition-colors">Results</a>
              <button className="bg-red-600 hover:bg-red-700 px-6 py-2 skew-x-custom transition-all group">
                <span className="unskew-x-custom inline-block font-racing font-bold text-sm">DRIVER LOGIN</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
