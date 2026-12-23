import React, { useState, useEffect } from 'react';
import { Check, FileText, ShieldCheck, ArrowRight, Eye } from 'lucide-react';
import {
  BankPackage,
  COPY,
  EXAM_SUBJECTS,
  ExamType,
  Language,
  PACKAGES,
  SUBJECT_META,
  SubjectId,
} from '../data/qwbData';

interface PricingSectionProps {
  lang: Language;
  exam: ExamType;
  onExamChange: (exam: ExamType) => void;
  onSelectPackage: (pkg: BankPackage, chosenSubject?: SubjectId) => void;
  onOpenSampleModal: () => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({
  lang,
  exam,
  onExamChange,
  onSelectPackage,
  onOpenSampleModal,
}) => {
  const t = COPY[lang].pricing;
  const subjects = EXAM_SUBJECTS[exam];
  const [singleSubject, setSingleSubject] = useState<SubjectId>(subjects[0]);

  useEffect(() => {
    if (!EXAM_SUBJECTS[exam].includes(singleSubject)) {
      setSingleSubject(EXAM_SUBJECTS[exam][0]);
    }
  }, [exam, singleSubject]);

  const plans = PACKAGES[exam];

  return (
    <section id="pricing" className="py-14 sm:py-20 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-ambermark mb-2.5">
            {t.eyebrow}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-navy mb-3">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-6">
            {t.subtitle}
          </p>

          {/* Exam Toggle */}
          <div
            role="group"
            aria-label="Choose exam packages"
            className="inline-flex p-1 rounded-full bg-white border border-paper-line shadow-sm"
          >
            <button
              type="button"
              onClick={() => onExamChange('neet')}
              aria-pressed={exam === 'neet'}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                exam === 'neet' ? 'bg-navy text-white shadow-sm' : 'text-ink-muted hover:text-navy'
              }`}
            >
              NEET UG (PCB)
            </button>
            <button
              type="button"
              onClick={() => onExamChange('jee')}
              aria-pressed={exam === 'jee'}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                exam === 'jee' ? 'bg-navy text-white shadow-sm' : 'text-ink-muted hover:text-navy'
              }`}
            >
              JEE Main &amp; Adv (PCM)
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {plans.map((pkg) => {
            const isHighlighted = Boolean(pkg.highlight);
            return (
              <div
                key={`${exam}-${pkg.id}`}
                className={`relative rounded-2xl flex flex-col overflow-hidden transition-shadow ${
                  isHighlighted
                    ? 'bg-white border-2 border-navy shadow-sheet lg:-translate-y-2'
                    : 'bg-white border border-paper-line shadow-card'
                }`}
              >
                {pkg.badge && (
                  <div
                    className={`px-4 py-1.5 text-center text-[11px] font-bold uppercase tracking-wider ${
                      isHighlighted
                        ? 'bg-navy text-white'
                        : 'bg-verified-soft text-verified-dark border-b border-teal-200'
                    }`}
                  >
                    {pkg.badge[lang]}
                  </div>
                )}

                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-navy mb-1">
                      {pkg.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted">{pkg.subtitle[lang]}</p>
                  </div>

                  {/* Price Block */}
                  <div className="pb-5 mb-5 border-b border-paper-line">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-4xl font-extrabold text-navy tabular-nums">
                        ₹{pkg.price}
                      </span>
                      {pkg.originalPrice && (
                        <span className="text-sm text-ink-subtle line-through tabular-nums">
                          ₹{pkg.originalPrice}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-verified-dark mt-1">{t.oneTime}</p>

                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold bg-paper-warm border border-paper-line text-navy px-2.5 py-1 rounded-lg">
                        <FileText className="w-3 h-3" aria-hidden="true" />
                        {pkg.pagesLabel}
                      </span>
                      <span className="font-mono text-[11px] font-semibold bg-paper-warm border border-paper-line text-navy px-2.5 py-1 rounded-lg">
                        {pkg.questionsLabel}
                      </span>
                    </div>
                  </div>

                  {/* Subject Selector for Single Pack */}
                  {pkg.id === 'single' && (
                    <div className="mb-5">
                      <span className="block text-xs font-semibold text-navy mb-2">
                        {t.selectSubjectLabel}
                      </span>
                      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Single subject choice">
                        {subjects.map((subId) => {
                          const active = singleSubject === subId;
                          return (
                            <button
                              key={subId}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSingleSubject(subId)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                                active
                                  ? 'bg-navy text-white border-navy'
                                  : 'bg-paper text-ink-muted border-paper-line hover:text-navy'
                              }`}
                            >
                              {SUBJECT_META[subId].label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Features List */}
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {pkg.features[lang].map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-navy leading-snug">
                        <Check className="w-4 h-4 text-verified shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Best for note */}
                  <p className="text-[11px] text-ink-subtle font-medium mb-3">
                    {lang === 'hinglish' ? 'Best for:' : 'Best for:'} {pkg.bestFor[lang]}
                  </p>

                  {/* Action Buttons */}
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPackage(pkg, pkg.id === 'single' ? singleSubject : undefined)
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold transition-all active:scale-[0.99] ${
                      isHighlighted
                        ? 'bg-navy text-white hover:bg-navy-700 shadow-elevated'
                        : 'bg-paper-warm text-navy border border-navy/20 hover:bg-navy hover:text-white'
                    }`}
                  >
                    <span>{t.buyBtn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transparent Payment & Risk-Reversal Bar */}
        <div className="mt-8 bg-white border border-paper-line rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-verified shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold text-navy">{t.safeLine}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['UPI', 'GPay', 'PhonePe', 'Paytm', 'Debit/Credit'].map((method) => (
              <span
                key={method}
                className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-paper-warm border border-paper-line text-ink-muted"
              >
                {method}
              </span>
            ))}
            <button
              type="button"
              onClick={onOpenSampleModal}
              className="inline-flex items-center gap-1 text-xs font-bold text-verified-dark hover:underline underline-offset-4 ml-1"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              {t.sampleBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
