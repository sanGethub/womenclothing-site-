
import React from 'react';
import { BRANDS } from '../constants';

const BrandMarquee: React.FC = () => {
  return (
    <div className="py-12 border-y border-stone-200 overflow-hidden bg-white">
      <div className="animate-marquee whitespace-nowrap">
        {[...BRANDS, ...BRANDS].map((brand, idx) => (
          <span 
            key={`${brand}-${idx}`}
            className="text-2xl md:text-4xl px-12 md:px-24 font-light tracking-[0.3em] text-stone-300 hover:text-stone-900 transition-colors cursor-default"
          >
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BrandMarquee;
