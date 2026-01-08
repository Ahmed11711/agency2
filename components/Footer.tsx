
import React from 'react';
import { Language, TranslationStrings } from '../types';

interface FooterProps {
  t: TranslationStrings;
  lang: Language;
}

const Footer: React.FC<FooterProps> = ({ t, lang }) => {
  return (
    <footer className="bg-black text-white pt-32 pb-16 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-32">
          
          {/* Brand & Mission (Spans 4) */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="flex items-center gap-4 text-primary group cursor-pointer">
               <div className="size-12 rounded-full bg-white text-black flex items-center justify-center font-black group-hover:bg-primary transition-colors">
                  PM
               </div>
               <h2 className="text-3xl font-display font-black uppercase tracking-tighter">
                 {lang === 'ar' ? 'برينت ماستر_كور' : 'PRINTMASTER_CORE'}
               </h2>
            </div>
            <p className="text-gray-500 text-lg leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>
            <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.3em]">
               <a href="#" className="hover:text-primary transition-colors">Twitter</a>
               <a href="#" className="hover:text-primary transition-colors">Instagram</a>
               <a href="#" className="hover:text-primary transition-colors">Behance</a>
            </div>
          </div>

          {/* Nav Nodes (Spans 2) */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <h3 className="text-primary font-black text-xs uppercase tracking-[0.3em]">{t.footer.links}</h3>
            <div className="flex flex-col gap-4">
              <FooterLink label={t.nav.home} />
              <FooterLink label={t.nav.about} />
              <FooterLink label={t.nav.services} />
              <FooterLink label={t.nav.work} />
            </div>
          </div>

          {/* Module Nodes (Spans 2) */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <h3 className="text-primary font-black text-xs uppercase tracking-[0.3em]">{t.footer.services}</h3>
            <div className="flex flex-col gap-4">
              <FooterLink label={t.services.list[0].title} />
              <FooterLink label={t.services.list[1].title} />
              <FooterLink label={t.services.list[2].title} />
              <FooterLink label={t.services.list[3].title} />
            </div>
          </div>

          {/* Coordinates (Spans 3) */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            <h3 className="text-primary font-black text-xs uppercase tracking-[0.3em]">{t.footer.contact}</h3>
            <div className="flex flex-col gap-6">
              <ContactItem icon="sensors" text={lang === 'ar' ? 'الرياض / المبنى الرئيسي' : 'RIYADH_HQ / HUB_01'} />
              <ContactItem icon="alternate_email" text="SYSTEM@PMCORE.IO" />
              <ContactItem icon="terminal" text="0101 0110 0111" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-6">
             <div className="size-2 rounded-full bg-primary animate-pulse"></div>
             <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">
               {t.footer.rights}
             </p>
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-gray-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="#" className="text-gray-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ label }: { label: string }) => (
  <a href="#" className="text-gray-400 text-xs font-black uppercase tracking-widest hover:text-primary transition-all flex items-center gap-3 group">
    <span className="size-1 bg-primary scale-0 group-hover:scale-100 transition-transform"></span>
    {label}
  </a>
);

const ContactItem = ({ icon, text }: { icon: string; text: string }) => (
  <div className="flex items-center gap-4 text-gray-400 text-xs">
    <span className="material-symbols-outlined text-primary text-xl opacity-50">{icon}</span>
    <span className="font-black uppercase tracking-widest" dir="ltr">{text}</span>
  </div>
);

export default Footer;
