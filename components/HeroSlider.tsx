
import React, { useState, useEffect } from 'react';
import { TranslationStrings } from '../types';
import { HERO_IMAGES } from '../constants';

interface HeroSliderProps {
  t: TranslationStrings;
}

const HeroSlider: React.FC<HeroSliderProps> = ({ t }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % HERO_IMAGES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full bg-dark-bg flex items-center justify-center overflow-hidden">
      {/* Background Layer */}
      {HERO_IMAGES.map((img, idx) => (
        <div 
          key={idx}
          className={`absolute inset-0 transition-all duration-[1.5s] ease-[cubic-bezier(0.77,0,0.175,1)] ${
            idx === current ? 'opacity-30 scale-100 rotate-0' : 'opacity-0 scale-125 rotate-6'
          }`}
        >
          <img src={img} className="w-full h-full object-cover grayscale" alt="Abstract background" />
        </div>
      ))}

      {/* Floating Image Module (Broken Grid) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[60vh] md:h-[70vh] px-4 pointer-events-none">
        <div className="relative w-full h-full">
           {/* Center Piece */}
           <div className="absolute inset-0 md:inset-x-20 rounded-[4rem] overflow-hidden shadow-2xl transition-transform duration-700 animate-float">
             {HERO_IMAGES.map((img, idx) => (
               <img 
                 key={idx}
                 src={img}
                 className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1.2s] ease-[cubic-bezier(0.8,0,0.2,1)] ${
                   idx === current ? 'opacity-100 scale-100' : 'opacity-0 scale-150'
                 }`}
                 alt="Main visual"
               />
             ))}
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
           </div>

           {/* Floating Accent Cards */}
           <div className="absolute top-0 right-0 size-32 md:size-48 glass rounded-3xl -rotate-12 translate-x-1/4 -translate-y-1/4 hidden md:block animate-float" style={{animationDelay: '1s'}}></div>
           <div className="absolute bottom-0 left-0 size-40 md:size-56 glass rounded-[3rem] rotate-6 -translate-x-1/4 translate-y-1/4 hidden md:block animate-float" style={{animationDelay: '2s'}}></div>
        </div>
      </div>

      {/* Experimental Text Overlay */}
      <div className="relative z-10 w-full max-w-[1400px] px-6 text-center md:text-left flex flex-col gap-8 md:gap-12 pointer-events-auto">
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden">
             <span className="inline-block py-1 px-4 rounded-full border border-primary/40 text-primary text-[10px] font-black uppercase tracking-[0.4em] animate-[slideUp_0.8s_ease]">
              {t.hero.badge}
            </span>
          </div>
          <h1 className="text-white text-5xl md:text-8xl lg:text-9xl font-display font-black leading-none tracking-tighter">
            <span className="block animate-[slideUp_1s_ease_0.2s_both]">{t.hero.title.split(' ').slice(0, 2).join(' ')}</span>
            <span className="block text-outline text-primary animate-[slideUp_1s_ease_0.4s_both]">{t.hero.title.split(' ').slice(2).join(' ')}</span>
          </h1>
        </div>
        
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-10">
          <p className="text-gray-400 text-sm md:text-lg max-w-lg leading-relaxed md:text-left animate-[fadeIn_1.2s_ease_0.6s_both]">
            {t.hero.subtitle}
          </p>
          <div className="flex gap-4 animate-[fadeIn_1.2s_ease_0.8s_both]">
             <button className="size-20 md:size-24 rounded-full bg-primary text-black flex items-center justify-center font-black uppercase text-[10px] tracking-widest hover:scale-110 transition-transform cursor-pointer group">
               <span className="material-symbols-outlined text-4xl group-hover:rotate-45 transition-transform">north_east</span>
             </button>
             <div className="flex flex-col justify-center text-left">
               <span className="text-white font-black text-xs uppercase tracking-widest">{t.hero.explore}</span>
               <span className="text-gray-500 text-[10px] uppercase tracking-widest">Version 2.5_CORE</span>
             </div>
          </div>
        </div>
      </div>

      {/* Vertical Marquee Sidebar */}
      <div className="absolute right-0 top-0 h-full w-20 flex items-center justify-center hidden lg:flex bg-white/5 border-l border-white/10 pointer-events-none">
        <div className="rotate-90 whitespace-nowrap">
           <span className="text-[10px] font-black text-white/20 uppercase tracking-[1em] animate-marquee">
             _CREATIVE_SINGULARITY _FUTURE_MEDIA _SYSTEMS_INITIALIZED &nbsp;
             _CREATIVE_SINGULARITY _FUTURE_MEDIA _SYSTEMS_INITIALIZED
           </span>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;
