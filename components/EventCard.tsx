
import React from 'react';
import { RaceEvent } from '../types';

interface EventCardProps {
  event: RaceEvent;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <div className="group relative bg-zinc-900 border border-zinc-800 hover:border-red-600 transition-all overflow-hidden flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 font-racing text-xs font-bold uppercase ${
            event.difficulty === 'Legendary' ? 'bg-red-600' : 'bg-zinc-800'
          }`}>
            {event.difficulty}
          </span>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-racing font-black text-xl italic">{event.title}</h3>
          <span className="text-red-600 font-racing font-bold">{event.price}</span>
        </div>
        <p className="text-zinc-500 text-sm mb-4 font-bold uppercase tracking-wider">{event.date} • {event.location}</p>
        <p className="text-zinc-400 mb-6 text-sm">{event.description}</p>
        <div className="mt-auto">
          <button className="w-full py-3 bg-zinc-800 hover:bg-red-600 transition-colors font-racing font-bold text-xs uppercase tracking-widest">
            ENTER EVENT
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
