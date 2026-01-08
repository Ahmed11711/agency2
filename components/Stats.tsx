
import React from 'react';
import { TranslationStrings } from '../types';

interface StatsProps {
  t: TranslationStrings;
}

const Stats: React.FC<StatsProps> = ({ t }) => {
  return (
    <div className="bg-white dark:bg-[#101922] py-16 border-b border-[#f0f2f4] dark:border-dark-border relative -mt-10 mx-4 sm:mx-10 rounded-2xl shadow-xl z-20">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-transparent md:divide-gray-100 dark:md:divide-gray-800 rtl:divide-x-reverse">
          <StatItem value="15+" label={t.stats.years} />
          <StatItem value="500+" label={t.stats.projects} />
          <StatItem value="200+" label={t.stats.clients} />
          <StatItem value="50+" label={t.stats.awards} />
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center justify-center gap-1 text-center px-4">
    <span className="text-3xl md:text-4xl font-black text-primary drop-shadow-sm">{value}</span>
    <span className="text-sm font-semibold text-[#637588] dark:text-gray-400 uppercase tracking-wide">{label}</span>
  </div>
);

export default Stats;
