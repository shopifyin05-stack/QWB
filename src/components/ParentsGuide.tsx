import React from 'react';
import {
  Wallet,
  Clock,
  ShieldCheck,
  MessageCircle,
  Check,
  Minus,
} from 'lucide-react';
import { COPY, Language, buildWhatsAppUrl } from '../data/qwbData';

interface ParentsGuideProps {
  lang: Language;
}

const PILLAR_ICONS = [Wallet, Clock, ShieldCheck, MessageCircle];

const ParentsGuide: React.FC<ParentsGuideProps> = ({ lang }) => {
  const t = COPY[lang].parents;
  const parentWaUrl = buildWhatsAppUrl(
    lang === 'hinglish'
      ? 'Namaste, main parent bol raha/rahi hoon. QWB NEET/JEE PDF bank ke baare mein detail chahiye.'
      : 'Hello, I am a parent inquiring about the QWB NEET/JEE PDF Question Bank before ordering.'
  );

  const comparisonRows = [
    {
      label: lang === 'hinglish' ? '10-Yr Repeat Pattern Sorted' : 'Sorted by 10-Yr Repeat Pattern',
      telegram: false,
      books: false,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'Verified NCERT Solutions' : 'Verified NCERT-Mapped Solutions',
      telegram: false,
      books: true,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'Zero Scams / Print-Ready PDF' : 'Clean, Print-Ready (No Spam Watermarks)',
      telegram: false,
      books: true,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'Affordable One-Time Cost' : 'Pocket-Friendly One-Time Cost',
      telegram: true,
      books: false,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'Direct Human Support (WhatsApp)' : 'Direct Human WhatsApp Support',
      telegram: false,
      books: false,
      qwb: true,
    },
  ];

  return (
    <section id="parents-guide" className="py-14 sm:py-20 bg-white border-b border-paper-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 4 Parent Trust Pillars */}
          <div className="lg:col-span-6">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-verified-dark mb-2.5">
              {t.eyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-navy mb-3">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-7">
              {t.subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
              {t.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx];
                return (
                  <div
                    key={pillar.title}
                    className="p-4 sm:p-5 rounded-2xl bg-paper border border-paper-line"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white border border-paper-line flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4 text-verified-dark" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-navy mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <a
              href={parentWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-verified text-white text-sm font-semibold hover:bg-verified-dark transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.askBtn}</span>
            </a>
          </div>

          {/* Right: Clean Comparison Table */}
          <div className="lg:col-span-6">
            <div className="bg-paper border border-paper-line rounded-2xl shadow-card overflow-hidden">
              <div className="px-5 py-4 bg-navy text-white">
                <h3 className="font-display text-base sm:text-lg font-bold">
                  {t.tableTitle}
                </h3>
                <p className="text-xs text-navy-100 mt-0.5">
                  {lang === 'hinglish'
                    ? 'Free Telegram PDFs vs. Moti Books vs. QWB'
                    : 'Random Telegram PDFs vs. Heavy Books vs. QWB'}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <caption className="visually-hidden">
                    Comparison of Random Free PDFs, Heavy Coaching Modules, and QWB Pattern Bank
                  </caption>
                  <thead>
                    <tr className="border-b border-paper-line bg-paper-warm/70 text-[11px] font-semibold text-ink-muted">
                      <th scope="col" className="py-3 px-4">
                        {lang === 'hinglish' ? 'Feature' : 'What Matters'}
                      </th>
                      <th scope="col" className="py-3 px-2 text-center">
                        Free PDFs
                      </th>
                      <th scope="col" className="py-3 px-2 text-center">
                        ₹3k+ Books
                      </th>
                      <th scope="col" className="py-3 px-3 text-center text-navy font-bold bg-verified-soft/70">
                        QWB PDF
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-paper-line bg-white text-xs sm:text-[13px]">
                    {comparisonRows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row" className="py-3.5 px-4 font-medium text-navy">
                          {row.label}
                        </th>
                        <td className="py-3.5 px-2 text-center">
                          {row.telegram ? (
                            <Check className="w-4 h-4 text-ink-subtle mx-auto" aria-label="Yes" />
                          ) : (
                            <Minus className="w-4 h-4 text-slate-300 mx-auto" aria-label="No" />
                          )}
                        </td>
                        <td className="py-3.5 px-2 text-center">
                          {row.books ? (
                            <Check className="w-4 h-4 text-ink-subtle mx-auto" aria-label="Yes" />
                          ) : (
                            <Minus className="w-4 h-4 text-slate-300 mx-auto" aria-label="No" />
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-center bg-verified-soft/60">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-verified text-white">
                            <Check className="w-3.5 h-3.5" aria-label="Included" />
                          </span>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-paper-warm/40">
                      <th scope="row" className="py-3.5 px-4 font-bold text-navy">
                        {lang === 'hinglish' ? 'Typical Price' : 'Typical Cost'}
                      </th>
                      <td className="py-3.5 px-2 text-center text-ink-muted font-mono text-[11px]">
                        Free (Risky)
                      </td>
                      <td className="py-3.5 px-2 text-center text-ink-muted font-mono text-[11px]">
                        ₹2,500–5,000
                      </td>
                      <td className="py-3.5 px-3 text-center font-display font-extrabold text-navy bg-verified-soft/60 tabular-nums">
                        ₹149–₹499
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-3.5 bg-paper-warm/60 border-t border-paper-line text-xs text-ink-muted">
                {lang === 'hinglish'
                  ? 'Note: QWB ek focused revision companion hai — apni NCERT aur coaching classes ke saath best kaam karta hai.'
                  : 'Note: QWB is a focused revision companion designed to work alongside NCERT and your regular classes.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentsGuide;
