import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  BankPackage,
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
  const subjects = EXAM_SUBJECTS[exam];
  const [singleSubject, setSingleSubject] = useState<SubjectId>(subjects[0]);

  useEffect(() => {
    if (!EXAM_SUBJECTS[exam].includes(singleSubject)) {
      setSingleSubject(EXAM_SUBJECTS[exam][0]);
    }
  }, [exam, singleSubject]);

  const plans = PACKAGES[exam];

  return (
    <section id="pricing" className="bg-white border-b border-line py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
              {lang === 'hinglish'
                ? 'Simple one-time pricing'
                : 'Simple, one-time pricing'}
            </h2>
            <p className="text-sm text-ink-secondary">
              {lang === 'hinglish'
                ? 'Koi subscription ya auto-debit nahi. Ek subject try karna ho ya full PCB/PCM bundle lena ho — choose below.'
                : 'No subscriptions or hidden fees. Start with a single subject or unlock the complete exam bank.'}
            </p>
          </div>

          <div className="inline-flex border border-line-strong rounded-md bg-white overflow-hidden self-start text-xs font-semibold">
            <button
              type="button"
              aria-pressed={exam === 'neet'}
              onClick={() => onExamChange('neet')}
              className={`px-3.5 py-2 transition-colors ${
                exam === 'neet' ? 'bg-brand text-white' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              NEET UG
            </button>
            <button
              type="button"
              aria-pressed={exam === 'jee'}
              onClick={() => onExamChange('jee')}
              className={`px-3.5 py-2 border-l border-line-strong transition-colors ${
                exam === 'jee' ? 'bg-brand text-white' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              JEE Main &amp; Adv
            </button>
          </div>
        </div>

        {/* 3 Clean Flat Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {plans.map((pkg) => {
            const isPopular = Boolean(pkg.highlight);
            return (
              <div
                key={`${exam}-${pkg.id}`}
                className={`flex flex-col rounded-lg bg-white p-6 sm:p-7 ${
                  isPopular ? 'border-2 border-brand' : 'border border-line-strong'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {pkg.title[lang]}
                  </h3>
                  {isPopular && (
                    <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand bg-brand-soft px-2 py-0.5 rounded">
                      Popular
                    </span>
                  )}
                </div>

                <p className="text-xs text-ink-muted mb-5">{pkg.subtitle[lang]}</p>

                <div className="pb-5 mb-5 border-b border-line">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl sm:text-4xl font-bold text-ink tabular-nums">
                      ₹{pkg.price}
                    </span>
                    {pkg.originalPrice && (
                      <span className="text-sm text-ink-muted line-through tabular-nums">
                        ₹{pkg.originalPrice}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-ink-muted mt-1 font-mono tabular-nums">
                    {pkg.pagesLabel} · {pkg.questionsLabel} · One-time
                  </div>
                </div>

                {pkg.id === 'single' && (
                  <div className="mb-5">
                    <span className="block text-xs font-semibold text-ink mb-2">
                      {lang === 'hinglish' ? 'Subject select karo:' : 'Select subject:'}
                    </span>
                    <div className="inline-flex border border-line-strong rounded-md overflow-hidden text-xs font-medium w-full">
                      {subjects.map((subId, i) => {
                        const active = singleSubject === subId;
                        return (
                          <button
                            key={subId}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSingleSubject(subId)}
                            className={`flex-1 py-2 transition-colors ${
                              i > 0 ? 'border-l border-line-strong' : ''
                            } ${
                              active
                                ? 'bg-brand text-white font-semibold'
                                : 'bg-white text-ink-secondary hover:text-ink'
                            }`}
                          >
                            {SUBJECT_META[subId].short}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <ul className="space-y-2.5 mb-7 flex-1 text-[13px] text-ink-secondary leading-snug">
                  {pkg.features[lang].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-accent-green shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    onSelectPackage(pkg, pkg.id === 'single' ? singleSubject : undefined)
                  }
                  className={`w-full py-2.5 px-4 rounded-md text-sm font-semibold transition-colors ${
                    isPopular
                      ? 'bg-brand text-white hover:bg-brand-hover'
                      : 'border border-brand text-brand hover:bg-brand hover:text-white'
                  }`}
                >
                  {lang === 'hinglish'
                    ? `Order PDF — ₹${pkg.price}`
                    : `Order PDF — ₹${pkg.price}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Single Calm Payment Footnote */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-muted">
          <p>
            One-time payment via UPI, GPay, PhonePe, Paytm or Cards · Delivered via link &amp; WhatsApp within 5 minutes.
          </p>
          <button
            type="button"
            onClick={onOpenSampleModal}
            className="font-semibold text-brand hover:underline underline-offset-4 self-start sm:self-auto"
          >
            {lang === 'hinglish' ? 'Not sure? Read free sample first →' : 'Not sure? Read free sample first →'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
