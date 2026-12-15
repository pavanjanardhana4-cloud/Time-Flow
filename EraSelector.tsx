
import React from 'react';
import { ERAS } from '../constants';
import { HistoricalEra } from '../types';

interface EraSelectorProps {
  onSelect: (era: HistoricalEra) => void;
}

export const EraSelector: React.FC<EraSelectorProps> = ({ onSelect }) => {
  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif mb-4 text-[#D4AF37]">Select Your Temporal Destination</h2>
        <p className="text-neutral-400">Where in the tapestry of time shall we project your image?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ERAS.map((era) => (
          <div 
            key={era.id}
            onClick={() => onSelect(era)}
            className="group relative h-80 overflow-hidden cursor-pointer border border-neutral-800 hover:border-[#D4AF37] transition-all"
          >
            <img 
              src={era.thumbnail} 
              alt={era.name} 
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-all duration-500" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-serif mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{era.name}</h3>
              <p className="text-sm text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">{era.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
