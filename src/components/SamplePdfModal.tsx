import React, { useEffect, useRef } from 'react';
import { X, Printer, CheckCircle2, AlertTriangle, BookOpen, FileText, ArrowRight } from 'lucide-react';
import { Language, SAMPLE_QUESTIONS, SUBJECT_META } from '../data/qwbData';

interface SamplePdfModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onGoToPricing: () => void;
}

const SamplePdfModal: React.FC<SamplePdfModalProps> = ({
  open,
  lang,
  onClose,
  onGoToPricing,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without native closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="sample-pdf-title"
      onClose={onClose}
      className="w-[min(860px,calc(100dvw-1.5rem))] rounded-2xl bg-white shadow-2xl overflow-hidden printable-sample"
    >
      <div className="flex flex-col max-h-[90dvh]">
        {/* Viewer Toolbar */}
        <div className="no-print flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-navy text-white shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-teal-300 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h1 id="sample-pdf-title" className="text-sm sm:text-base font-bold truncate leading-tight">
                QWB_NEET_JEE_Free_Sample_Booklet.pdf
              </h1>
              <p className="text-[11px] text-navy-100 font-mono">
                4 Solved Sample Questions · Print-Ready Format
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close sample PDF preview"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 hover:bg-white/25 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable PDF Pages */}
        <div className="overflow-y-auto p-4 sm:p-8 bg-paper-warm space-y-6">
          {/* Booklet Cover Header */}
          <div className="bg-white border border-paper-line rounded-xl p-5 sm:p-7 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-navy">
              <img
                src="/qwb-logo.png"
                alt="QWB Question Bank"
                className="h-9 sm:h-10 w-auto object-contain"
              />
              <div className="text-right font-mono text-[11px] text-ink-muted">
                <div>FREE SAMPLE PREVIEW</div>
                <div className="font-bold text-navy">2016–2025 PYQ PATTERN EDITION</div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted mt-4 leading-relaxed">
              {lang === 'hinglish'
                ? 'Ye free sample exact wahi format dikhata hai jo aapko full NEET / JEE PDF pack mein milega: saaf typography, repeat-year tags, NCERT page mapping, step-by-step solutions, aur common trap warnings.'
                : 'This free sample demonstrates the exact layout of our full NEET & JEE PDF bundles: crisp print-ready typography, repeat-year tags, NCERT references, step-by-step solutions, and exam-trap alerts.'}
            </p>
          </div>

          {/* Sample Question Pages */}
          {SAMPLE_QUESTIONS.map((q, idx) => {
            const meta = SUBJECT_META[q.subject];
            return (
              <div
                key={q.id}
                className="bg-white border border-paper-line rounded-xl p-5 sm:p-7 shadow-sm break-inside-avoid"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-paper-line">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${meta.badgeClass}`}
                  >
                    {q.subjectLabel}
                  </span>
                  <span className="font-mono text-[11px] text-ink-subtle">
                    Q.{idx + 1} · {q.yearTags.join(' · ')}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-semibold text-navy leading-relaxed mb-4">
                  {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                  {q.options.map((opt) => (
                    <div
                      key={opt.key}
                      className={`px-3 py-2 rounded-lg border text-xs sm:text-sm ${
                        opt.key === q.correctKey
                          ? 'bg-verified-soft border-verified text-verified-dark font-semibold'
                          : 'bg-paper border-paper-line text-ink-muted'
                      }`}
                    >
                      <span className="font-mono font-bold mr-1.5">({opt.key})</span>
                      {opt.text}
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-paper border border-paper-line p-4 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-verified-dark">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Step-by-Step Solution — Answer ({q.correctKey})</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-xs sm:text-[13px] text-navy leading-relaxed">
                    {q.steps[lang].map((s, sIdx) => (
                      <li key={sIdx}>{s}</li>
                    ))}
                  </ol>
                  <div className="flex items-start gap-2 pt-2 text-xs text-amber-900">
                    <AlertTriangle className="w-3.5 h-3.5 text-ambermark shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{q.trapWarning[lang]}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-verified-dark">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{q.ncertRef}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Modal Footer */}
        <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-white border-t border-paper-line shrink-0">
          <p className="text-xs text-ink-muted">
            {lang === 'hinglish'
              ? 'Quality pasand aayi? Full 520+ page PDF bank ₹149 se start hota hai.'
              : 'Liked the layout? Full PDF banks start at ₹149 (one-time).'}
          </p>
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onGoToPricing();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-navy text-white text-xs sm:text-sm font-bold hover:bg-navy-700 transition-colors"
          >
            <span>{lang === 'hinglish' ? 'Full PDF Plans Dekho' : 'View Full PDF Plans'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default SamplePdfModal;
