
import React, { useState, useEffect } from 'react';
import { Language, Theme, TranslationStrings } from '../types';

interface HeaderProps {
  lang: Language;
  theme: Theme;
  toggleLang: () => void;
  toggleTheme: () => void;
  t: TranslationStrings;
}

const Header: React.FC<HeaderProps> = ({ lang, theme, toggleLang, toggleTheme, t }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] flex justify-center pt-4 md:pt-6 transition-transform duration-500 ${scrolled ? '-translate-y-2' : ''}`}>
      <div className={`flex items-center justify-between gap-8 px-6 h-14 md:h-16 glass rounded-full w-[95%] max-w-[1200px] transition-all duration-500 ${
        scrolled ? 'shadow-2xl shadow-primary/10 border-white/20' : 'border-transparent'
      }`}>
        {/* Brand */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="size-8 rounded-full bg-primary flex items-center justify-center animate-pulse-glow">
            <span className="material-symbols-outlined text-black text-xl font-black">all_inclusive</span>
          </div>
          <h2 className="hidden sm:block text-lg font-display font-black tracking-tighter uppercase dark:text-white">
            P<span className="text-primary">M</span>_CORE
          </h2>
        </div>

        {/* Minimal Nav */}
        <nav className="flex items-center gap-1 md:gap-6">
          {[t.nav.home, t.nav.services, t.nav.work].map((item, i) => (
            <a key={i} href={`#${item.toLowerCase()}`} className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 hover:text-primary transition-colors px-2">
              {item}
            </a>
          ))}
        </nav>

        {/* Global Controls */}
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleTheme}
            className="size-10 flex items-center justify-center rounded-full hover:bg-white/10 text-gray-400 hover:text-primary transition-all"
          >
            <span className="material-symbols-outlined text-xl">
              {theme === 'light' ? 'blur_on' : 'blur_off'}
            </span>
          </button>
          <button 
            onClick={toggleLang}
            className="flex items-center justify-center size-10 rounded-full hover:bg-white/10 text-[10px] font-black tracking-tighter text-gray-400 hover:text-primary transition-all"
          >
            {lang === 'en' ? 'AR' : 'EN'}
          </button>
          <button className="hidden md:flex h-10 px-6 items-center justify-center rounded-full bg-primary text-black text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-primary/30">
            {t.nav.cta}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
