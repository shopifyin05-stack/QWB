import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ShieldCheck,
  MessageCircle,
  CheckCircle2,
  FileText,
  ArrowRight,
  Lock,
} from 'lucide-react';
import {
  BankPackage,
  ExamType,
  Language,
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
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  pkg,
  exam,
  chosenSubject,
  lang,
  onClose,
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

  // Fallback light-dismiss for Safari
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
    `Please share the verified payment link & PDF delivery confirmation.`,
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
      className="w-[min(520px,calc(100dvw-1.5rem))] rounded-2xl bg-white shadow-2xl overflow-hidden"
    >
      <div className="flex flex-col max-h-[90dvh]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 bg-navy text-white">
          <div>
            <h1 id="checkout-dialog-title" className="font-display text-base sm:text-lg font-bold leading-snug">
              {lang === 'hinglish' ? 'Order & Instant PDF Delivery' : 'Complete Your Order'}
            </h1>
            <p className="text-[11px] text-navy-100 flex items-center gap-1 mt-0.5">
              <Lock className="w-3 h-3 text-teal-300" aria-hidden="true" />
              <span>One-time payment · No auto-debit</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close checkout dialog"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 hover:bg-white/25 text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 space-y-5">
          {/* Order Summary Card */}
          <div className="rounded-xl bg-paper border border-paper-line p-4 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-white border border-paper-line flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-navy" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-sm text-navy leading-snug">
                  {exam.toUpperCase()} — {pkg.title[lang]}
                  {subjectSuffix}
                </div>
                <div className="font-mono text-[11px] text-ink-subtle mt-0.5">
                  {pkg.pagesLabel} · {pkg.questionsLabel}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-display text-xl font-extrabold text-navy tabular-nums">
                ₹{pkg.price}
              </div>
              <div className="text-[10px] font-semibold text-verified-dark">Total</div>
            </div>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="qwb-student-name" className="block text-xs font-bold text-navy mb-1">
                  {lang === 'hinglish' ? 'Student ka naam' : 'Student name'}
                </label>
                <input
                  id="qwb-student-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-paper-line bg-paper text-sm text-navy placeholder:text-ink-subtle/70 focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="qwb-phone" className="block text-xs font-bold text-navy mb-1">
                  {lang === 'hinglish'
                    ? 'WhatsApp number (PDF delivery ke liye)'
                    : 'WhatsApp number (for PDF delivery)'}
                </label>
                <p id="qwb-phone-hint" className="text-[11px] text-ink-subtle mb-1.5">
                  {lang === 'hinglish'
                    ? 'Isi number pe PDF link bheja jayega — zero spam calls.'
                    : 'Your PDF download link will be sent here — zero spam.'}
                </p>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-paper-line bg-paper-warm text-xs font-mono font-semibold text-ink-muted">
                    +91
                  </span>
                  <input
                    id="qwb-phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required
                    aria-describedby="qwb-phone-hint"
                    autoComplete="tel-national"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="flex-1 px-3.5 py-2.5 rounded-r-xl border border-paper-line bg-paper text-sm text-navy placeholder:text-ink-subtle/70 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="qwb-class" className="block text-xs font-bold text-navy mb-1">
                  {lang === 'hinglish' ? 'Current class / target' : 'Current class / batch'}
                </label>
                <select
                  id="qwb-class"
                  value={targetClass}
                  onChange={(e) => setTargetClass(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-paper-line bg-paper text-sm text-navy font-medium focus:bg-white"
                >
                  <option value="Class 11">Class 11</option>
                  <option value="Class 12">Class 12</option>
                  <option value="Dropper">Dropper / Repeat Year</option>
                  <option value="Parent Ordering">Parent ordering for child</option>
                </select>
              </div>

              {/* Honest Verification Explanation */}
              <div className="flex items-start gap-2.5 rounded-xl bg-verified-soft/80 border border-teal-200 p-3 text-xs text-navy leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-verified shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  {lang === 'hinglish'
                    ? `Safe checkout: Click karne par WhatsApp (${WHATSAPP_DISPLAY}) open hoga aapke order summary ke saath — hum verified payment link bhejenge aur confirm hote hi PDF turant deliver karenge.`
                    : `Verified handoff: Continuing opens WhatsApp (${WHATSAPP_DISPLAY}) with your exact order summary so our team sends the official payment link and delivers your PDF immediately.`}
                </p>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-verified text-white text-sm font-bold hover:bg-verified-dark transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'hinglish'
                    ? `Confirm & Continue to Pay ₹${pkg.price}`
                    : `Continue to Verified Payment — ₹${pkg.price}`}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full bg-verified-soft border border-teal-200 text-verified flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-lg font-extrabold text-navy mb-1">
                  {lang === 'hinglish' ? 'Order Summary Ready Hai!' : 'Order Summary Opened!'}
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {lang === 'hinglish'
                    ? 'Agar WhatsApp automatically nahi khula to neeche button dabao aur message send karo.'
                    : 'If WhatsApp did not open automatically, tap the button below to send your order summary.'}
                </p>
              </div>
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-verified text-white text-sm font-bold hover:bg-verified-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Open WhatsApp ({WHATSAPP_DISPLAY})</span>
              </a>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="text-xs font-semibold text-ink-subtle hover:text-navy underline underline-offset-4"
              >
                {lang === 'hinglish' ? 'Website par wapas jao' : 'Return to page'}
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};

export default PaymentModal;
