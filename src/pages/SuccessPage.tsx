import React from 'react';
import { Bookmark, FileText } from 'lucide-react';
import { formatINR, Pack } from '../data/catalog';
import { CheckGreenBadge, MarkerUnderline } from '../components/Icons';
import { OrderRecord } from '../components/Modals';
import { SubjectBook3D } from '../components/SubjectBook3D';
import { MicroBurst } from '../components/MicroBurst';

interface SuccessPageProps {
  pack: Pack;
  order: OrderRecord;
  onGoToLibrary: () => void;
  onViewReceipt: () => void;
  onOpenSupport: () => void;
}

export const SuccessPage: React.FC<SuccessPageProps> = ({
  pack,
  order,
  onGoToLibrary,
  onViewReceipt,
  onOpenSupport,
}) => {
  return (
    <div className="bg-graph-page flex min-h-[calc(100dvh-71px)] flex-col items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-[760px] rounded-[20px] border border-[#C6D4EC] bg-white px-5 py-9 text-center shadow-card sm:px-10 sm:py-11">
        {/* Green check circle with radial starburst matching Screen 11 */}
        <div className="relative mx-auto flex h-24 w-44 items-center justify-center" aria-hidden="true">
          <MicroBurst
            triggerKey={order.orderId}
            size="lg"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />
          {/* Blue left starburst */}
          <svg
            viewBox="0 0 36 36"
            className="qwb-star-pop absolute left-3 top-1 h-8 w-8 text-action"
            style={{ '--star-delay': '180ms' } as React.CSSProperties}
          >
            <path d="M18 3V11M18 25V33M3 18H11M25 18H33M7.5 7.5L13 13M23 23L28.5 28.5M28.5 7.5L23 13M13 23L7.5 28.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
          {/* Yellow right starburst */}
          <svg
            viewBox="0 0 36 36"
            className="qwb-star-pop absolute right-4 top-0 h-8 w-8 text-marker"
            style={{ '--star-delay': '260ms' } as React.CSSProperties}
          >
            <path d="M18 3V11M18 25V33M3 18H11M25 18H33M7.5 7.5L13 13M23 23L28.5 28.5M28.5 7.5L23 13M13 23L7.5 28.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
          {/* Teal bottom-right starburst */}
          <svg
            viewBox="0 0 36 36"
            className="qwb-star-pop absolute bottom-0 right-6 h-7 w-7 text-teal"
            style={{ '--star-delay': '340ms' } as React.CSSProperties}
          >
            <path d="M18 4V11M18 25V32M4 18H11M25 18H32M8 8L13 13M23 23L28 28M28 8L23 13M13 23L8 28" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          </svg>
          {/* Gradient green circle */}
          <div
            className="qwb-pop flex h-[88px] w-[88px] items-center justify-center rounded-full shadow-md"
            style={{ background: 'linear-gradient(145deg, #4FE0AA 0%, #1BC47D 60%, #10B16D 100%)' }}
          >
            <svg viewBox="0 0 40 40" fill="none" className="h-12 w-12 text-white">
              <path
                d="M8.5 21L16.5 29L31.5 12"
                stroke="currentColor"
                strokeWidth="4.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="qwb-check-draw"
              />
            </svg>
          </div>
        </div>

        <h1 className="text-page-title mt-3 text-ink">
          Payment{' '}
          <MarkerUnderline offsetClass="-bottom-[0.14em]">successful</MarkerUnderline>
        </h1>
        <p className="mt-3 text-[1.12rem] text-ink-secondary">
          Your question bank is ready in My library.
        </p>

        {/* Order confirmation row */}
        <div className="mx-auto mt-7 flex max-w-[650px] flex-col items-center gap-4 rounded-[16px] border border-[#C6D4EC] bg-white p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex w-full items-center gap-4 sm:w-auto">
            <div
              className="w-[112px] shrink-0 overflow-hidden rounded-[12px] sm:w-[138px]"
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
              <div className="font-display text-[1.28rem] font-extrabold text-ink sm:text-[1.45rem]">
                {pack.title}
              </div>
              <div className="mt-0.5 text-[0.98rem] text-ink-secondary">
                {pack.questionsCount} questions · {pack.language} {pack.format}
              </div>
            </div>
          </div>

          <div className="flex w-full items-center justify-between border-t border-[#DCE4F2] pt-3 sm:w-auto sm:flex-col sm:items-end sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <span className="font-display text-[1.8rem] font-extrabold text-ink tabular-nums">
              {formatINR(order.amount)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[1.02rem] font-extrabold text-success">
              <CheckGreenBadge size="md" />
              <span>Paid</span>
            </span>
          </div>
        </div>

        <p className="mt-5 text-[1rem] text-ink-secondary">
          Receipt sent to <span className="font-semibold text-ink">{order.email}</span>
        </p>
        <p className="mt-1.5 text-[0.78rem] text-ink-muted">
          AI-assisted independent practice PDF · Final digital sale (no returns or refunds)
        </p>

        <div className="mx-auto mt-5 max-w-[650px]">
          <button
            type="button"
            onClick={onGoToLibrary}
            className="btn-primary w-full text-[1.1rem]"
          >
            <Bookmark className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            <span>Go to My library</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onViewReceipt}
          className="mt-4 inline-flex min-h-[40px] items-center gap-2 text-[1.02rem] font-bold text-action underline underline-offset-4 hover:text-action-hover"
        >
          <FileText className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          <span>View receipt</span>
        </button>
      </div>

      <p className="mt-6 text-center text-[0.98rem] text-ink-secondary">
        Need help with this order?{' '}
        <button
          type="button"
          onClick={onOpenSupport}
          className="font-bold text-action underline underline-offset-2 hover:text-action-hover"
        >
          Contact support
        </button>
      </p>
    </div>
  );
};
