import React, { useState } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { ExamType, Language, SAMPLE_QUESTIONS } from '../data/qwbData';

interface HeroProps {
  lang: Language;
  exam: ExamType;
  onExamChange: (exam: ExamType) => void;
  onOpenSampleModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ lang, exam, onExamChange, onOpenSampleModal }) => {
  const [showAns, setShowAns] = useState(false);

  const previewQ =
    exam === 'neet'
      ? SAMPLE_QUESTIONS.find((q) => q.id === 'neet-phy-1')!
      : SAMPLE_QUESTIONS.find((q) => q.id === 'jee-math-1')!;

  return (
    <section id="top" className="bg-white border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Sharp Editorial Statement */}
          <div className="lg:col-span-7">
            {/* Minimal Underline Exam Selector */}
            <div
              role="group"
              aria-label="Choose exam"
              className="inline-flex items-center gap-5 border-b border-line mb-7"
            >
              <button
                type="button"
                aria-pressed={exam === 'neet'}
                onClick={() => {
                  onExamChange('neet');
                  setShowAns(false);
                }}
                className={`underline-tab pb-2.5 text-sm font-semibold transition-colors ${
                  exam === 'neet' ? 'text-brand' : 'text-ink-muted hover:text-ink'
                }`}
              >
                NEET UG (PCB)
              </button>
              <button
                type="button"
                aria-pressed={exam === 'jee'}
                onClick={() => {
                  onExamChange('jee');
                  setShowAns(false);
                }}
                className={`underline-tab pb-2.5 text-sm font-semibold transition-colors ${
                  exam === 'jee' ? 'text-brand' : 'text-ink-muted hover:text-ink'
                }`}
              >
                JEE Main &amp; Adv (PCM)
              </button>
            </div>

            {/* Headline */}
            <h1 className="font-display text-[2.15rem] sm:text-5xl font-bold text-ink tracking-[-0.03em] leading-[1.09] mb-5 max-w-xl">
              {lang === 'hinglish'
                ? 'Last 10 saal ke NEET & JEE papers, solved & sorted PDF mein.'
                : 'Ten years of NEET & JEE questions, distilled into clean PDFs.'}
            </h1>

            {/* Calm, Honest Subcopy */}
            <p className="text-base sm:text-[17px] text-ink-secondary leading-[1.6] max-w-xl mb-4">
              {lang === 'hinglish'
                ? 'Humne apna AI model 2016–2025 ke official questions par train kiya hai — taaki baar-baar repeat hone wale topics aur question types ek saaf, NCERT-mapped PDF mein mil sakein.'
                : 'Our model analyzes official 2016–2025 exam papers to identify the topics and question patterns that keep repeating, compiled into print-ready, NCERT-referenced PDFs.'}
            </p>

            <p className="text-xs sm:text-sm text-ink-muted mb-8">
              {lang === 'hinglish'
                ? 'Ye koi paper leak ya fake guess guarantee nahi hai — pure 10-year PYQ pattern analysis hai.'
                : 'Not a leaked paper or guaranteed-question claim — structured 10-year PYQ pattern revision.'}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-10">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
              >
                <span>
                  {lang === 'hinglish'
                    ? `Buy ${exam.toUpperCase()} Bank — ₹349`
                    : `Buy ${exam.toUpperCase()} Bank — ₹349`}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenSampleModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-line-strong text-ink text-sm font-semibold hover:bg-surface-muted transition-colors"
              >
                <FileText className="w-4 h-4 text-ink-secondary" aria-hidden="true" />
                <span>{lang === 'hinglish' ? 'Free Sample PDF Dekho' : 'Read Free Sample PDF'}</span>
              </button>
            </div>

            {/* Quiet Fact Row (no boxes, no icons) */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 pt-6 border-t border-line text-xs">
              <div>
                <dt className="text-ink-muted mb-0.5">Dataset</dt>
                <dd className="font-semibold text-ink tabular-nums">2016–2025 Papers</dd>
              </div>
              <div>
                <dt className="text-ink-muted mb-0.5">Solutions</dt>
                <dd className="font-semibold text-ink">NCERT Page Refs</dd>
              </div>
              <div>
                <dt className="text-ink-muted mb-0.5">Format</dt>
                <dd className="font-semibold text-ink">A4 Print-Ready PDF</dd>
              </div>
              <div>
                <dt className="text-ink-muted mb-0.5">Pricing</dt>
                <dd className="font-semibold text-ink tabular-nums">₹149–₹499 Once</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Flat Authentic PDF Sheet Specimen */}
          <div className="lg:col-span-5">
            <div className="border border-line-strong rounded-lg bg-white overflow-hidden">
              {/* Document Chrome */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-surface-muted border-b border-line text-[11px] font-mono text-ink-muted">
                <span className="truncate">
                  QWB-{exam.toUpperCase()}-2026-Pattern-Bank.pdf
                </span>
                <span className="shrink-0 tabular-nums">
                  p. 14 / {exam === 'neet' ? '524' : '542'}
                </span>
              </div>

              {/* A4 Page Body */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-line">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                    {previewQ.subjectLabel}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-accent-crimson tabular-nums">
                    {previewQ.repeatRate}
                  </span>
                </div>

                <p className="text-[14px] text-ink font-medium leading-relaxed mb-4">
                  <span className="font-mono text-ink-muted mr-1.5">14.</span>
                  {previewQ.question}
                </p>

                <ol className="space-y-2 mb-5 text-[13px]">
                  {previewQ.options.map((opt) => {
                    const isRight = showAns && opt.key === previewQ.correctKey;
                    return (
                      <li
                        key={opt.key}
                        className={`px-3 py-2 rounded border transition-colors ${
                          isRight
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

                {showAns && (
                  <div className="mb-4 pl-3.5 border-l-2 border-accent-green text-xs text-ink-secondary space-y-1">
                    <div className="font-semibold text-ink">
                      Answer ({previewQ.correctKey}) — {previewQ.ncertRef}
                    </div>
                    <p>{previewQ.steps[lang][0]}</p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-line text-xs">
                  <button
                    type="button"
                    onClick={() => setShowAns((v) => !v)}
                    className="font-semibold text-brand hover:underline underline-offset-4"
                  >
                    {showAns
                      ? lang === 'hinglish'
                        ? 'Hide solution'
                        : 'Hide solution'
                      : lang === 'hinglish'
                      ? 'Check answer'
                      : 'Check answer'}
                  </button>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {previewQ.yearTags.join(' · ')}
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-[11px] text-ink-muted">
              {lang === 'hinglish'
                ? 'Actual PDF page layout — crisp white background, low-ink B&W printing.'
                : 'Specimen from inside the PDF — clean margins, zero blocking watermarks.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
