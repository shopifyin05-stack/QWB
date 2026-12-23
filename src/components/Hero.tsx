import React, { useState } from 'react';
import {
  FileText,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  BookOpen,
  Eye,
  Sparkles,
} from 'lucide-react';
import { COPY, ExamType, Language, SAMPLE_QUESTIONS } from '../data/qwbData';

interface HeroProps {
  lang: Language;
  exam: ExamType;
  onExamChange: (exam: ExamType) => void;
  onOpenSampleModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ lang, exam, onExamChange, onOpenSampleModal }) => {
  const t = COPY[lang].hero;
  const [showQuickAns, setShowQuickAns] = useState(false);

  const featuredQ =
    exam === 'neet'
      ? SAMPLE_QUESTIONS.find((q) => q.id === 'neet-phy-1')!
      : SAMPLE_QUESTIONS.find((q) => q.id === 'jee-math-1')!;

  return (
    <section id="top" className="relative overflow-hidden paper-grid border-b border-paper-line">
      {/* Subtle warm radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-teal-100/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-amber-100/40 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & Trust */}
          <div className="lg:col-span-7 max-w-2xl">
            {/* Exam Selector Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 mb-5">
              <div
                role="group"
                aria-label="Choose exam stream"
                className="inline-flex p-1 rounded-full bg-white border border-paper-line shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => {
                    onExamChange('neet');
                    setShowQuickAns(false);
                  }}
                  aria-pressed={exam === 'neet'}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    exam === 'neet'
                      ? 'bg-navy text-white shadow-sm'
                      : 'text-ink-muted hover:text-navy'
                  }`}
                >
                  NEET UG (PCB)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onExamChange('jee');
                    setShowQuickAns(false);
                  }}
                  aria-pressed={exam === 'jee'}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    exam === 'jee'
                      ? 'bg-navy text-white shadow-sm'
                      : 'text-ink-muted hover:text-navy'
                  }`}
                >
                  JEE Main &amp; Adv (PCM)
                </button>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-verified-dark bg-verified-soft border border-teal-200 px-3 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                2016–2025 AI Pattern
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-[2rem] sm:text-5xl lg:text-[3.35rem] font-extrabold text-navy tracking-tight leading-[1.12] mb-5">
              {t.titleLine1}{' '}
              <span className="relative inline-block text-ambermark">
                <span className="relative z-10">{t.titleAccent}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-2.5 sm:h-3 bg-amber-200/60 -z-0 rounded-sm"
                />
              </span>{' '}
              {t.titleLine2}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed mb-5 max-w-xl">
              {t.subtitle}
            </p>

            {/* Anti-Scam Trust Callout */}
            <div className="inline-flex items-start gap-2.5 bg-white border border-paper-line rounded-xl px-3.5 py-2.5 mb-7 shadow-sm max-w-xl">
              <ShieldCheck className="w-4 h-4 text-verified shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-navy font-medium leading-snug">
                {t.disclaimer}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center mb-4">
              <button
                type="button"
                onClick={onOpenSampleModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-navy text-white font-semibold text-sm sm:text-base shadow-elevated hover:bg-navy-700 transition-all active:scale-[0.99]"
              >
                <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.ctaPrimary}</span>
              </button>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-navy font-semibold text-sm sm:text-base border-2 border-navy/15 hover:border-navy/40 hover:bg-paper-warm/60 transition-all"
              >
                <span>{t.ctaSecondary}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet Reassurance + Parent Anchor */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
              <span className="text-ink-subtle font-medium">{t.statLine}</span>
              <a
                href="#parents-guide"
                className="font-semibold text-verified-dark hover:underline underline-offset-4"
              >
                {t.parentQuickLink}
              </a>
            </div>
          </div>

          {/* Right Column: Realistic Tactile PDF Booklet Preview */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Back sheet shadow layer (stacked A4 booklet feel) */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-3 top-3 bg-paper-warm border border-paper-line rounded-2xl rotate-[1.8deg]"
              />

              {/* Front PDF Page Sheet */}
              <div className="relative bg-white border border-paper-line rounded-2xl shadow-sheet overflow-hidden">
                {/* PDF Viewer Top Bar */}
                <div className="flex items-center justify-between gap-2 px-4 py-3 bg-navy text-white">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[11px] sm:text-xs truncate">
                      QWB_{exam.toUpperCase()}_2026_HighYield.pdf
                    </span>
                  </div>
                  <span className="font-mono text-[10px] bg-white/15 px-2 py-0.5 rounded shrink-0 tabular-nums">
                    Pg 14 / {exam === 'neet' ? '524' : '542'}
                  </span>
                </div>

                {/* Inner PDF Page Content */}
                <div className="p-4 sm:p-5">
                  {/* Tags Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      <BookOpen className="w-3.5 h-3.5 text-navy" aria-hidden="true" />
                      {featuredQ.subjectLabel}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ambermark bg-ambermark-soft border border-amber-200 px-2 py-0.5 rounded-full">
                      {featuredQ.repeatRate}
                    </span>
                  </div>

                  {/* Year Repeat Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {featuredQ.yearTags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-paper-warm text-navy border border-paper-line"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-verified-soft text-verified-dark border border-teal-200">
                      {featuredQ.difficulty}
                    </span>
                  </div>

                  {/* Actual Sample Question */}
                  <p className="text-[13px] sm:text-sm font-medium text-navy leading-relaxed mb-3.5">
                    <span className="font-mono font-bold text-ink-subtle mr-1.5">Q14.</span>
                    {featuredQ.question}
                  </p>

                  {/* Options Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {featuredQ.options.map((opt) => {
                      const isCorrect = showQuickAns && opt.key === featuredQ.correctKey;
                      return (
                        <div
                          key={opt.key}
                          className={`px-2.5 py-2 rounded-lg border text-xs transition-colors ${
                            isCorrect
                              ? 'bg-verified-soft border-verified text-verified-dark font-semibold'
                              : 'bg-paper border-paper-line text-ink-muted'
                          }`}
                        >
                          <span className="font-mono font-bold mr-1">({opt.key})</span>
                          {opt.text}
                        </div>
                      );
                    })}
                  </div>

                  {/* Interactive Answer Peek */}
                  {showQuickAns && (
                    <div className="mb-3.5 p-3 rounded-xl bg-verified-soft/80 border border-teal-200 text-xs text-navy leading-relaxed">
                      <div className="flex items-center gap-1.5 font-bold text-verified-dark mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'hinglish'
                            ? `Correct Answer: (${featuredQ.correctKey})`
                            : `Verified Answer: (${featuredQ.correctKey})`}
                        </span>
                      </div>
                      <p className="text-ink-muted mb-1.5">{featuredQ.steps[lang][0]}</p>
                      <p className="font-mono text-[10px] text-verified-dark">{featuredQ.ncertRef}</p>
                    </div>
                  )}

                  {/* Sheet Footer Actions */}
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-paper-line">
                    <button
                      type="button"
                      onClick={() => setShowQuickAns((v) => !v)}
                      className="text-xs font-bold text-verified-dark hover:underline underline-offset-4"
                    >
                      {showQuickAns
                        ? lang === 'hinglish'
                          ? 'Answer hide karo'
                          : 'Hide answer'
                        : lang === 'hinglish'
                        ? 'Tap to check solution →'
                        : 'Tap to check solution →'}
                    </button>
                    <button
                      type="button"
                      onClick={onOpenSampleModal}
                      className="text-xs font-semibold text-navy bg-paper-warm hover:bg-navy-50 px-3 py-1.5 rounded-lg border border-paper-line transition-colors"
                    >
                      {lang === 'hinglish' ? '4 Sample Pages' : '4 Sample Pages'}
                    </button>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-[11px] text-ink-subtle font-medium">
                {lang === 'hinglish'
                  ? '↑ Exact QWB PDF format — zero blurry scans, zero distracting watermarks.'
                  : '↑ Actual QWB PDF layout — crisp typography, print-ready white background.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
