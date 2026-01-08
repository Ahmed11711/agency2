
import React from 'react';
import { TranslationStrings } from '../types';

interface CTAProps {
  t: TranslationStrings;
}

const CTA: React.FC<CTAProps> = ({ t }) => {
  return (
    <section className="py-40 px-4 md:px-10 bg-black overflow-hidden relative min-h-screen flex items-center">
      {/* Dynamic Background Noise/Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[120vw] bg-primary/5 rounded-full blur-[150px] animate-pulse"></div>
      
      {/* Circular Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #00f2ff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-[1400px] mx-auto w-full relative z-10 text-center flex flex-col items-center gap-16">
        <div className="flex flex-col gap-8">
          <div className="flex justify-center">
             <span className="px-6 py-2 rounded-full border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.5em] animate-pulse-glow">
               Initialize Sync
             </span>
          </div>
          <h2 className="text-6xl md:text-[10vw] font-display font-black text-white leading-none tracking-tighter uppercase">
            {t.ctaSection.title.split(' ').slice(0, 2).join(' ')}<br/>
            <span className="text-outline text-primary">{t.ctaSection.title.split(' ').slice(2).join(' ')}</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed">
            {t.ctaSection.subtitle}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center">
          <button className="group relative h-24 px-16 rounded-full bg-primary text-black text-lg font-black uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_50px_rgba(0,242,255,0.3)]">
            <span className="relative z-10">{t.ctaSection.btn1}</span>
            <div className="absolute inset-0 rounded-full bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </button>
          
          <button className="h-24 px-16 rounded-full border-2 border-white/10 text-white text-lg font-black uppercase tracking-widest hover:bg-white/5 transition-all">
            {t.ctaSection.btn2}
          </button>
        </div>

        {/* System Message Overlay */}
        <div className="mt-20 flex gap-10 items-center justify-center text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">
           <span>Status: Ready</span>
           <span className="size-2 rounded-full bg-primary animate-pulse"></span>
           <span>Uptime: 99.9%</span>
           <span className="size-2 rounded-full bg-primary animate-pulse"></span>
           <span>Latency: 12ms</span>
        </div>
      </div>
    </section>
  );
};

export default CTA;
