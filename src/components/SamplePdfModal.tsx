import React, { useEffect, useRef } from 'react';
import { X, Printer } from 'lucide-react';
import { Language, SAMPLE_QUESTIONS } from '../data/qwbData';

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
      className="w-[min(820px,calc(100dvw-1.5rem))] rounded-lg bg-white border border-line-strong overflow-hidden printable-sample"
    >
      <div className="flex flex-col max-h-[90dvh]">
        {/* Toolbar */}
        <div className="no-print flex items-center justify-between gap-3 px-5 py-3 bg-brand text-white shrink-0">
          <div className="min-w-0">
            <h1 id="sample-pdf-title" className="text-sm font-semibold truncate font-mono">
              QWB-NEET-JEE-Sample-Booklet.pdf
            </h1>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/15 hover:bg-white/25 text-white text-xs font-medium transition-colors"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close sample PDF preview"
              className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-white/15 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Pages */}
        <div className="overflow-y-auto p-5 sm:p-8 bg-surface-muted space-y-6">
          <div className="bg-white border border-line p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-brand">
              <img src="/qwb-logo.png" alt="QWB Question Bank" className="h-8 w-auto object-contain" />
              <div className="text-right font-mono text-[11px] text-ink-muted">
                <div>FREE SAMPLE EDITION</div>
                <div className="text-ink font-semibold">2016–2025 PYQ PATTERN</div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-ink-secondary mt-4 leading-relaxed">
              {lang === 'hinglish'
                ? 'Exact wahi format jo full PDF pack mein milta hai — saaf white pages, repeat-year tags, NCERT page refs aur step-by-step solved answers.'
                : 'Representative specimen of the full PDF question banks: clean print-ready typography, year tags, NCERT references, and step-by-step solutions.'}
            </p>
          </div>

          {SAMPLE_QUESTIONS.map((q, idx) => (
            <div key={q.id} className="bg-white border border-line p-6 sm:p-8 break-inside-avoid">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-line text-[11px]">
                <span className="font-semibold uppercase tracking-wider text-ink-secondary">
                  {q.subjectLabel}
                </span>
                <span className="font-mono text-ink-muted">
                  Q.{idx + 1} · {q.yearTags.join(' · ')}
                </span>
              </div>

              <p className="text-sm sm:text-[15px] font-medium text-ink leading-relaxed mb-4">
                {q.question}
              </p>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5 text-xs sm:text-sm">
                {q.options.map((opt) => (
                  <li
                    key={opt.key}
                    className={`px-3 py-2 rounded border ${
                      opt.key === q.correctKey
                        ? 'bg-accent-greenSoft border-accent-green/40 text-accent-green font-semibold'
                        : 'bg-white border-line text-ink-secondary'
                    }`}
                  >
                    <span className="font-mono font-semibold mr-1.5">({opt.key})</span>
                    {opt.text}
                  </li>
                ))}
              </ol>

              <div className="border-t border-line pt-4 space-y-2 text-xs sm:text-[13px]">
                <div className="font-semibold text-accent-green">
                  Solution — Option ({q.correctKey})
                </div>
                <ol className="list-decimal list-inside space-y-1 text-ink-secondary leading-relaxed">
                  {q.steps[lang].map((s, sIdx) => (
                    <li key={sIdx}>{s}</li>
                  ))}
                </ol>
                <p className="pl-3 border-l-2 border-accent-crimson/60 text-xs text-ink-secondary pt-0.5">
                  {q.trapWarning[lang]}
                </p>
                <div className="font-mono text-[10px] text-ink-muted pt-1">{q.ncertRef}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="no-print flex items-center justify-between gap-3 px-5 py-3 bg-white border-t border-line shrink-0">
          <p className="text-xs text-ink-muted">
            {lang === 'hinglish'
              ? 'Full PDF banks ₹149 se start hote hain (one-time).'
              : 'Full PDF banks start at ₹149 (one-time).'}
          </p>
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onGoToPricing();
            }}
            className="px-4 py-2 rounded-md bg-brand text-white text-xs font-semibold hover:bg-brand-hover transition-colors"
          >
            {lang === 'hinglish' ? 'View Plans' : 'View Plans'}
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default SamplePdfModal;
