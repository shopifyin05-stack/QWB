import React, { useEffect, useRef } from 'react';
import { Download, ExternalLink, Headphones, MessageCircle, Printer, X } from 'lucide-react';
import {
  buildSupportWhatsAppUrl,
  formatINR,
  getPackBySlug,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_WHATSAPP_DISPLAY,
} from '../data/catalog';
import { SAMPLE_QUESTIONS } from '../data/questions';
import { PolicyKey } from './SiteFooter';
import { CheckGreenBadge } from './Icons';
import { QwbLogo } from './QwbLogo';
import {
  JeeMathsPagePreview,
  JeeSolutionsPagePreview,
  NeetPhysicsPagePreview,
  NeetSolutionsPagePreview,
} from './SamplePagePreviews';

export interface OrderRecord {
  orderId: string;
  packSlug: string;
  packTitle: string;
  questionsCount: number;
  amount: number;
  email: string;
  paymentMethod: 'upi' | 'card' | 'netbanking';
  status: 'paid' | 'pending' | 'failed';
  createdAt: string;
}

const useNativeModal = (open: boolean, onClose: () => void) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    // Light-dismiss fallback for browsers without closedby="any"
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [onClose]);

  return ref;
};

/* ---------- Receipt Modal ---------- */
export const ReceiptModal: React.FC<{
  order: OrderRecord | null;
  onClose: () => void;
}> = ({ order, onClose }) => {
  const ref = useNativeModal(Boolean(order), onClose);
  const methodLabel =
    order?.paymentMethod === 'card'
      ? 'Debit or credit card'
      : order?.paymentMethod === 'netbanking'
        ? 'Net banking'
        : 'UPI';

  return (
    <dialog
      ref={ref}
      aria-labelledby="receipt-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-[min(560px,calc(100dvw-1.5rem))] rounded-[16px] bg-white shadow-popover"
    >
      {order && (
        <div className="printable-area overflow-hidden rounded-[16px] border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line-soft bg-graph-banner px-6 py-4">
            <QwbLogo compact />
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close receipt"
              className="no-print inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-ink hover:bg-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-5 p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[0.78rem] font-extrabold uppercase tracking-[0.06em] text-action">
                  Order receipt
                </div>
                <h1 id="receipt-title" className="mt-1 font-display text-[1.5rem] font-extrabold text-ink">
                  {order.packTitle}
                </h1>
                <p className="mt-0.5 text-[0.92rem] text-ink-muted">
                  Order reference: <span className="font-semibold text-ink tabular-nums">{order.orderId}</span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-[0.86rem] font-bold text-success">
                <CheckGreenBadge size="sm" />
                <span>{order.status === 'paid' ? 'Paid' : order.status === 'pending' ? 'Pending' : 'Failed'}</span>
              </span>
            </div>

            <dl className="divide-y divide-line-soft rounded-[12px] border border-line-soft bg-[#FAFBFD] px-4 py-1 text-[0.94rem]">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-ink-muted">Delivery email</dt>
                <dd className="break-all text-right font-semibold text-ink">{order.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-ink-muted">Payment method</dt>
                <dd className="font-semibold text-ink">{methodLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-ink-muted">Date</dt>
                <dd className="font-semibold text-ink">{order.createdAt}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-ink-muted">Format</dt>
                <dd className="font-semibold text-ink">
                  {order.questionsCount} questions · English PDF
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5 text-[1.06rem]">
                <dt className="font-bold text-ink">Total paid</dt>
                <dd className="font-display text-[1.25rem] font-extrabold text-ink tabular-nums">
                  {formatINR(order.amount)}
                </dd>
              </div>
            </dl>

            <p className="text-[0.82rem] text-ink-muted">
              Demo receipt for preview. No real payment was collected. Keep your delivery email to
              sign in and access your library anytime.
            </p>

            <div className="no-print flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-primary flex-1"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print receipt</span>
              </button>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="btn-secondary flex-1"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};

/* ---------- Interactive PDF Reader Modal ---------- */
export const PdfViewerModal: React.FC<{
  packSlug: string | null;
  onClose: () => void;
  onDownload: (packSlug: string) => void;
}> = ({ packSlug, onClose, onDownload }) => {
  const ref = useNativeModal(Boolean(packSlug), onClose);
  const pack = packSlug ? getPackBySlug(packSlug) : null;
  const sampleQs = pack ? SAMPLE_QUESTIONS[pack.exam] : [];

  return (
    <dialog
      ref={ref}
      aria-labelledby="pdf-viewer-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-[min(920px,calc(100dvw-1.5rem))] rounded-[16px] bg-white shadow-popover"
    >
      {pack && (
        <div className="printable-area flex max-h-[88dvh] flex-col overflow-hidden rounded-[16px] border border-line bg-white">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-line-soft bg-ink px-5 py-3.5 text-white">
            <div className="min-w-0">
              <h1 id="pdf-viewer-title" className="truncate font-display text-[1.08rem] font-bold text-white">
                {pack.title} — PDF Reader
              </h1>
              <p className="text-[0.8rem] text-white/75">
                {pack.questionsCount} questions · English · Printable edition preview
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onDownload(pack.slug)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] bg-action px-3.5 text-[0.88rem] font-bold text-white hover:bg-action-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Download</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] border border-white/25 bg-white/10 px-3.5 text-[0.88rem] font-bold text-white hover:bg-white/20"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Print</span>
              </button>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                aria-label="Close PDF reader"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-white hover:bg-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto bg-[#EEF3FB] p-4 sm:p-6">
            <div className="overflow-hidden rounded-[12px] border border-line bg-white shadow-card">
              {pack.exam === 'neet' ? <NeetPhysicsPagePreview /> : <JeeMathsPagePreview />}
            </div>

            <div className="overflow-hidden rounded-[12px] border border-line bg-white shadow-card">
              {pack.exam === 'neet' ? <NeetSolutionsPagePreview /> : <JeeSolutionsPagePreview />}
            </div>

            <div className="rounded-[12px] border border-line bg-white p-6 shadow-card sm:p-8">
              <div className="mb-4 border-b border-line-soft pb-2.5 font-display text-[1.15rem] font-bold text-action">
                {pack.examLabel} — Included Recurring Practice Set
              </div>
              <div className="space-y-5">
                {sampleQs.map((q, idx) => (
                  <article key={q.id} className="border-b border-[#EDF1F8] pb-4 last:border-0 last:pb-0">
                    <div className="flex flex-wrap items-center gap-2 text-[0.78rem] font-bold text-ink-muted">
                      <span className="rounded bg-action-soft px-2 py-0.5 text-action">
                        {q.subjectLabel}
                      </span>
                      <span>{q.chapter}</span>
                    </div>
                    <p className="mt-1.5 font-semibold text-ink">
                      {idx + 1}. {q.prompt}
                    </p>
                    <p className="mt-1 text-[0.9rem] text-success font-semibold">
                      Answer: ({q.correctKey}) — {q.explanation}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};

/* ---------- Support Modal ---------- */
export const SupportModal: React.FC<{
  open: boolean;
  contextEmail?: string;
  onClose: () => void;
}> = ({ open, contextEmail, onClose }) => {
  const ref = useNativeModal(open, onClose);
  const waUrl = buildSupportWhatsAppUrl(
    `Hello QWB Support, I need help with my question bank${
      contextEmail ? ` (email: ${contextEmail})` : ''
    }.`
  );

  return (
    <dialog
      ref={ref}
      aria-labelledby="support-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-[min(480px,calc(100dvw-1.5rem))] rounded-[16px] bg-white shadow-popover"
    >
      <div className="rounded-[16px] border border-line bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-action-soft text-action">
              <Headphones className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h1 id="support-title" className="font-display text-[1.35rem] font-extrabold text-ink">
                Need help?
              </h1>
              <p className="text-[0.88rem] text-ink-muted">{SUPPORT_HOURS}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close support dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-ink hover:bg-action-soft"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-secondary">
          If you have trouble with an email verification code, a pending payment, or downloading a
          PDF from My library, share your order reference or sign-in email and we’ll help quickly.
        </p>

        <div className="mt-5 space-y-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Chat on WhatsApp ({SUPPORT_WHATSAPP_DISPLAY})</span>
            <ExternalLink className="h-4 w-4 opacity-80" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('QWB Support Request')}`}
            className="btn-secondary w-full"
          >
            <span>Email {SUPPORT_EMAIL}</span>
          </a>
        </div>
      </div>
    </dialog>
  );
};

/* ---------- Policy & About Modal ---------- */
const POLICY_COPY: Record<PolicyKey, { title: string; eyebrow: string; paragraphs: string[] }> = {
  about: {
    eyebrow: 'ABOUT QWB',
    title: 'Question Wala Banks',
    paragraphs: [
      'QWB creates clean, focused NEET UG and JEE Main practice PDFs organised around recurring concepts from 10 years of past papers.',
      'Every pack includes step-by-step worked solutions and clear digital formatting so students can study on a phone, tablet, or printed paper with no subscription lock-in.',
      'Independent practice material. QWB has no affiliation with the National Testing Agency (NTA) or any official exam body.',
    ],
  },
  refund: {
    eyebrow: 'POLICY',
    title: 'Refund policy',
    paragraphs: [
      'Because QWB question banks are digital PDF packs delivered instantly into My library after checkout, completed downloads are generally non-refundable.',
      'If money was deducted twice, a payment stayed pending without unlocking your pack, or a file fails to open, contact support with your order reference and delivery email within 7 days for resolution or a refund.',
    ],
  },
  privacy: {
    eyebrow: 'POLICY',
    title: 'Privacy policy',
    paragraphs: [
      'We use your email address solely to send your 6-digit verification code, deliver order receipts, and keep your purchased packs accessible in My library.',
      'Payment card or UPI details are handled by the payment provider and are never stored by QWB. In this design preview, sign-in and library records are stored locally in your browser.',
    ],
  },
  terms: {
    eyebrow: 'POLICY',
    title: 'Terms of use',
    paragraphs: [
      'Each purchased pack is for personal, non-commercial study and printing by the student or family who bought it. Redistribution or resale is not permitted.',
      'No exam question bank can guarantee exact questions appearing in future exams. QWB helps students practise recurring concepts based on historical trends.',
    ],
  },
};

export const PolicyModal: React.FC<{
  policy: PolicyKey | null;
  onSelectPolicy: (p: PolicyKey) => void;
  onClose: () => void;
}> = ({ policy, onSelectPolicy, onClose }) => {
  const ref = useNativeModal(Boolean(policy), onClose);
  const content = policy ? POLICY_COPY[policy] : null;

  return (
    <dialog
      ref={ref}
      aria-labelledby="policy-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-[min(600px,calc(100dvw-1.5rem))] rounded-[16px] bg-white shadow-popover"
    >
      {policy && content && (
        <div className="rounded-[16px] border border-line bg-white p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[0.76rem] font-extrabold uppercase tracking-[0.06em] text-action">
                {content.eyebrow}
              </div>
              <h1 id="policy-title" className="mt-1 font-display text-[1.5rem] font-extrabold text-ink">
                {content.title}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close dialog"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-ink hover:bg-action-soft"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-b border-line-soft pb-3">
            {(['about', 'refund', 'privacy', 'terms'] as PolicyKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => onSelectPolicy(key)}
                className={`rounded-lg px-3 py-1.5 text-[0.86rem] font-bold transition ${
                  key === policy
                    ? 'bg-action text-white'
                    : 'bg-action-soft text-ink hover:bg-[#DDE7FF]'
                }`}
              >
                {key === 'about'
                  ? 'About QWB'
                  : key === 'refund'
                    ? 'Refund'
                    : key === 'privacy'
                      ? 'Privacy'
                      : 'Terms'}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-3.5 text-[0.97rem] leading-relaxed text-ink-secondary">
            {content.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="btn-primary min-w-[120px]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};
