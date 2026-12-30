import React, { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { ExamId } from '../data/catalog';
import { SAMPLE_QUESTIONS } from '../data/questions';
import {
  CheckGreenBadge,
  LightbulbIcon,
  MarkerUnderline,
  SubjectIconTile,
} from '../components/Icons';

interface FreeSamplePageProps {
  initialExam?: ExamId;
  onNavigate: (path: string) => void;
}

export const FreeSamplePage: React.FC<FreeSamplePageProps> = ({
  initialExam = 'neet',
  onNavigate,
}) => {
  const [exam, setExam] = useState<ExamId>(initialExam);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [checked, setChecked] = useState(false);

  const list = SAMPLE_QUESTIONS[exam];
  const current = list[qIndex];
  const isCorrect = checked && selected === current.correctKey;

  const switchExam = (next: ExamId) => {
    setExam(next);
    setQIndex(0);
    setSelected(null);
    setChecked(false);
  };

  const handleCheck = () => {
    if (!selected) return;
    setChecked(true);
  };

  const handleRetry = () => {
    setSelected(null);
    setChecked(false);
  };

  const handleNext = () => {
    if (qIndex < list.length - 1) {
      setQIndex((i) => i + 1);
      setSelected(null);
      setChecked(false);
    } else {
      setQIndex(0);
      setSelected(null);
      setChecked(false);
    }
  };

  const promoSlug = exam === 'neet' ? 'neet-ug-complete' : 'jee-main-complete';
  const promoTitle = exam === 'neet' ? 'NEET UG Complete' : 'JEE Main Complete';
  const promoImg = exam === 'neet' ? '/images/book-neet-ug.png' : '/images/book-jee-main.png';
  const promoBg = exam === 'neet' ? '#DDF6F3' : '#D9E7FD';

  return (
    <div className="min-h-[75dvh] bg-white pb-14">
      {/* Screen 06/07 & Mobile 14a: Banner */}
      <section className="bg-graph-banner border-b border-[#DCE6F5]">
        <div className="mx-auto flex max-w-page flex-col gap-5 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between md:py-8 lg:px-8">
          <div>
            <h1 className="text-page-title text-ink">
              Free <MarkerUnderline offsetClass="-bottom-[0.14em]">sample</MarkerUnderline>
            </h1>
            <p className="mt-2.5 text-[1.06rem] text-ink-secondary sm:text-[1.18rem]">
              Try a question before you buy.
            </p>
          </div>

          {/* Segmented NEET UG / JEE Main toggle */}
          <div
            role="group"
            aria-label="Choose exam"
            className="grid w-full grid-cols-2 overflow-hidden rounded-[10px] border-2 border-ink/60 bg-white md:w-[340px]"
          >
            <button
              type="button"
              aria-pressed={exam === 'neet'}
              onClick={() => switchExam('neet')}
              className={`min-h-[46px] px-4 text-[1rem] font-extrabold transition ${
                exam === 'neet'
                  ? 'bg-action text-white'
                  : 'bg-white text-ink hover:bg-action-soft'
              }`}
            >
              NEET UG
            </button>
            <button
              type="button"
              aria-pressed={exam === 'jee'}
              onClick={() => switchExam('jee')}
              className={`min-h-[46px] px-4 text-[1rem] font-extrabold transition ${
                exam === 'jee'
                  ? 'bg-action text-white'
                  : 'bg-white text-ink hover:bg-action-soft'
              }`}
            >
              JEE Main
            </button>
          </div>
        </div>
      </section>

      {/* Main 2-column question + worked solution grid */}
      <section className="mx-auto max-w-page px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Question card */}
          <div className="rounded-[16px] border border-[#B8C6DF] bg-white p-5 sm:p-7 lg:col-span-7">
            {/* Subject pill + progress indicator */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE4F2] pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF3FF] py-1 pl-1.5 pr-3.5 text-[0.95rem] font-bold text-ink">
                  <SubjectIconTile subject={current.subject} size="sm" />
                  <span>{current.subjectLabel}</span>
                </span>
                <span className="hidden h-5 w-px bg-[#CBD5E8] sm:inline-block" aria-hidden="true" />
                <span className="hidden text-[0.96rem] font-medium text-ink-secondary sm:inline">
                  {current.chapter}
                </span>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <span className="text-[0.92rem] font-extrabold text-ink tabular-nums">
                  <span className="hidden sm:inline">Question </span>
                  {qIndex + 1} of {list.length}
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {list.map((q, idx) => (
                    <span
                      key={q.id}
                      className={`h-2 w-6 rounded-full transition sm:w-7 ${
                        idx <= qIndex ? 'bg-action' : 'bg-[#D6E0EE]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Question prompt */}
            <h2 className="mt-5 font-display text-[1.35rem] font-extrabold leading-[1.28] text-ink sm:text-[1.68rem]">
              {current.prompt}
            </h2>

            {/* Radio Options */}
            <fieldset className="mt-5 space-y-3">
              <legend className="visually-hidden">Choose one answer</legend>
              {current.options.map((opt) => {
                const isSelected = selected === opt.key;
                const isThisCorrect = checked && opt.key === current.correctKey;
                const isThisWrong = checked && isSelected && opt.key !== current.correctKey;

                let cardStyle = 'border-[#B8C6DF] bg-white hover:border-action/70 hover:bg-[#F7FAFF]';
                if (isThisCorrect) {
                  cardStyle = 'border-2 border-success-border bg-success-soft';
                } else if (isThisWrong) {
                  cardStyle = 'border-2 border-danger-border bg-danger-soft';
                } else if (isSelected) {
                  cardStyle = 'border-2 border-action bg-action-soft';
                }

                return (
                  <label
                    key={opt.key}
                    className={`flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-[12px] border px-4 py-3 transition ${cardStyle}`}
                  >
                    <span className="flex items-center gap-3.5">
                      <input
                        type="radio"
                        name={`q-${current.id}`}
                        value={opt.key}
                        checked={isSelected}
                        disabled={checked}
                        onChange={() => setSelected(opt.key)}
                        className="visually-hidden"
                      />
                      {/* Custom crisp accessible radio ring matching Screens 06 & 07 */}
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                          isThisCorrect
                            ? 'border-success bg-white'
                            : isThisWrong
                              ? 'border-danger bg-white'
                              : isSelected
                                ? 'border-action bg-white'
                                : 'border-[#9BAAC6] bg-white'
                        }`}
                      >
                        {(isSelected || isThisCorrect) && (
                          <span
                            className={`h-3 w-3 rounded-full ${
                              isThisCorrect
                                ? 'bg-success'
                                : isThisWrong
                                  ? 'bg-danger'
                                  : 'bg-action'
                            }`}
                          />
                        )}
                      </span>

                      <span className="w-5 font-display text-[1.08rem] font-extrabold text-ink">
                        {opt.key}
                      </span>
                      <span className="text-[1.06rem] font-semibold text-ink">{opt.text}</span>
                    </span>

                    {isThisCorrect && (
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.94rem] font-extrabold text-success">
                        <CheckGreenBadge size="md" />
                        <span className="hidden sm:inline">Correct</span>
                      </span>
                    )}
                    {isThisWrong && (
                      <span className="inline-flex shrink-0 items-center gap-1 text-[0.92rem] font-extrabold text-danger">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-danger text-white">
                          <X className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span className="hidden sm:inline">Try again</span>
                      </span>
                    )}
                  </label>
                );
              })}
            </fieldset>

            {/* Footer actions inside card */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-1">
              {checked ? (
                <>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-2 text-[1rem] font-bold text-ink hover:bg-action-soft"
                  >
                    <RotateCcw className="h-5 w-5 text-action" strokeWidth={2.5} aria-hidden="true" />
                    <span>Try again</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-primary min-w-[180px] flex-1 sm:flex-none"
                  >
                    <span>
                      {qIndex < list.length - 1 ? 'Next question' : 'Restart sample'}
                    </span>
                    <span aria-hidden="true">→</span>
                  </button>
                </>
              ) : (
                <>
                  <span className="text-[0.96rem] font-medium text-ink-muted" aria-live="polite">
                    {selected ? `Selected option ${selected}` : 'Choose one answer'}
                  </span>
                  <button
                    type="button"
                    onClick={handleCheck}
                    disabled={!selected}
                    className="btn-primary min-w-[190px] disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    <span>Check answer</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right column: Worked solution + Promo card */}
          <div className="space-y-5 lg:col-span-5">
            {/* Mint graph-paper Worked solution panel */}
            <div
              className="bg-graph-mint rounded-[16px] border border-[#BDE7D9] p-5 sm:p-6"
              aria-live="polite"
            >
              <div className="flex items-center gap-3">
                <LightbulbIcon className="h-12 w-12" />
                <h2 className="font-display text-[1.6rem] font-extrabold text-ink sm:text-[1.85rem]">
                  Worked solution
                </h2>
              </div>

              {!checked ? (
                <div className="flex flex-col items-center py-5 text-center">
                  <img
                    src="/images/locked-solution.png"
                    alt="Locked worked solution illustration"
                    width={338}
                    height={224}
                    className="h-auto max-h-[195px] w-auto object-contain"
                  />
                  <p className="mt-4 text-[1.06rem] font-medium text-ink">
                    Check your answer to see the steps.
                  </p>
                </div>
              ) : (
                <div className="mt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-[1.22rem] font-extrabold text-ink">
                      {current.solutionHeading}
                    </h3>
                    {!isCorrect && (
                      <span className="rounded-full bg-danger-soft px-2.5 py-0.5 text-[0.8rem] font-bold text-danger">
                        Correct option: {current.correctKey}
                      </span>
                    )}
                  </div>

                  {/* Clean white textbook equation card */}
                  <div className="mt-3 rounded-[12px] border border-[#CBE6DC] bg-white px-5 py-5 text-center">
                    <div className="space-y-3">
                      {current.equationLines.map((line, i) => {
                        if (line.type === 'text') {
                          return (
                            <div key={i} className="math-display text-[1.25rem] sm:text-[1.38rem]">
                              {line.value}
                            </div>
                          );
                        }
                        return (
                          <div key={i} className="math-display flex flex-wrap items-center justify-center gap-1.5">
                            <em>{line.lhs.replace('=', '')}</em>
                            <span>=</span>
                            <span className="math-frac">
                              <span>{line.num}</span>
                              <span>{line.den}</span>
                            </span>
                            {line.rhs && <span>{line.rhs}</span>}
                            {line.highlight && (
                              <MarkerUnderline offsetClass="-bottom-[0.12em]">
                                <span className="font-bold">{line.highlight}</span>
                              </MarkerUnderline>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <p className="mt-4 text-[1.02rem] leading-relaxed text-ink">
                    {current.explanation}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Promo Card matching Screens 06 & 07 */}
            <button
              type="button"
              onClick={() => onNavigate(`/packs/${promoSlug}`)}
              style={{ backgroundColor: promoBg }}
              className="group flex w-full items-center gap-4 rounded-[16px] border border-[#C7D7F2] p-4 text-left transition hover:border-action/50 hover:shadow-card sm:gap-5 sm:p-5"
            >
              <div
                className="w-[116px] shrink-0 overflow-hidden rounded-[12px] sm:w-[144px]"
                style={{ backgroundColor: promoBg }}
              >
                <img
                  src={promoImg}
                  alt={promoTitle}
                  width={446}
                  height={286}
                  className="aspect-[446/286] h-auto w-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                />
              </div>
              <div>
                <div className="font-display text-[1.22rem] font-extrabold leading-tight text-ink sm:text-[1.36rem]">
                  {promoTitle}
                </div>
                <div className="mt-1 text-[0.96rem] text-ink-secondary">
                  600 solved questions
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-[1rem] font-bold text-action group-hover:underline">
                  <span>View full pack</span>
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
