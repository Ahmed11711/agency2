
import React from 'react';
import { Language, TranslationStrings } from '../types';
import { PORTFOLIO_IMAGES } from '../constants';

interface PortfolioProps {
  t: TranslationStrings;
  lang: Language;
}

const Portfolio: React.FC<PortfolioProps> = ({ t, lang }) => {
  return (
    <section id="archive" className="py-32 px-4 md:px-10 bg-[#0d0d0d]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
          <div className="flex flex-col gap-6">
            <span className="text-primary font-black tracking-[0.5em] uppercase text-xs">/{t.portfolio.badge}</span>
            <h2 className="text-6xl md:text-8xl font-display font-black text-white leading-none tracking-tighter uppercase">
              {t.portfolio.title.split(' ').slice(0, 2).join(' ')}<br/>
              <span className="text-outline text-white/40">{t.portfolio.title.split(' ').slice(2).join(' ')}</span>
            </h2>
          </div>
          <button className="group flex items-center gap-4 text-primary font-black px-10 py-5 rounded-full border-2 border-primary/20 hover:bg-primary hover:text-black transition-all uppercase text-[10px] tracking-widest">
            <span>{t.portfolio.btn}</span>
            <span className="material-symbols-outlined text-lg rtl:rotate-180 transition-transform group-hover:translate-x-2 rtl:group-hover:-translate-x-2">trending_flat</span>
          </button>
        </div>

        {/* Experimental Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4">
          {PORTFOLIO_IMAGES.map((img, idx) => {
             // Logic for asymmetric spans
             const colSpan = idx === 0 || idx === 5 ? 'md:col-span-7' : 'md:col-span-5';
             const height = idx === 0 || idx === 5 ? 'aspect-[16/10]' : 'aspect-[4/5]';
             
             return (
              <div key={idx} className={`group relative overflow-hidden rounded-[3rem] ${colSpan} ${height} cursor-none`}>
                <img 
                  src={img} 
                  alt={t.portfolio.categories[idx]} 
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out"
                />
                
                {/* Information Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10 md:p-16">
                  <div className="translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                    <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
                      DATA_SET_0{idx + 1}
                    </span>
                    <h3 className="text-white text-3xl md:text-5xl font-display font-black mb-8 leading-none">
                      {t.portfolio.categories[idx]}
                    </h3>
                    <div className="size-16 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                      <span className="material-symbols-outlined text-3xl">open_in_new</span>
                    </div>
                  </div>
                </div>

                {/* Corner Status Label */}
                <div className="absolute top-8 right-8 text-[8px] font-black text-white/40 tracking-widest hidden md:block">
                  _ARC.2025_00{idx}
                </div>
              </div>
             );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
