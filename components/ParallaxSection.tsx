
import React, { useEffect, useRef, useState } from 'react';
import { TranslationStrings } from '../types';
import { PARALLAX_IMAGE } from '../constants';

interface ParallaxSectionProps {
  t: TranslationStrings;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({ t }) => {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setScrollY(window.scrollY);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background layer with slow move */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-200 ease-out will-change-transform"
        style={{ 
          backgroundImage: `url("${PARALLAX_IMAGE}")`,
          transform: `scale(1.2) translateY(${(scrollY * 0.1) % 100}px)`,
          filter: 'grayscale(100%) contrast(150%) brightness(50%)'
        }}
      />
      
      {/* Dynamic Glow Layer */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-black pointer-events-none"></div>

      {/* Floating Elements (Layered Parallax) */}
      <div 
        className="absolute top-1/4 left-1/4 text-white/10 text-[20vw] font-display font-black select-none transition-transform duration-300"
        style={{ transform: `translateY(${-scrollY * 0.2}px)` }}
      >
        VOID
      </div>
      
      <div 
        className="absolute bottom-1/4 right-1/4 text-primary/5 text-[15vw] font-display font-black select-none transition-transform duration-300"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      >
        DEPTH
      </div>

      {/* Central Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <div className="overflow-hidden mb-6">
          <span className="inline-block py-2 px-8 rounded-full glass text-primary text-[10px] font-black tracking-[0.6em] uppercase border border-primary/20 animate-pulse-glow">
            {t.parallax.subtitle}
          </span>
        </div>
        
        <h2 
          className="text-white text-6xl md:text-9xl font-display font-black mb-12 leading-none tracking-tighter transition-all duration-1000"
          style={{ transform: `scale(${1 + scrollY * 0.0001})` }}
        >
          {t.parallax.title.split(' ')[0]}<br/>
          <span className="text-outline">{t.parallax.title.split(' ').slice(1).join(' ')}</span>
        </h2>
        
        <p className="text-gray-300 text-base md:text-2xl font-medium leading-relaxed max-w-2xl mx-auto backdrop-blur-sm p-6 rounded-3xl">
          {t.parallax.description}
        </p>

        {/* Futuristic Indicator */}
        <div className="mt-20 flex flex-col items-center gap-4">
           <div className="w-10 h-[2px] bg-primary"></div>
           <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Scanning Matter...</span>
        </div>
      </div>

      {/* Scanning Line Animation */}
      <div className="absolute inset-x-0 top-0 h-px bg-primary/40 animate-[scan_4s_linear_infinite] pointer-events-none"></div>

      <style>{`
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default ParallaxSection;
