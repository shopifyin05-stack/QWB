import React, { useEffect, useState } from 'react';
import { ArrowDownRight, BarChart3 } from 'lucide-react';
import {
  COPY,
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
  const t = COPY[lang].explorer;
  const subjects = EXAM_SUBJECTS[exam];
  const [activeSubject, setActiveSubject] = useState<SubjectId>(subjects[0]);

  useEffect(() => {
    if (!EXAM_SUBJECTS[exam].includes(activeSubject)) {
      setActiveSubject(EXAM_SUBJECTS[exam][0]);
    }
  }, [exam, activeSubject]);

  const currentSubject = subjects.includes(activeSubject) ? activeSubject : subjects[0];
  const rows = HIGH_YIELD_TOPICS[exam][currentSubject] || [];
  const meta = SUBJECT_META[currentSubject];

  return (
    <section id="top-chapters" className="py-14 sm:py-20 bg-white border-t border-paper-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-verified-dark mb-2.5">
              <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
              {t.eyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-navy mb-3">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Exam Switcher */}
          <div
            role="group"
            aria-label="Filter high-yield chapters by exam"
            className="inline-flex p-1 rounded-xl bg-paper-warm border border-paper-line self-start"
          >
            <button
              type="button"
              onClick={() => onExamChange('neet')}
              aria-pressed={exam === 'neet'}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                exam === 'neet' ? 'bg-navy text-white shadow-sm' : 'text-ink-muted hover:text-navy'
              }`}
            >
              NEET (PCB)
            </button>
            <button
              type="button"
              onClick={() => onExamChange('jee')}
              aria-pressed={exam === 'jee'}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                exam === 'jee' ? 'bg-navy text-white shadow-sm' : 'text-ink-muted hover:text-navy'
              }`}
            >
              JEE (PCM)
            </button>
          </div>
        </div>

        {/* Subject Tabs Card */}
        <div className="bg-paper border border-paper-line rounded-2xl shadow-card overflow-hidden">
          {/* Underline Tab Bar (horizontal scroll safe on mobile) */}
          <div
            role="tablist"
            aria-label={`${exam.toUpperCase()} subjects`}
            className="flex items-center overflow-x-auto no-scrollbar border-b border-paper-line bg-white px-2 sm:px-4"
          >
            {subjects.map((subId) => {
              const selected = currentSubject === subId;
              const subMeta = SUBJECT_META[subId];
              return (
                <button
                  key={subId}
                  id={`tab-${exam}-${subId}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveSubject(subId)}
                  className={`qwb-tab shrink-0 px-4 sm:px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    selected ? 'text-navy' : 'text-ink-muted hover:text-navy'
                  }`}
                >
                  {subMeta.label}
                  <span className="ml-2 font-mono text-[11px] text-ink-subtle tabular-nums">
                    {(HIGH_YIELD_TOPICS[exam][subId] || []).reduce((acc, r) => acc + r.pdfQuestions, 0)} Qs
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tabpanel Wrapper */}
          <div
            role="tabpanel"
            aria-labelledby={`tab-${exam}-${currentSubject}`}
            className="overflow-x-auto"
          >
            <table className="w-full text-left border-collapse min-w-[640px]">
              <caption className="visually-hidden">
                High-yield repeating chapters in {exam.toUpperCase()} {meta.label} based on 2016 to 2025 pattern analysis
              </caption>
              <thead>
                <tr className="border-b border-paper-line bg-paper-warm/70 text-[11px] font-mono font-semibold uppercase tracking-wider text-ink-muted">
                  <th scope="col" className="py-3.5 px-4 sm:px-6">{t.cols.chapter}</th>
                  <th scope="col" className="py-3.5 px-4">{t.cols.repeat}</th>
                  <th scope="col" className="py-3.5 px-4 w-48">{t.cols.weight}</th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 text-right">{t.cols.qs}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-line bg-white">
                {rows.map((row) => (
                  <tr key={row.chapter} className="hover:bg-paper/70 transition-colors">
                    <th scope="row" className="py-4 px-4 sm:px-6 font-normal align-top">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-display font-bold text-sm sm:text-[15px] text-navy">
                          {row.chapter}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            row.priority === 'Very High'
                              ? 'bg-ambermark-soft text-ambermark border-amber-200'
                              : row.priority === 'High'
                              ? 'bg-verified-soft text-verified-dark border-teal-200'
                              : 'bg-navy-50 text-navy border-navy-100'
                          }`}
                        >
                          {row.priority}
                        </span>
                      </div>
                      <div className="font-mono text-[11px] text-ink-subtle mb-1">
                        {row.unit} · {row.avgQuestions}
                      </div>
                      <p className="text-xs text-ink-muted leading-relaxed max-w-xl">
                        {row.patternNote[lang]}
                      </p>
                    </th>
                    <td className="py-4 px-4 align-top whitespace-nowrap">
                      <span className="font-mono text-xs font-semibold text-navy bg-paper-warm border border-paper-line px-2.5 py-1 rounded-lg tabular-nums">
                        {row.repeatCount}
                      </span>
                    </td>
                    <td className="py-4 px-4 align-top">
                      <div className="flex items-center gap-2.5 mt-1">
                        <div className="flex-1 h-2 bg-paper-warm rounded-full overflow-hidden border border-paper-line/80">
                          <div
                            className={`h-full rounded-full ${meta.barClass}`}
                            style={{ width: `${row.weightPct}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-semibold text-navy tabular-nums w-9 text-right">
                          {row.weightPct}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:px-6 align-top text-right whitespace-nowrap">
                      <span className="font-display font-extrabold text-sm text-navy tabular-nums">
                        {row.pdfQuestions}
                      </span>
                      <span className="block text-[11px] text-ink-subtle">solved Qs</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-paper-warm/70 border-t border-paper-line">
            <p className="text-xs text-ink-muted">{t.note}</p>
            <a
              href="#sample-preview"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-navy hover:text-verified-dark transition-colors shrink-0"
            >
              <span>{t.cta}</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopicExplorer;
