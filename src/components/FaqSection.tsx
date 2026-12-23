import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { COPY, FAQS, Language, buildWhatsAppUrl } from '../data/qwbData';

interface FaqSectionProps {
  lang: Language;
}

const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const t = COPY[lang].faq;
  const [filter, setFilter] = useState<'all' | 'parents' | 'students'>('all');

  const filtered = filter === 'all' ? FAQS : FAQS.filter((f) => f.audience === filter);

  return (
    <section id="faq" className="py-14 sm:py-20 bg-white border-t border-paper-line">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-verified-dark mb-2.5">
            {t.eyebrow}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-navy mb-5">
            {t.title}
          </h2>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter frequently asked questions"
            className="inline-flex flex-wrap justify-center gap-1.5 p-1 rounded-full bg-paper-warm border border-paper-line"
          >
            {[
              { id: 'all', label: t.allTab },
              { id: 'parents', label: t.parentsTab },
              { id: 'students', label: t.studentsTab },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id as 'all' | 'parents' | 'students')}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  filter === item.id
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-ink-muted hover:text-navy'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Native <details> Accordion (no headings inside <summary>) */}
        <div className="qwb-accordion space-y-3">
          {filtered.map((item, idx) => (
            <details
              key={item.id}
              open={idx === 0}
              className="group bg-paper border border-paper-line rounded-2xl overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 sm:py-5 text-left text-sm sm:text-base font-bold text-navy hover:bg-paper-warm/60 transition-colors">
                <span className="flex items-center gap-2.5">
                  <span
                    className={`hidden sm:inline-flex shrink-0 font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${
                      item.audience === 'parents'
                        ? 'bg-verified-soft text-verified-dark border-teal-200'
                        : 'bg-ambermark-soft text-ambermark border-amber-200'
                    }`}
                  >
                    {item.audience}
                  </span>
                  <span>{item.q[lang]}</span>
                </span>
                <ChevronDown
                  className="faq-chevron w-5 h-5 text-ink-subtle shrink-0"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-ink-muted leading-relaxed border-t border-paper-line/60 bg-white">
                {item.a[lang]}
              </div>
            </details>
          ))}
        </div>

        {/* Still Have a Doubt Box */}
        <div className="mt-10 rounded-2xl bg-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold mb-1">
              {lang === 'hinglish'
                ? 'Abhi bhi koi doubt hai? Direct baat kar lo.'
                : 'Still have a question before ordering?'}
            </h3>
            <p className="text-xs sm:text-sm text-navy-100">
              {lang === 'hinglish'
                ? 'Students ya parents — seedha WhatsApp pe message karo. Koi automated spam bot nahi.'
                : 'Students and parents are welcome to message us on WhatsApp directly.'}
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              lang === 'hinglish'
                ? 'Namaste QWB team, mujhe order karne se pehle ek chhota sa doubt poochna hai.'
                : 'Hello QWB team, I have a quick question before ordering the PDF question bank.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-verified text-white text-sm font-bold hover:bg-teal-600 transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>+91 87979 03378</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
