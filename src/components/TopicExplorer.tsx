import React, { useEffect, useState } from 'react';
import {
  EXAM_SUBJECTS,
  ExamType,
  HIGH_YIELD_TOPICS,
  Language,
  SUBJECT_META,
  SubjectId,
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

  return (
    <section id="topic-index" className="bg-surface-muted border-b border-line py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading + Exam Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
              {lang === 'hinglish'
                ? 'Top repeating chapters (2016–2025 index)'
                : 'Most repeated chapters (2016–2025 index)'}
            </h2>
            <p className="text-sm text-ink-secondary">
              {lang === 'hinglish'
                ? 'Har PDF isi priority order mein arranged hai — taaki high-weightage chapters pehle cover hon.'
                : 'Every PDF follows this exact priority order so high-yield chapters are revised first.'}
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
              NEET
            </button>
            <button
              type="button"
              aria-pressed={exam === 'jee'}
              onClick={() => onExamChange('jee')}
              className={`px-3.5 py-2 border-l border-line-strong transition-colors ${
                exam === 'jee' ? 'bg-brand text-white' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              JEE
            </button>
          </div>
        </div>

        {/* Open Ledger Table */}
        <div className="bg-white border border-line rounded-lg overflow-hidden">
          <div
            role="tablist"
            aria-label={`${exam.toUpperCase()} subject tabs`}
            className="flex items-center gap-6 px-5 border-b border-line overflow-x-auto no-scrollbar"
          >
            {subjects.map((subId) => {
              const selected = currentSubject === subId;
              const qSum = (HIGH_YIELD_TOPICS[exam][subId] || []).reduce(
                (acc, r) => acc + r.pdfQuestions,
                0
              );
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
                    {qSum}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`idx-tab-${exam}-${currentSubject}`}
            className="overflow-x-auto"
          >
            <table className="w-full text-left border-collapse min-w-[640px]">
              <caption className="visually-hidden">
                High-yield chapter index for {exam.toUpperCase()} {SUBJECT_META[currentSubject].label}
              </caption>
              <thead>
                <tr className="border-b border-line text-[11px] font-medium uppercase tracking-wider text-ink-muted bg-surface-muted/60">
                  <th scope="col" className="py-3 px-5">Chapter</th>
                  <th scope="col" className="py-3 px-4">Appeared</th>
                  <th scope="col" className="py-3 px-4 w-44">Frequency Score</th>
                  <th scope="col" className="py-3 px-5 text-right">PDF Qs</th>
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
            </table>
          </div>

          <div className="px-5 py-3 bg-surface-muted/50 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-muted">
            <span>Indicative chapter trend summary based on 2016–2025 official paper patterns.</span>
            <a href="#sample-preview" className="font-semibold text-brand hover:underline underline-offset-4">
              {lang === 'hinglish' ? 'Inspect sample questions →' : 'Inspect sample questions →'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopicExplorer;
