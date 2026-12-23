import React, { useState } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import QwbLogo from './QwbLogo';
import {
  EXAM_SUBJECTS,
  EXAM_SUBJECT_PAGES,
  ExamType,
  HIGH_YIELD_TOPICS,
  Language,
  SAMPLE_QUESTIONS,
  SUBJECT_META,
  getExamTotalPages,
  getExamTotalQuestions,
  getSubjectQuestionCount,
} from '../data/qwbData';

interface HeroProps {
  lang: Language;
  exam: ExamType;
  onExamChange: (exam: ExamType) => void;
  onOpenSampleModal: () => void;
}

type SpecimenTab = 'cover' | 'contents' | 'solution';

const Hero: React.FC<HeroProps> = ({ lang, exam, onExamChange, onOpenSampleModal }) => {
  const [specimen, setSpecimen] = useState<SpecimenTab>('solution');

  const totalQs = getExamTotalQuestions(exam);
  const totalPages = getExamTotalPages(exam);
  const examName = exam === 'neet' ? 'NEET UG' : 'JEE Main';
  const stream = exam === 'neet' ? 'PCB' : 'PCM';
  const subjects = EXAM_SUBJECTS[exam];

  const solutionQ =
    exam === 'neet'
      ? SAMPLE_QUESTIONS.find((q) => q.id === 'neet-phy-1')!
      : SAMPLE_QUESTIONS.find((q) => q.id === 'jee-math-1')!;

  const pageLabel =
    specimen === 'cover' ? 'p. 1' : specimen === 'contents' ? 'p. 3' : 'p. 14';

  return (
    <section id="top" className="bg-white border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 lg:pt-2">
            <div
              role="group"
              aria-label="Choose exam"
              className="inline-flex items-center gap-5 border-b border-line mb-7"
            >
              <button
                type="button"
                aria-pressed={exam === 'neet'}
                onClick={() => onExamChange('neet')}
                className={`underline-tab pb-2.5 text-sm font-semibold transition-colors ${
                  exam === 'neet' ? 'text-brand' : 'text-ink-muted hover:text-ink'
                }`}
              >
                NEET UG (PCB)
              </button>
              <button
                type="button"
                aria-pressed={exam === 'jee'}
                onClick={() => onExamChange('jee')}
                className={`underline-tab pb-2.5 text-sm font-semibold transition-colors ${
                  exam === 'jee' ? 'text-brand' : 'text-ink-muted hover:text-ink'
                }`}
              >
                JEE Main (PCM)
              </button>
            </div>

            <h1 className="font-display text-[2.1rem] sm:text-[2.9rem] font-bold text-ink tracking-[-0.03em] leading-[1.1] mb-5">
              {lang === 'hinglish'
                ? 'Last 10 saal ke NEET UG & JEE Main papers, solved PDF mein.'
                : 'Ten years of NEET UG & JEE Main patterns, in clean PDFs.'}
            </h1>

            <p className="text-base text-ink-secondary leading-[1.6] mb-4 max-w-lg">
              {lang === 'hinglish'
                ? 'Humne 2016–2025 ke official papers ko analyze karke repeat hone wale chapters aur question types ko chapter-wise PDF mein compile kiya hai — worked solutions aur NCERT references ke saath.'
                : 'We analyze official 2016–2025 exam papers to surface recurring chapters and question types, compiled into chapter-wise printable PDFs with worked solutions and NCERT references.'}
            </p>

            <p className="text-xs sm:text-sm text-ink-muted mb-7">
              {lang === 'hinglish'
                ? 'Ye paper leak ya exact-question guarantee nahi hai — structured PYQ revision bank hai.'
                : 'Not a paper leak or exact-question claim — structured syllabus-aligned PYQ revision.'}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-9">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
              >
                <span>{`Buy ${examName} Bank — ₹349`}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenSampleModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-line-strong text-ink text-sm font-semibold hover:bg-surface-muted transition-colors"
              >
                <FileText className="w-4 h-4 text-ink-secondary" aria-hidden="true" />
                <span>{lang === 'hinglish' ? 'Free Sample PDF' : 'Read Sample PDF'}</span>
              </button>
            </div>

            {/* Exact Dynamically Computed Summary Stats */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-4 pt-6 border-t border-line text-xs">
              <div>
                <dt className="text-ink-muted mb-0.5">Dataset</dt>
                <dd className="font-semibold text-ink tabular-nums">2016–2025</dd>
              </div>
              <div>
                <dt className="text-ink-muted mb-0.5">Complete Bank</dt>
                <dd className="font-semibold text-ink tabular-nums">
                  {totalQs.toLocaleString('en-IN')} Qs
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted mb-0.5">PDF Length</dt>
                <dd className="font-semibold text-ink tabular-nums">{totalPages} pages</dd>
              </div>
              <div>
                <dt className="text-ink-muted mb-0.5">Price</dt>
                <dd className="font-semibold text-ink tabular-nums">₹149–₹499 once</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Real Print-Page Specimen (Cover · Contents · Worked Solution) */}
          <div className="lg:col-span-6">
            {/* Page Switcher */}
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div
                role="tablist"
                aria-label="PDF page specimen"
                className="inline-flex items-center gap-4 text-xs font-semibold"
              >
                {(
                  [
                    { id: 'cover', label: '1. Cover' },
                    { id: 'contents', label: '2. Contents' },
                    { id: 'solution', label: '3. Worked Solution' },
                  ] as { id: SpecimenTab; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={specimen === tab.id}
                    onClick={() => setSpecimen(tab.id)}
                    className={`underline-tab pb-1.5 transition-colors whitespace-nowrap ${
                      specimen === tab.id ? 'text-brand' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                {pageLabel} / {totalPages}
              </span>
            </div>

            {/* Print Page Sheet Frame */}
            <div className="border border-line-strong rounded-md bg-white overflow-hidden">
              {/* Reader bar */}
              <div className="flex items-center justify-between px-4 py-2 bg-surface-muted border-b border-line text-[11px] font-mono text-ink-muted">
                <span className="truncate">
                  QWB_{exam.toUpperCase()}_MAIN_2016-2025.pdf
                </span>
                <span className="shrink-0">A4 · Print-Ready</span>
              </div>

              {/* Actual Print Page Content */}
              <div className="p-5 sm:p-7 min-h-[395px] flex flex-col justify-between bg-white">
                {specimen === 'cover' && (
                  <div className="flex-1 flex flex-col justify-between border border-line p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <QwbLogo variant="dark" size="sm" />
                      <span className="font-mono text-[10px] text-ink-muted uppercase">
                        2016–2025 Edition
                      </span>
                    </div>

                    <div className="my-8">
                      <div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted mb-2">
                        {examName} · {stream} Complete Set
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight mb-3">
                        High-Repeat PYQ Pattern Bank
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-secondary max-w-sm leading-relaxed">
                        Chapter-wise questions sorted by 10-year repeat frequency, with worked
                        solutions, common-trap notes, and NCERT page references.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-brand text-[11px] font-mono tabular-nums">
                      <div>
                        <div className="text-ink-muted">Questions</div>
                        <div className="font-bold text-ink text-xs">
                          {totalQs.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div>
                        <div className="text-ink-muted">Pages</div>
                        <div className="font-bold text-ink text-xs">{totalPages}</div>
                      </div>
                      <div>
                        <div className="text-ink-muted">Subjects</div>
                        <div className="font-bold text-ink text-xs">{stream}</div>
                      </div>
                    </div>
                  </div>
                )}

                {specimen === 'contents' && (
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between pb-2.5 mb-4 border-b-2 border-brand">
                      <h2 className="font-display text-base font-bold text-ink">
                        Table of Contents — {examName} ({stream})
                      </h2>
                      <span className="font-mono text-[10px] text-ink-muted">p. 3</span>
                    </div>

                    <div className="space-y-4 text-xs">
                      {subjects.map((subId) => {
                        const subQs = getSubjectQuestionCount(exam, subId);
                        const subPages = EXAM_SUBJECT_PAGES[exam][subId];
                        const topChapters = HIGH_YIELD_TOPICS[exam][subId].slice(0, 2);
                        return (
                          <div key={subId}>
                            <div className="flex items-baseline justify-between font-semibold text-ink mb-1">
                              <span>{SUBJECT_META[subId].label}</span>
                              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                                {subQs} Qs · {subPages} pp
                              </span>
                            </div>
                            <ul className="space-y-1 pl-3 border-l border-line text-ink-secondary">
                              {topChapters.map((c) => (
                                <li key={c.chapter} className="flex justify-between gap-2">
                                  <span className="truncate">{c.chapter}</span>
                                  <span className="font-mono text-[10px] text-ink-muted shrink-0 tabular-nums">
                                    {c.pdfQuestions} Qs
                                  </span>
                                </li>
                              ))}
                              <li className="text-[11px] text-ink-muted italic">
                                + 3 more high-repeat chapters included
                              </li>
                            </ul>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-auto pt-4 border-t border-line flex justify-between font-mono text-[10px] text-ink-muted tabular-nums">
                      <span>TOTAL ({stream})</span>
                      <span>
                        {totalQs.toLocaleString('en-IN')} Qs · {totalPages} pages
                      </span>
                    </div>
                  </div>
                )}

                {specimen === 'solution' && (
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-3.5 border-b border-brand text-[10px] font-mono text-ink-muted uppercase">
                      <span>{solutionQ.subjectLabel}</span>
                      <span className="text-accent-crimson font-semibold">
                        {solutionQ.repeatRate}
                      </span>
                    </div>

                    <p className="text-[13px] font-semibold text-ink leading-relaxed mb-3">
                      <span className="font-mono mr-1.5">Q14.</span>
                      {solutionQ.question}
                    </p>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-ink-secondary mb-4 pl-1">
                      {solutionQ.options.map((opt) => (
                        <div
                          key={opt.key}
                          className={
                            opt.key === solutionQ.correctKey
                              ? 'font-semibold text-accent-green'
                              : ''
                          }
                        >
                          ({opt.key}) {opt.text}
                        </div>
                      ))}
                    </div>

                    {/* Printed Worked Solution Block */}
                    <div className="border-t border-b border-line py-3.5 space-y-1.5 text-[12px] text-ink-secondary bg-surface-muted/50 px-3.5 -mx-1">
                      <div className="font-mono text-[11px] font-bold text-ink">
                        SOLUTION — Correct Option ({solutionQ.correctKey})
                      </div>
                      <ol className="list-decimal list-inside space-y-1 leading-relaxed">
                        {solutionQ.steps[lang].map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ol>
                      <p className="text-[11px] text-accent-crimson pt-1 font-medium">
                        {solutionQ.trapWarning[lang]}
                      </p>
                    </div>

                    <div className="mt-auto pt-3 flex items-center justify-between font-mono text-[10px] text-ink-muted">
                      <span className="truncate pr-2">Ref: {solutionQ.ncertRef}</span>
                      <span className="shrink-0 tabular-nums">p. 14 / {totalPages}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <p className="mt-2.5 text-[11px] text-ink-muted leading-snug">
              {lang === 'hinglish'
                ? 'Representative PDF page layout — exact printed formatting. Real exported PDF screenshots can replace these previews anytime.'
                : 'Representative PDF layout preview (Cover, Contents, Worked Solution). Swap with exported screenshots from your final PDFs.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
