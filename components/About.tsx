
import React from 'react';
import { TranslationStrings } from '../types';

interface AboutProps {
  t: TranslationStrings;
}

const About: React.FC<AboutProps> = ({ t }) => {
  return (
    <section id="dna" className="py-32 px-4 md:px-10 bg-white dark:bg-[#050505] overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Abstract Visual Cluster */}
        <div className="lg:col-span-5 relative">
          <div className="relative z-10 rounded-[3rem] overflow-hidden rotate-3 shadow-2xl scale-95 hover:rotate-0 transition-all duration-700">
            <img 
              src="https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&q=80&w=800" 
              alt="Futuristic render" 
              className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          {/* Layered geometry */}
          <div className="absolute -top-10 -right-10 size-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -left-20 size-48 glass rounded-full border-primary/20 hidden md:block animate-float"></div>
          
          <div className="absolute -bottom-10 right-0 bg-primary p-8 rounded-[2rem] shadow-xl max-w-[200px] hidden md:block rotate-6">
            <h4 className="font-black text-black text-xs uppercase tracking-widest mb-2">{t.about.qualityBadge}</h4>
            <p className="text-[10px] text-black font-bold uppercase leading-tight opacity-80">
              {t.about.qualityDesc}
            </p>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <span className="text-primary font-black tracking-[0.5em] uppercase text-xs">
              [{t.about.badge}]
            </span>
            <h2 className="text-5xl md:text-8xl font-display font-black text-black dark:text-white leading-none tracking-tighter">
              {t.about.title.split(' ').slice(0, 2).join(' ')}<br/>
              <span className="text-outline text-black dark:text-white/20">{t.about.title.split(' ').slice(2).join(' ')}</span>
            </h2>
          </div>
          
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl">
            {t.about.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.about.points.map((point, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-gray-50 dark:bg-white/5 p-6 rounded-3xl hover:bg-primary transition-colors group cursor-default">
                <span className="text-primary font-display font-black text-2xl group-hover:text-black transition-colors">0{idx + 1}</span>
                <span className="text-black dark:text-white group-hover:text-black font-black text-xs uppercase tracking-widest transition-colors">{point}</span>
              </div>
            ))}
          </div>

          <button className="relative h-20 w-full md:w-fit px-12 rounded-full overflow-hidden group bg-black dark:bg-white text-white dark:text-black font-black uppercase text-xs tracking-widest">
            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            <span className="relative z-10 group-hover:text-black transition-colors">{t.about.btn}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
