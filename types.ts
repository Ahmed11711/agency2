
export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface TranslationStrings {
  nav: {
    home: string;
    about: string;
    services: string;
    work: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    explore: string;
    contact: string;
  };
  parallax: {
    title: string;
    subtitle: string;
    description: string;
  };
  stats: {
    years: string;
    projects: string;
    clients: string;
    awards: string;
  };
  about: {
    badge: string;
    title: string;
    description: string;
    points: string[];
    btn: string;
    qualityBadge: string;
    qualityDesc: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    list: {
      title: string;
      desc: string;
      icon: string;
    }[];
  };
  portfolio: {
    badge: string;
    title: string;
    btn: string;
    categories: string[];
  };
  testimonials: {
    badge: string;
    title: string;
  };
  ctaSection: {
    title: string;
    subtitle: string;
    btn1: string;
    btn2: string;
  };
  footer: {
    desc: string;
    links: string;
    services: string;
    contact: string;
    rights: string;
    privacy: string;
    terms: string;
  };
}
