
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BANNERS } from '../constants';

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % BANNERS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-stone-200 group">
      {BANNERS.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={banner.image} 
            alt={banner.title} 
            className="absolute inset-0 w-full h-full object-cover object-center grayscale-[10%]"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative h-full container mx-auto px-4 md:px-8 flex flex-col justify-center items-start text-white">
            <p className="text-xs md:text-sm uppercase tracking-[0.4em] mb-4 font-medium animate-in fade-in slide-in-from-bottom duration-700">
              {banner.subtitle}
            </p>
            <h1 className="text-5xl md:text-8xl serif mb-8 leading-tight max-w-2xl animate-in fade-in slide-in-from-bottom delay-200 duration-1000">
              {banner.title.split(' ').map((word, i) => i === banner.title.split(' ').length - 1 ? <i key={i} className="block">{word}</i> : word + ' ')}
            </h1>
            <button className="bg-white text-stone-900 px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-stone-900 hover:text-white transition-all duration-300 shadow-xl animate-in fade-in slide-in-from-bottom delay-500 duration-1000">
              {banner.cta}
            </button>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 transition-all duration-300 ${
              i === current ? 'w-12 bg-white' : 'w-4 bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
