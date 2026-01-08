
import React from 'react';
import { Language, TranslationStrings } from '../types';
import { CLIENTS } from '../constants';

interface TestimonialsProps {
  t: TranslationStrings;
  lang: Language;
}

const Testimonials: React.FC<TestimonialsProps> = ({ t, lang }) => {
  const quotes = lang === 'ar' ? [
    "تعاملنا مع برينت ماستر في طباعة مواد المؤتمر السنوي، وكانت الجودة استثنائية والتسليم في الموعد المحدد تماماً.",
    "الإبداع في تصميم الشعار والهوية البصرية فاق توقعاتنا. استطاعوا فهم رؤيتنا وتحويلها إلى واقع رائع.",
    "أفضل شركة للدعاية والإعلان تعاملت معها. سرعة في الرد، احترافية في التنفيذ، وأسعار تنافسية جداً."
  ] : [
    "We worked with PrintMaster for our annual conference materials. The quality was exceptional and delivered exactly on time.",
    "The creativity in logo design and visual identity exceeded our expectations. They understood our vision perfectly.",
    "The best advertising company I've dealt with. Fast response, professional execution, and very competitive prices."
  ];

  return (
    <section className="py-24 px-4 md:px-10 bg-white dark:bg-dark-bg">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-16 flex flex-col gap-4">
          <span className="text-primary font-bold tracking-widest uppercase text-xs sm:text-sm">{t.testimonials.badge}</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#111418] dark:text-white">{t.testimonials.title}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CLIENTS.map((client, idx) => (
            <div 
              key={idx} 
              className="relative p-10 rounded-[2.5rem] bg-[#f6f7f8] dark:bg-dark-card border border-gray-100 dark:border-dark-border flex flex-col gap-8 hover:shadow-xl transition-shadow"
            >
              <div className="text-primary opacity-20 absolute top-8 right-8 rtl:left-8 rtl:right-auto">
                <span className="material-symbols-outlined text-6xl">format_quote</span>
              </div>
              
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-xl fill-current">star</span>
                ))}
              </div>

              <p className="text-[#637588] dark:text-gray-300 text-lg leading-relaxed italic relative z-10">
                "{quotes[idx]}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="size-14 rounded-full overflow-hidden border-4 border-white dark:border-dark-border shadow-sm">
                  <img src={client.avatar} alt={client.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-black text-[#111418] dark:text-white text-base">
                    {lang === 'ar' ? client.nameAr : client.name}
                  </h4>
                  <p className="text-sm text-primary font-bold">
                    {lang === 'ar' ? client.roleAr : client.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
