import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import {
  BUSINESS_INFO,
  PolicyType,
  WHATSAPP_DISPLAY,
} from '../data/qwbData';

interface PolicyModalProps {
  activePolicy: PolicyType | null;
  onChangePolicy: (policy: PolicyType) => void;
  onClose: () => void;
}

const PolicyModal: React.FC<PolicyModalProps> = ({
  activePolicy,
  onChangePolicy,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePolicy && !dialog.open) {
      dialog.showModal();
    } else if (!activePolicy && dialog.open) {
      dialog.close();
    }
  }, [activePolicy]);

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

  if (!activePolicy) return null;

  const tabs: { id: PolicyType; label: string }[] = [
    { id: 'refund', label: 'Refund Policy' },
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'terms', label: 'Terms of Service' },
  ];

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="policy-dialog-title"
      onClose={onClose}
      className="w-[min(680px,calc(100dvw-1.5rem))] rounded-lg bg-white border border-line-strong overflow-hidden"
    >
      <div className="flex flex-col max-h-[88dvh]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-line bg-white shrink-0">
          <div>
            <h1 id="policy-dialog-title" className="font-display text-base font-bold text-ink">
              Policies &amp; Buyer Protection
            </h1>
            <p className="text-[11px] text-ink-muted">
              Last updated: {BUSINESS_INFO.lastPolicyUpdate}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close policy dialog"
            className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-surface-muted text-ink-secondary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Policy Tabs */}
        <div
          role="tablist"
          aria-label="Policy documents"
          className="flex items-center gap-5 px-5 border-b border-line bg-surface-muted/50 overflow-x-auto no-scrollbar shrink-0"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={activePolicy === tab.id}
              onClick={() => onChangePolicy(tab.id)}
              className={`underline-tab py-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                activePolicy === tab.id ? 'text-brand' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-7 text-sm text-ink-secondary leading-relaxed space-y-4">
          {activePolicy === 'refund' && (
            <>
              <h2 className="font-display text-lg font-bold text-ink">
                Refund &amp; Replacement Policy
              </h2>
              <p>
                Because QWB question banks are delivered as downloadable digital PDF files, we
                follow a clear, fair policy for both students and parents:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-ink">Undelivered order (Full Refund):</strong> If your
                  payment succeeds and we fail to deliver the PDF link within{' '}
                  <strong className="text-ink">24 hours</strong>, you are eligible for a 100%
                  refund to the original payment method.
                </li>
                <li>
                  <strong className="text-ink">Wrong file or corrupted PDF (Replacement / Refund):</strong>{' '}
                  If you receive the wrong exam/subject or a damaged file, message{' '}
                  <strong className="text-ink">{WHATSAPP_DISPLAY}</strong> with your payment
                  reference. We will send the corrected file within 24 hours, or issue a full
                  refund if unresolved.
                </li>
                <li>
                  <strong className="text-ink">Duplicate payment:</strong> Any accidental double
                  charge for the same order is refunded in full once verified.
                </li>
                <li>
                  <strong className="text-ink">Non-refundable cases:</strong> Once a digital PDF
                  has been delivered and successfully downloaded/accessed, change-of-mind refunds
                  are not available. Please inspect the free sample pages before ordering.
                </li>
                <li>
                  <strong className="text-ink">Refund timeline:</strong> Approved refunds are
                  initiated within 24–48 hours and typically reflect in 5–7 business days
                  depending on your bank or UPI provider.
                </li>
              </ul>
              <p className="text-xs text-ink-muted pt-2 border-t border-line">
                To request a replacement or refund, email {BUSINESS_INFO.email} or WhatsApp{' '}
                {WHATSAPP_DISPLAY} with your payment UTR / transaction ID.
              </p>
            </>
          )}

          {activePolicy === 'privacy' && (
            <>
              <h2 className="font-display text-lg font-bold text-ink">Privacy Policy</h2>
              <p>
                {BUSINESS_INFO.brandName} collects only the minimum details needed to fulfill
                your PDF order and support your query.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-ink">Information collected:</strong> Student name,
                  WhatsApp/mobile number, selected exam/subject, and class/batch.
                </li>
                <li>
                  <strong className="text-ink">How it is used:</strong> Solely to share your
                  verified payment link, deliver your purchased PDF, and respond to support
                  requests.
                </li>
                <li>
                  <strong className="text-ink">No third-party selling:</strong> We do not sell,
                  rent, or share student or parent phone numbers with coaching institutes, loan
                  providers, or telecallers.
                </li>
                <li>
                  <strong className="text-ink">Payments:</strong> We never collect or store UPI
                  PINs, card numbers, or net-banking passwords on this website. Payments are
                  processed via {BUSINESS_INFO.paymentGateway}.
                </li>
                <li>
                  <strong className="text-ink">Data deletion:</strong> Request removal of your
                  contact record anytime via {BUSINESS_INFO.email} or WhatsApp{' '}
                  {WHATSAPP_DISPLAY}.
                </li>
              </ul>
            </>
          )}

          {activePolicy === 'terms' && (
            <>
              <h2 className="font-display text-lg font-bold text-ink">Terms of Service</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-ink">Independent educational resource:</strong> QWB is
                  not affiliated with, endorsed by, or connected to NTA (National Testing Agency),
                  NMC, IITs, or any government examination authority.
                </li>
                <li>
                  <strong className="text-ink">No outcome guarantees:</strong> Our PDFs are
                  structured from historical 2016–2025 paper trends to assist revision. We do not
                  guarantee specific questions, scores, percentiles, or ranks in any exam.
                </li>
                <li>
                  <strong className="text-ink">Personal use license:</strong> Purchased PDFs are
                  for single-student personal study and printing. Reselling, uploading to public
                  Telegram/WhatsApp channels, or redistributing files commercially is prohibited.
                </li>
                <li>
                  <strong className="text-ink">Accuracy reporting:</strong> While answers are
                  checked against official NTA keys and NCERT textbooks, if you spot any typo or
                  error, report it on WhatsApp ({WHATSAPP_DISPLAY}) and we will send an updated
                  copy.
                </li>
                <li>
                  <strong className="text-ink">Governing law:</strong> These terms are governed
                  by the laws of India ({BUSINESS_INFO.jurisdiction}).
                </li>
              </ul>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
};

export default PolicyModal;
