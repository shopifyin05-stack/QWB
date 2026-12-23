import React, { useEffect, useState } from 'react';
import {
  EXAM_SUBJECTS,
  ExamType,
  HIGH_YIELD_TOPICS,
  Language,
  SUBJECT_META,
  SubjectId,
  getExamTotalQuestions,
  getSubjectQuestionCount,
} from '../data/qwbData';

interface TopicExplorerProps {
  lang: Language;
  exam: ExamType;
  onExamChange: (exam: ExamType) => void;
}

const TopicExplorer: React.FC<TopicExplorerProps> = ({ lang, exam, onExamChange }) => {
  const subjects = EXAM_SUBJECTS[exam];
  const [activeSubject, setActiveSubject] = useState<SubjectId>(subjects[0]);

  useEffect(() => {
    if (!EXAM_SUBJECTS[exam].includes(activeSubject)) {
      setActiveSubject(EXAM_SUBJECTS[exam][0]);
    }
  }, [exam, activeSubject]);

  const currentSubject = subjects.includes(activeSubject) ? activeSubject : subjects[0];
  const rows = HIGH_YIELD_TOPICS[exam][currentSubject] || [];
  const totalExamQs = getExamTotalQuestions(exam);
  const currentSubjectQs = getSubjectQuestionCount(exam, currentSubject);

  return (
    <section
      id="topic-index"
      className="scroll-mt-20 bg-surface-muted border-b border-line py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
              {lang === 'hinglish'
                ? 'Chapter-wise repeat index (2016–2025)'
                : 'Chapter-wise repeat index (2016–2025)'}
            </h2>
            <p className="text-sm text-ink-secondary">
              {lang === 'hinglish'
                ? `Complete ${exam === 'neet' ? 'NEET UG' : 'JEE Main'} PDF mein total ${totalExamQs.toLocaleString('en-IN')} solved Qs hain — exact subject sum neeche tabs mein check karo.`
                : `The complete ${exam === 'neet' ? 'NEET UG' : 'JEE Main'} bank totals exactly ${totalExamQs.toLocaleString('en-IN')} solved Qs — matching the subject sums below.`}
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
              JEE Main
            </button>
          </div>
        </div>

        <div className="bg-white border border-line rounded-lg overflow-hidden">
          {/* Subject Tabs */}
          <div
            role="tablist"
            aria-label={`${exam.toUpperCase()} subject tabs`}
            className="flex items-center gap-5 sm:gap-7 px-4 sm:px-5 border-b border-line overflow-x-auto no-scrollbar"
          >
            {subjects.map((subId) => {
              const selected = currentSubject === subId;
              const qSum = getSubjectQuestionCount(exam, subId);
              return (
                <button
                  key={subId}
                  id={`idx-tab-${exam}-${subId}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveSubject(subId)}
                  className={`underline-tab shrink-0 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                    selected ? 'text-brand' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {SUBJECT_META[subId].label}
                  <span className="ml-1.5 font-mono text-xs font-normal text-ink-muted tabular-nums">
                    ({qSum})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Explicit Frequency Score Formula */}
          <div className="px-4 sm:px-5 py-2.5 bg-surface-muted/50 border-b border-line text-[11px] sm:text-xs text-ink-secondary">
            <strong className="text-ink">Frequency Score:</strong>{' '}
            {lang === 'hinglish'
              ? 'Weighted repeat index (0–100%) = 60% kitne saal repeat hua (out of 10 yrs) + 40% avg questions-per-paper share.'
              : 'Weighted repeat index (0–100%) combining years appeared out of 10 (60% weight) + average questions per paper (40% weight).'}
          </div>

          {/* Desktop Semantic Table */}
          <div
            role="tabpanel"
            aria-labelledby={`idx-tab-${exam}-${currentSubject}`}
          >
            <table className="hidden sm:table w-full text-left border-collapse">
              <caption className="visually-hidden">
                High-yield chapter index for {exam.toUpperCase()} {SUBJECT_META[currentSubject].label}
              </caption>
              <thead>
                <tr className="border-b border-line text-[11px] font-medium uppercase tracking-wider text-ink-muted bg-surface-muted/40">
                  <th scope="col" className="py-3 px-5">Chapter</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Appeared</th>
                  <th scope="col" className="py-3 px-4 w-44 whitespace-nowrap">Frequency Score</th>
                  <th scope="col" className="py-3 px-5 text-right whitespace-nowrap">PDF Qs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((row) => (
                  <tr key={row.chapter} className="hover:bg-surface-muted/40 transition-colors">
                    <th scope="row" className="py-4 px-5 font-normal align-top">
                      <div className="font-semibold text-sm text-ink">{row.chapter}</div>
                      <div className="text-xs text-ink-muted mt-0.5">
                        {row.unit} · {row.avgQuestions} — {row.patternNote[lang]}
                      </div>
                    </th>
                    <td className="py-4 px-4 align-top whitespace-nowrap font-mono text-xs text-ink tabular-nums">
                      {row.repeatCount}
                    </td>
                    <td className="py-4 px-4 align-top">
                      <div className="flex items-center gap-2.5 mt-1">
                        <div className="flex-1 h-1.5 bg-surface-subtle rounded-full overflow-hidden">
                          <div
                            className="h-full bg-brand rounded-full"
                            style={{ width: `${row.weightPct}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-ink-secondary tabular-nums w-8 text-right">
                          {row.weightPct}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-5 align-top text-right font-mono text-sm font-semibold text-ink tabular-nums">
                      {row.pdfQuestions}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-line bg-surface-muted/50 text-xs font-semibold text-ink">
                  <th scope="row" colSpan={3} className="py-3 px-5 text-left">
                    {SUBJECT_META[currentSubject].label} Total (5 high-repeat chapter modules)
                  </th>
                  <td className="py-3 px-5 text-right font-mono tabular-nums">
                    {currentSubjectQs} Qs
                  </td>
                </tr>
              </tfoot>
            </table>

            {/* Mobile Stacked Layout (zero horizontal clipping!) */}
            <ul className="sm:hidden divide-y divide-line">
              {rows.map((row) => (
                <li key={row.chapter} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm text-ink leading-snug">
                        {row.chapter}
                      </div>
                      <div className="text-[11px] text-ink-muted mt-0.5">
                        {row.unit} · {row.avgQuestions}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-sm font-bold text-ink tabular-nums">
                        {row.pdfQuestions}
                      </div>
                      <div className="text-[10px] text-ink-muted">Qs</div>
                    </div>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {row.patternNote[lang]}
                  </p>
                  <div className="flex items-center gap-3 pt-1">
                    <span className="font-mono text-[11px] font-medium text-ink shrink-0 tabular-nums">
                      {row.repeatCount}
                    </span>
                    <div className="flex-1 h-1.5 bg-surface-subtle rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand rounded-full"
                        style={{ width: `${row.weightPct}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-ink-secondary shrink-0 tabular-nums">
                      {row.weightPct}%
                    </span>
                  </div>
                </li>
              ))}
              <li className="px-4 py-3 bg-surface-muted/60 flex items-center justify-between text-xs font-semibold text-ink">
                <span>{SUBJECT_META[currentSubject].label} Total</span>
                <span className="font-mono tabular-nums">{currentSubjectQs} Qs</span>
              </li>
            </ul>
          </div>

          <div className="px-4 sm:px-5 py-3 bg-surface-muted/50 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-muted">
            <span>
              {EXAM_SUBJECTS[exam]
                .map((s) => `${SUBJECT_META[s].short} ${getSubjectQuestionCount(exam, s)}`)
                .join(' + ')}{' '}
              = <strong className="text-ink tabular-nums">{totalExamQs.toLocaleString('en-IN')} Qs</strong>{' '}
              (2016–2025 official paper trend analysis).
            </span>
            <a href="#sample-preview" className="font-semibold text-brand hover:underline underline-offset-4 shrink-0">
              {lang === 'hinglish' ? 'Inspect sample questions →' : 'Inspect sample questions →'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopicExplorer;
