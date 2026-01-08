
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import ParallaxSection from './components/ParallaxSection';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { Language, Theme } from './types';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<Theme>('light');

  const t = useMemo(() => TRANSLATIONS[lang], [lang]);

  useEffect(() => {
    // Sync attributes with HTML element for Tailwind and RTL support
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [lang, theme]);

  const toggleLang = () => setLang(prev => (prev === 'en' ? 'ar' : 'en'));
  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  return (
    <div className="min-h-screen bg-white dark:bg-[#101922] transition-colors duration-500">
      <Header 
        lang={lang} 
        theme={theme} 
        toggleLang={toggleLang} 
        toggleTheme={toggleTheme} 
        t={t} 
      />
      <main>
        <HeroSlider t={t} />
        <Stats t={t} />
        <About t={t} />
        <Services t={t} />
        <ParallaxSection t={t} />
        <Portfolio t={t} lang={lang} />
        <Testimonials t={t} lang={lang} />
        <CTA t={t} />
      </main>
      <Footer t={t} lang={lang} />
    </div>
  );
};

export default App;
