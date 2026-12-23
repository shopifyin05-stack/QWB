import React from 'react';
import { Check, X, Database, Cpu, ShieldCheck, FileText } from 'lucide-react';
import { COPY, Language } from '../data/qwbData';

interface MethodologyProps {
  lang: Language;
}

const STEP_ICONS = [Database, Cpu, ShieldCheck, FileText];

const Methodology: React.FC<MethodologyProps> = ({ lang }) => {
  const t = COPY[lang].method;

  return (
    <section id="how-it-works" className="py-14 sm:py-20 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-ambermark mb-2.5">
            {t.eyebrow}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-navy mb-3">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 4-Step Horizontal Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10 sm:mb-12">
          {t.steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <div
                key={step.num}
                className="relative bg-white border border-paper-line rounded-2xl p-5 sm:p-6 shadow-card flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-navy-50 border border-navy-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-navy" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-ink-subtle tabular-nums">
                    STEP {step.num}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Radical Honesty: What QWB Is vs What QWB Is NOT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-verified-soft/70 border border-teal-200 rounded-2xl p-5 sm:p-7">
            <h3 className="font-display text-lg font-bold text-verified-dark mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-verified text-white inline-flex items-center justify-center">
                <Check className="w-4 h-4" aria-hidden="true" />
              </span>
              {t.isTitle}
            </h3>
            <ul className="space-y-3">
              {t.isList.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-navy leading-snug">
                  <Check className="w-4 h-4 text-verified shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-paper-line rounded-2xl p-5 sm:p-7">
            <h3 className="font-display text-lg font-bold text-navy mb-4 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 inline-flex items-center justify-center">
                <X className="w-4 h-4" aria-hidden="true" />
              </span>
              {t.notTitle}
            </h3>
            <ul className="space-y-3">
              {t.notList.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-ink-muted leading-snug">
                  <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
