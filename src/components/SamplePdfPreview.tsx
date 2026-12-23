import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { Language, SAMPLE_QUESTIONS } from '../data/qwbData';

interface SamplePdfPreviewProps {
  lang: Language;
  onOpenSampleModal: () => void;
}

const SamplePdfPreview: React.FC<SamplePdfPreviewProps> = ({ lang, onOpenSampleModal }) => {
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_QUESTIONS[0].id);
  const [showSolution, setShowSolution] = useState<boolean>(true);

  const active = SAMPLE_QUESTIONS.find((q) => q.id === selectedId) || SAMPLE_QUESTIONS[0];
  const activeIdx = SAMPLE_QUESTIONS.findIndex((q) => q.id === active.id);

  return (
    <section
      id="sample-preview"
      className="scroll-mt-20 bg-white border-b border-line py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
              {lang === 'hinglish'
                ? 'Pehle actual question & solution dekho — free'
                : 'Inspect the actual PDF quality before buying'}
            </h2>
            <p className="text-sm text-ink-secondary">
              {lang === 'hinglish'
                ? 'Kisi bhi sample question pe click karo aur step-by-step NCERT-mapped solution check karo.'
                : 'Select any question on the left to review its formatting, year tags, and worked solution.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSampleModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-line-strong text-xs sm:text-sm font-semibold text-ink hover:bg-surface-muted transition-colors self-start"
          >
            <Printer className="w-4 h-4 text-ink-secondary" aria-hidden="true" />
            <span>{lang === 'hinglish' ? 'Print / Save Full Sample' : 'Print / Save Sample PDF'}</span>
          </button>
        </div>

        {/* Classic Two-Pane Document Viewer */}
        <div className="border border-line-strong rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-white">
          {/* Left Question Rail */}
          <div
            role="tablist"
            aria-label="Sample questions"
            className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-line bg-surface-muted/60 divide-y divide-line"
          >
            {SAMPLE_QUESTIONS.map((q, idx) => {
              const isSelected = q.id === active.id;
              return (
                <button
                  key={q.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedId(q.id);
                    setShowSolution(true);
                  }}
                  className={`w-full text-left px-4 sm:px-5 py-4 transition-colors block border-l-2 ${
                    isSelected
                      ? 'bg-white border-l-brand'
                      : 'border-l-transparent hover:bg-white/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[11px] font-semibold text-ink-muted tabular-nums">
                      0{idx + 1} · {q.exam.toUpperCase()}
                    </span>
                    <span className="font-mono text-[11px] text-accent-crimson tabular-nums">
                      {q.repeatRate.replace('Asked in ', '')}
                    </span>
                  </div>
                  <div className={`text-sm font-semibold leading-snug ${isSelected ? 'text-ink' : 'text-ink-secondary'}`}>
                    {q.chapter}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5 truncate">
                    {q.subjectLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Reading Pane */}
          <div role="tabpanel" className="lg:col-span-8 p-6 sm:p-8 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-line">
              <div className="text-xs font-semibold text-ink-secondary uppercase tracking-wider">
                {active.subjectLabel}
              </div>
              <div className="font-mono text-[11px] text-ink-muted">
                {active.yearTags.join(' · ')}
              </div>
            </div>

            <p className="text-[15px] sm:text-base font-medium text-ink leading-relaxed mb-5">
              <span className="font-mono font-semibold text-ink-muted mr-2">
                Q{activeIdx + 1}.
              </span>
              {active.question}
            </p>

            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-sm">
              {active.options.map((opt) => {
                const isCorrect = showSolution && opt.key === active.correctKey;
                return (
                  <li
                    key={opt.key}
                    className={`px-3.5 py-2.5 rounded-md border transition-colors ${
                      isCorrect
                        ? 'bg-accent-greenSoft border-accent-green/40 text-accent-green font-semibold'
                        : 'bg-surface border-line text-ink-secondary'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold mr-2">({opt.key})</span>
                    {opt.text}
                  </li>
                );
              })}
            </ol>

            {/* Solution Toggle Bar */}
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                aria-expanded={showSolution}
                onClick={() => setShowSolution((v) => !v)}
                className="text-xs font-semibold text-brand hover:underline underline-offset-4"
              >
                {showSolution
                  ? lang === 'hinglish'
                    ? 'Hide worked solution'
                    : 'Hide worked solution'
                  : lang === 'hinglish'
                  ? 'Show worked solution'
                  : 'Show worked solution'}
              </button>
              <span className="font-mono text-[11px] text-ink-muted">
                Difficulty: {active.difficulty}
              </span>
            </div>

            {showSolution && (
              <div className="border-t border-line pt-5 space-y-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-accent-green mb-2">
                    Worked Solution — Option ({active.correctKey})
                  </div>
                  <ol className="space-y-1.5 text-sm text-ink-secondary leading-relaxed list-decimal list-inside">
                    {active.steps[lang].map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="pl-3.5 border-l-2 border-accent-crimson/60 text-xs sm:text-[13px] text-ink-secondary leading-relaxed">
                  {active.trapWarning[lang]}
                </div>

                <div className="font-mono text-[11px] text-ink-muted pt-1">
                  Source: {active.ncertRef}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SamplePdfPreview;
