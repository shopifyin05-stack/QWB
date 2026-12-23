import React from 'react';
import { CalendarCheck2, BookMarked, IndianRupee, Printer } from 'lucide-react';
import { COPY, Language } from '../data/qwbData';

interface TrustStripProps {
  lang: Language;
}

const ICONS = [CalendarCheck2, BookMarked, IndianRupee, Printer];

const TrustStrip: React.FC<TrustStripProps> = ({ lang }) => {
  const items = COPY[lang].trustStrip;

  return (
    <section aria-label="Key product facts" className="bg-white border-b border-paper-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <div
                key={item.value}
                className="flex items-start gap-3 sm:gap-3.5"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-paper-warm border border-paper-line flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-navy" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base sm:text-lg font-extrabold text-navy tabular-nums leading-tight">
                    {item.value}
                  </div>
                  <p className="text-xs sm:text-[13px] text-ink-muted leading-snug mt-0.5">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
