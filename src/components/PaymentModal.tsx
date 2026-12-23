import React, { useEffect, useRef, useState } from 'react';
import { X, Check } from 'lucide-react';
import {
  BUSINESS_INFO,
  BankPackage,
  ExamType,
  Language,
  PolicyType,
  SUBJECT_META,
  SubjectId,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/qwbData';

interface PaymentModalProps {
  pkg: BankPackage | null;
  exam: ExamType;
  chosenSubject?: SubjectId;
  lang: Language;
  onClose: () => void;
  onOpenPolicy: (policy: PolicyType) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  pkg,
  exam,
  chosenSubject,
  lang,
  onClose,
  onOpenPolicy,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [targetClass, setTargetClass] = useState('Class 12');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (pkg && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!pkg && dialog.open) {
      dialog.close();
    }
  }, [pkg]);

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

  if (!pkg) return null;

  const subjectSuffix =
    pkg.id === 'single' && chosenSubject ? ` (${SUBJECT_META[chosenSubject].label})` : '';
  const planSummary = `${exam.toUpperCase()} — ${pkg.title.en}${subjectSuffix}`;

  const orderMessage = [
    `Namaste QWB Team,`,
    `I want to order the following PDF Question Bank:`,
    `• Pack: ${planSummary}`,
    `• Price: ₹${pkg.price} (One-time)`,
    `• Student Name: ${studentName.trim() || 'Not provided'}`,
    `• Class/Batch: ${targetClass}`,
    `• WhatsApp for PDF delivery: +91 ${phone.trim() || 'Same number'}`,
    `Please share the verified payment link and PDF delivery confirmation.`,
  ].join('\n');

  const whatsappOrderUrl = buildWhatsAppUrl(orderMessage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(whatsappOrderUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="checkout-dialog-title"
      onClose={onClose}
      className="w-[min(480px,calc(100dvw-1.5rem))] rounded-lg bg-white border border-line-strong overflow-hidden"
    >
      <div className="flex flex-col max-h-[90dvh]">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-line">
          <div>
            <h1 id="checkout-dialog-title" className="font-display text-base font-bold text-ink">
              {lang === 'hinglish' ? 'Order Summary' : 'Complete your order'}
            </h1>
            <p className="text-xs text-ink-muted">One-time payment · No subscription</p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close checkout dialog"
            className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-surface-muted text-ink-secondary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-5">
          {/* Selected Pack Row */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-line">
            <div>
              <div className="text-sm font-semibold text-ink">
                {exam.toUpperCase()} — {pkg.title[lang]}
                {subjectSuffix}
              </div>
              <div className="font-mono text-[11px] text-ink-muted mt-0.5 tabular-nums">
                {pkg.pagesCount} pages · {pkg.questionsCount.toLocaleString('en-IN')} Qs
              </div>
            </div>
            <div className="font-display text-xl font-bold text-ink tabular-nums shrink-0">
              ₹{pkg.price}
            </div>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="qwb-student-name" className="block text-xs font-semibold text-ink mb-1">
                  {lang === 'hinglish' ? 'Student ka naam' : 'Student name'}
                </label>
                <input
                  id="qwb-student-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full px-3 py-2 rounded-md border border-line-strong text-sm text-ink placeholder:text-ink-muted/60"
                />
              </div>

              <div>
                <label htmlFor="qwb-phone" className="block text-xs font-semibold text-ink mb-1">
                  {lang === 'hinglish' ? 'WhatsApp number (for PDF delivery)' : 'WhatsApp number (for PDF delivery)'}
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-line-strong bg-surface-muted text-xs font-mono text-ink-secondary">
                    +91
                  </span>
                  <input
                    id="qwb-phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required
                    autoComplete="tel-national"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="flex-1 px-3 py-2 rounded-r-md border border-line-strong text-sm text-ink placeholder:text-ink-muted/60"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="qwb-class" className="block text-xs font-semibold text-ink mb-1">
                  {lang === 'hinglish' ? 'Class / Target' : 'Class / Batch'}
                </label>
                <select
                  id="qwb-class"
                  value={targetClass}
                  onChange={(e) => setTargetClass(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-line-strong bg-white text-sm text-ink"
                >
                  <option value="Class 11">Class 11</option>
                  <option value="Class 12">Class 12</option>
                  <option value="Dropper">Dropper / Repeat Year</option>
                  <option value="Parent Ordering">Parent ordering for child</option>
                </select>
              </div>

              <div className="text-xs text-ink-secondary leading-relaxed bg-surface-muted p-3 rounded-md border border-line space-y-1.5">
                <p>
                  <strong className="text-ink">{BUSINESS_INFO.paymentGateway}:</strong>{' '}
                  {lang === 'hinglish'
                    ? `WhatsApp (${WHATSAPP_DISPLAY}) open hoga aapke order details ke saath. Team official payment link bhejegi aur support hours mein 15–30 min ke andar PDF deliver karegi.`
                    : `WhatsApp (${WHATSAPP_DISPLAY}) opens with your order summary so our desk shares the official payment link and delivers the PDF within 15–30 min during support hours.`}
                </p>
                <p className="text-[11px] text-ink-muted">
                  By continuing you agree to our{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('refund')}
                    className="underline text-brand font-medium"
                  >
                    Refund Policy
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPolicy('terms')}
                    className="underline text-brand font-medium"
                  >
                    Terms
                  </button>
                  .
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-md bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
              >
                {lang === 'hinglish'
                  ? `Continue to Pay ₹${pkg.price}`
                  : `Continue to Pay ₹${pkg.price}`}
              </button>
            </form>
          ) : (
            <div className="py-4 text-center space-y-4">
              <div className="w-10 h-10 rounded-full bg-accent-greenSoft border border-accent-green/30 text-accent-green flex items-center justify-center mx-auto">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-ink mb-1">
                  {lang === 'hinglish' ? 'Order ready hai' : 'Order summary ready'}
                </h2>
                <p className="text-xs text-ink-secondary">
                  {lang === 'hinglish'
                    ? 'Agar WhatsApp open nahi hua to neeche click karein.'
                    : 'If WhatsApp did not open automatically, use the button below.'}
                </p>
              </div>
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 px-4 rounded-md bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
              >
                Open WhatsApp ({WHATSAPP_DISPLAY})
              </a>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};

export default PaymentModal;
