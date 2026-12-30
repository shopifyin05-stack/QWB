import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Download, Landmark, Lock, Mail } from 'lucide-react';
import { formatINR, Pack } from '../data/catalog';
import { CheckGreenBadge, MarkerUnderline, UpiMark } from '../components/Icons';
import { PolicyKey } from '../components/SiteFooter';
import { SubjectBook3D } from '../components/SubjectBook3D';
import { RecoveryBanner } from '../components/RecoveryBanner';
import { triggerHaptic } from '../utils/feedback';

export type PaymentMethod = 'upi' | 'card' | 'netbanking';

interface CheckoutPageProps {
  pack: Pack;
  email: string;
  onChangeEmail: () => void;
  onBackToPack: () => void;
  onOpenPolicy: (p: PolicyKey) => void;
  onPay: (method: PaymentMethod, outcome: 'paid' | 'pending' | 'failed') => void;
  initialFailed?: boolean;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  pack,
  email,
  onChangeEmail,
  onBackToPack,
  onOpenPolicy,
  onPay,
  initialFailed = false,
}) => {
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [agreed, setAgreed] = useState(false);
  const [agreeError, setAgreeError] = useState(false);
  const [shakeTick, setShakeTick] = useState(0);
  const [showFailed, setShowFailed] = useState(initialFailed);
  const [showPending, setShowPending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      triggerHaptic('error');
      setAgreeError(true);
      setShakeTick((n) => n + 1);
      return;
    }
    triggerHaptic('success');
    setAgreeError(false);
    setShowFailed(false);
    setShowPending(false);
    onPay(method, 'paid');
  };

  const renderPolicyConsent = (idSuffix: string) => (
    <div
      key={`${idSuffix}-${shakeTick}`}
      className={`rounded-[12px] border p-3.5 text-left transition ${
        agreeError
          ? 'qwb-shake border-2 border-danger bg-danger-soft'
          : agreed
            ? 'border-action/50 bg-[#F2F6FF]'
            : 'border-[#CBD5E8] bg-[#F8FAFF]'
      }`}
    >
      <div className="flex items-start gap-3">
        <label
          htmlFor={`policy-agree-${idSuffix}`}
          className="qwb-tap relative mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center"
        >
          <input
            id={`policy-agree-${idSuffix}`}
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              triggerHaptic('select');
              setAgreed(e.target.checked);
              if (e.target.checked) setAgreeError(false);
            }}
            className="visually-hidden"
          />
          <span
            aria-hidden="true"
            className={`flex h-5 w-5 items-center justify-center rounded-[6px] border-2 transition ${
              agreed
                ? 'border-action bg-action text-white'
                : agreeError
                  ? 'border-danger bg-white'
                  : 'border-[#7E8FA9] bg-white'
            }`}
          >
            {agreed && (
              <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                <path
                  d="M3 8.5L6.4 11.8L13 4.5"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="qwb-check-draw"
                />
              </svg>
            )}
          </span>
        </label>

        <div className="text-[0.83rem] leading-relaxed text-ink-secondary">
          <label htmlFor={`policy-agree-${idSuffix}`} className="cursor-pointer font-medium text-ink">
            I understand QWB packs are{' '}
            <strong className="font-bold">AI-assisted digital PDFs</strong> (independent of NTA,
            may contain errors) and all sales are final with{' '}
            <strong className="font-bold">no returns or refunds</strong>. I agree to the{' '}
          </label>
          <button
            type="button"
            onClick={() => onOpenPolicy('ai')}
            className="font-bold text-action underline underline-offset-2"
          >
            AI Disclosure
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onOpenPolicy('refund')}
            className="font-bold text-action underline underline-offset-2"
          >
            No Refund Policy
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onOpenPolicy('privacy')}
            className="font-bold text-action underline underline-offset-2"
          >
            Privacy
          </button>{' '}
          &amp;{' '}
          <button
            type="button"
            onClick={() => onOpenPolicy('terms')}
            className="font-bold text-action underline underline-offset-2"
          >
            Terms
          </button>
          .
        </div>
      </div>

      {agreeError && (
        <p role="alert" className="mt-2 pl-9 text-[0.8rem] font-bold text-danger">
          Please confirm the AI disclosure &amp; no-refund policy to continue.
        </p>
      )}
    </div>
  );

  return (
    <div className="bg-graph-page min-h-[calc(100dvh-71px)] pb-14 pt-5 lg:pt-8">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackToPack}
          className="qwb-tap hidden items-center gap-1.5 text-[1rem] font-bold text-action hover:underline lg:inline-flex"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
          <span>Back to pack</span>
        </button>

        <h1 className="text-page-title mt-1 text-ink">
          Check<MarkerUnderline offsetClass="-bottom-[0.14em]">out</MarkerUnderline>
        </h1>

        {showFailed && (
          <RecoveryBanner
            stateKey="payment-failed"
            onAction={() => setShowFailed(false)}
            className="mt-5"
          />
        )}
        {showPending && (
          <RecoveryBanner
            stateKey="payment-pending"
            onAction={() => onPay(method, 'pending')}
            className="mt-5"
          />
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-7"
        >
          {/* Mobile top compact summary card matching Screen 13c */}
          <div className="flex items-center gap-4 rounded-[16px] border border-[#C6D4EC] bg-white p-4 lg:hidden">
            <div
              className="w-[88px] shrink-0 overflow-hidden rounded-[10px]"
              style={{ backgroundColor: pack.tintBg }}
            >
              {pack.coverType === 'image' && pack.coverImage ? (
                <img
                  src={pack.coverImage}
                  alt={pack.title}
                  className="aspect-[446/286] h-auto w-full object-cover"
                />
              ) : (
                <div className="aspect-[446/286] w-full overflow-hidden">
                  <SubjectBook3D subject={pack.subject || 'physics'} examLabel={pack.examLabel} />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <div className="font-display text-[1.18rem] font-extrabold text-ink">
                {pack.title}
              </div>
              <div className="text-[0.9rem] text-ink-secondary">
                {pack.language} {pack.format} · AI-assisted
              </div>
              <div className="mt-1 font-display text-[1.5rem] font-extrabold text-ink tabular-nums">
                {formatINR(pack.price)}
              </div>
            </div>
          </div>

          {/* Left column: Library account + Payment method */}
          <div className="space-y-5 lg:col-span-7">
            {/* Library account card (green tint on mobile matching Screen 13c, crisp white on desktop matching Screen 10) */}
            <section className="rounded-[16px] border border-[#BDE7D9] bg-teal-tint p-4 sm:p-6 lg:border-[#C6D4EC] lg:bg-white">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="hidden lg:inline-flex">
                    <CheckGreenBadge size="lg" />
                  </span>
                  <h2 className="font-display text-[1.15rem] font-extrabold text-ink lg:text-[1.45rem]">
                    Library account
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onChangeEmail}
                    className="hidden text-[0.98rem] font-bold text-action hover:underline lg:inline"
                  >
                    Change
                  </button>
                  <span className="lg:hidden">
                    <CheckGreenBadge size="md" />
                  </span>
                </div>
              </div>

              <div className="mt-1 flex items-center gap-2.5 lg:mt-4">
                <Mail className="hidden h-5 w-5 text-ink lg:block" strokeWidth={2} aria-hidden="true" />
                <span className="break-all text-[0.98rem] font-medium text-ink lg:text-[1.12rem] lg:font-bold">
                  {email}
                </span>
              </div>
              <p className="mt-1.5 hidden text-[0.98rem] text-ink-secondary lg:block">
                Your PDF and receipt will go to this account.
              </p>
              <button
                type="button"
                onClick={onChangeEmail}
                className="mt-1.5 text-[0.88rem] font-bold text-action underline underline-offset-2 lg:hidden"
              >
                Change email
              </button>
            </section>

            {/* Payment method radios */}
            <section className="rounded-[16px] border border-[#C6D4EC] bg-white p-4 sm:p-6">
              <h2 className="font-display text-[1.32rem] font-extrabold text-ink sm:text-[1.45rem]">
                Payment method
              </h2>

              <fieldset className="mt-4 space-y-3">
                <legend className="visually-hidden">Select payment method</legend>

                {(
                  [
                    {
                      id: 'upi',
                      title: 'UPI',
                      desc: 'Choose your UPI app on the next screen',
                      icon: <UpiMark className="h-8 w-8 shrink-0" />,
                    },
                    {
                      id: 'card',
                      title: 'Debit or credit card',
                      desc: '',
                      icon: (
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-white text-ink">
                          <CreditCard className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                        </span>
                      ),
                    },
                    {
                      id: 'netbanking',
                      title: 'Net banking',
                      desc: '',
                      icon: (
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-ink">
                          <Landmark className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                        </span>
                      ),
                    },
                  ] as { id: PaymentMethod; title: string; desc: string; icon: React.ReactNode }[]
                ).map((opt) => {
                  const selected = method === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`qwb-tap flex min-h-[60px] cursor-pointer items-center gap-4 rounded-[12px] px-4 py-3 transition ${
                        selected
                          ? 'border-2 border-action bg-[#EBF1FF]'
                          : 'border border-[#A4B3CE] bg-white hover:border-action/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment-method"
                        value={opt.id}
                        checked={selected}
                        onChange={() => {
                          triggerHaptic('select');
                          setMethod(opt.id);
                        }}
                        className="visually-hidden"
                      />
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                          selected ? 'border-action bg-white' : 'border-[#7E8FA9] bg-white'
                        }`}
                      >
                        {selected && <span className="qwb-pop h-3 w-3 rounded-full bg-action" />}
                      </span>
                      {opt.icon}
                      <span className="flex flex-col">
                        <span className="font-display text-[1.08rem] font-extrabold text-ink">
                          {opt.title}
                        </span>
                        {opt.desc && (
                          <span className="hidden text-[0.9rem] text-ink-secondary sm:block">
                            {opt.desc}
                          </span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </fieldset>

              <div className="mt-4 hidden items-center gap-2.5 text-[0.94rem] text-ink-secondary lg:flex">
                <Lock className="h-4 w-4 shrink-0 text-ink" strokeWidth={2.2} aria-hidden="true" />
                <span>Payment details are entered with the payment provider.</span>
              </div>
            </section>

            {/* Mobile total + mandatory policy consent + CTA matching Screen 13c */}
            <div className="space-y-3 pt-1 lg:hidden">
              <p className="text-[0.92rem] text-ink-secondary">
                One-time payment. No subscription. Digital PDF — final sale.
              </p>
              <div className="flex items-center justify-between border-t border-[#CBD5E8] pt-3">
                <span className="font-display text-[1.4rem] font-extrabold text-ink">Total</span>
                <span className="font-display text-[1.65rem] font-extrabold text-ink tabular-nums">
                  {formatINR(pack.price)}
                </span>
              </div>
              {renderPolicyConsent('mobile')}
              <button
                type="submit"
                className={`btn-primary w-full text-[1.08rem] ${agreed ? 'qwb-cta-sheen' : ''}`}
              >
                <Lock className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                <span>Pay {formatINR(pack.price)}</span>
                <span aria-hidden="true">→</span>
              </button>
              <p className="text-center text-[0.8rem] text-ink-muted">
                Demo checkout · No real money is collected.
              </p>
            </div>
          </div>

          {/* Right column: Desktop Order summary card matching Screen 10 */}
          <aside className="hidden rounded-[16px] border border-[#C6D4EC] bg-white p-6 lg:col-span-5 lg:block">
            <h2 className="font-display text-[1.55rem] font-extrabold text-ink">
              Order summary
            </h2>

            <div className="mt-4 flex items-center gap-4">
              <div
                className="w-[126px] shrink-0 overflow-hidden rounded-[12px]"
                style={{ backgroundColor: pack.tintBg }}
              >
                {pack.coverType === 'image' && pack.coverImage ? (
                  <img
                    src={pack.coverImage}
                    alt={pack.title}
                    className="aspect-[446/286] h-auto w-full object-cover"
                  />
                ) : (
                  <div className="aspect-[446/286] w-full overflow-hidden">
                    <SubjectBook3D subject={pack.subject || 'physics'} examLabel={pack.examLabel} />
                  </div>
                )}
              </div>
              <div>
                <div className="font-display text-[1.35rem] font-extrabold leading-tight text-ink">
                  {pack.title}
                </div>
                <div className="mt-1 text-[0.98rem] text-ink-secondary">
                  {pack.questionsCount} questions · {pack.language} {pack.format}
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 border-y border-[#DCE4F2] py-4 text-[1.05rem]">
              <div className="flex items-center justify-between">
                <span className="font-medium text-ink">Pack price</span>
                <span className="font-bold text-ink tabular-nums">{formatINR(pack.price)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-ink">Delivery</span>
                <span className="font-bold text-success">Free</span>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-display text-[1.55rem] font-extrabold text-ink">Total</span>
              <span className="font-display text-[1.95rem] font-extrabold text-ink tabular-nums">
                {formatINR(pack.price)}
              </span>
            </div>
            <p className="mt-1 text-[0.92rem] text-ink-secondary">
              One-time payment. No subscription. Digital PDF — final sale.
            </p>

            <div className="mt-4">{renderPolicyConsent('desktop')}</div>

            <button
              type="submit"
              className={`btn-primary mt-4 w-full text-[1.08rem] ${agreed ? 'qwb-cta-sheen' : ''}`}
            >
              <Lock className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              <span>Pay {formatINR(pack.price)}</span>
              <span aria-hidden="true">→</span>
            </button>

            <div className="mt-5 flex items-center justify-center gap-2.5 rounded-[12px] bg-teal-tint px-4 py-3.5 text-[0.96rem] font-extrabold text-ink">
              <Download className="h-5 w-5 text-ink" strokeWidth={2.3} aria-hidden="true" />
              <span>Download from My library after payment.</span>
            </div>

            {/* Quiet demo state preview helper */}
            <div className="mt-3 flex items-center justify-center gap-3 text-[0.78rem] text-ink-muted">
              <span>Demo preview:</span>
              <button
                type="button"
                onClick={() => {
                  setShowFailed(false);
                  setShowPending(true);
                }}
                className="underline hover:text-ink"
              >
                Pending
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => {
                  setShowPending(false);
                  setShowFailed(true);
                }}
                className="underline hover:text-ink"
              >
                Failed
              </button>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};
