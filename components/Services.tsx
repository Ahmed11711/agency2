
import React from 'react';
import { TranslationStrings } from '../types';

interface ServicesProps {
  t: TranslationStrings;
}

const Services: React.FC<ServicesProps> = ({ t }) => {
  return (
    <section id="modules" className="py-32 px-4 md:px-10 bg-[#050505] overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Header with offset layout */}
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-24 gap-10">
          <div className="flex flex-col gap-6">
            <span className="text-primary font-black text-[10px] tracking-[0.5em] uppercase px-4 border-l-4 border-primary">
              {t.services.badge}
            </span>
            <h2 className="text-6xl md:text-8xl font-display font-black text-white leading-none tracking-tighter">
              {t.services.title.split(' ')[0]}<br/>
              <span className="text-outline text-white/20">{t.services.title.split(' ').slice(1).join(' ')}</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-xs text-sm font-medium leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Modular Grid - Non-traditional */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 md:gap-x-12">
          {t.services.list.map((service, idx) => (
            <div 
              key={idx} 
              className={`group flex flex-col gap-8 transition-all duration-500 ${
                idx % 2 !== 0 ? 'md:translate-y-20' : ''
              }`}
            >
              <div className="relative flex items-end">
                <span className="text-8xl font-display font-black text-white/5 absolute -left-8 -top-12 group-hover:text-primary/10 transition-colors">
                  0{idx + 1}
                </span>
                <div className="size-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary border border-white/10 group-hover:bg-primary group-hover:text-black transition-all duration-500 group-hover:-rotate-12">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 border-l border-white/10 pl-8 group-hover:border-primary transition-colors">
                <h3 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                  {service.desc}
                </p>
              </div>

              <div className="h-px w-0 group-hover:w-full bg-primary transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
