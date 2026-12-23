import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Eye,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Printer,
} from 'lucide-react';
import { COPY, Language, SAMPLE_QUESTIONS, SUBJECT_META } from '../data/qwbData';

interface SamplePdfPreviewProps {
  lang: Language;
  onOpenSampleModal: () => void;
}

const SamplePdfPreview: React.FC<SamplePdfPreviewProps> = ({ lang, onOpenSampleModal }) => {
  const t = COPY[lang].sample;
  const [expandedId, setExpandedId] = useState<string>('neet-bio-1');

  return (
    <section id="sample-preview" className="py-14 sm:py-20 bg-paper-warm/60 border-y border-paper-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-verified-dark mb-2.5">
              {t.eyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-navy mb-3">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {t.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSampleModal}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-navy text-white text-sm font-semibold shadow-card hover:bg-navy-700 transition-colors shrink-0 self-start lg:self-auto"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{t.openModalBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SAMPLE_QUESTIONS.map((item, idx) => {
            const isOpen = expandedId === item.id;
            const meta = SUBJECT_META[item.subject];
            return (
              <article
                key={item.id}
                className="bg-white border border-paper-line rounded-2xl shadow-card overflow-hidden flex flex-col"
              >
                <div className="p-5 sm:p-6 flex-1">
                  {/* Top Metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${meta.badgeClass}`}
                    >
                      {item.subjectLabel}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ambermark">
                      {item.repeatRate}
                    </span>
                  </div>

                  {/* Year tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3.5">
                    {item.yearTags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-paper-warm text-ink-muted border border-paper-line"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Question Stem */}
                  <p className="text-sm sm:text-[15px] font-semibold text-navy leading-relaxed mb-4">
                    <span className="font-mono text-ink-subtle mr-2">0{idx + 1}.</span>
                    {item.question}
                  </p>

                  {/* Options */}
                  <ul className="space-y-2 mb-4">
                    {item.options.map((opt) => {
                      const correct = isOpen && opt.key === item.correctKey;
                      return (
                        <li
                          key={opt.key}
                          className={`flex items-start gap-2.5 px-3 py-2 rounded-xl border text-xs sm:text-sm transition-colors ${
                            correct
                              ? 'bg-verified-soft border-verified text-verified-dark font-semibold'
                              : 'bg-paper border-paper-line text-ink-muted'
                          }`}
                        >
                          <span className="font-mono font-bold shrink-0">({opt.key})</span>
                          <span className="flex-1">{opt.text}</span>
                          {correct && (
                            <CheckCircle2
                              className="w-4 h-4 text-verified shrink-0 mt-0.5"
                              aria-label="Correct option"
                            />
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {/* Solution Drawer */}
                  {isOpen && (
                    <div className="rounded-xl border border-teal-200 bg-verified-soft/60 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-verified-dark">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          {lang === 'hinglish'
                            ? `Verified Solution (Option ${item.correctKey})`
                            : `Verified Solution (Option ${item.correctKey})`}
                        </span>
                        <span className="font-mono text-[10px] text-ink-subtle">
                          {item.difficulty}
                        </span>
                      </div>

                      <ol className="space-y-1.5 text-xs sm:text-[13px] text-navy leading-relaxed list-decimal list-inside">
                        {item.steps[lang].map((step, sIdx) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ol>

                      <div className="flex items-start gap-2 p-2.5 rounded-lg bg-ambermark-soft border border-amber-200 text-xs text-amber-900">
                        <AlertTriangle
                          className="w-4 h-4 text-ambermark shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p>{item.trapWarning[lang]}</p>
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-verified-dark pt-1">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.ncertRef}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Toggle */}
                <div className="px-5 py-3 bg-paper border-t border-paper-line">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    className="w-full inline-flex items-center justify-between text-xs sm:text-sm font-bold text-navy hover:text-verified-dark transition-colors"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      {isOpen ? t.hideBtn : t.revealBtn}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SamplePdfPreview;
