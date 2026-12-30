import React from 'react';
import { RECOVERY_STATES, RecoveryStateKey } from '../data/faqs';

interface RecoveryBannerProps {
  stateKey: RecoveryStateKey;
  onAction: () => void;
  className?: string;
}

export const RecoveryBanner: React.FC<RecoveryBannerProps> = ({
  stateKey,
  onAction,
  className = '',
}) => {
  const s = RECOVERY_STATES[stateKey];
  return (
    <div
      role="status"
      className={`rounded-[16px] p-5 sm:p-6 ${s.bgClass} ${className}`}
    >
      <div className={`text-[0.78rem] font-extrabold tracking-[0.06em] uppercase ${s.eyebrowColor}`}>
        {s.eyebrow}
      </div>
      <h2 className="mt-1.5 font-display text-[1.25rem] font-extrabold text-ink sm:text-[1.4rem]">
        {s.title}
      </h2>
      <p className="mt-1.5 max-w-[60ch] text-[0.96rem] leading-relaxed text-ink-secondary">
        {s.body}
      </p>
      <button
        type="button"
        onClick={onAction}
        className={`mt-4 inline-flex items-center gap-1.5 text-[0.96rem] font-bold hover:underline ${s.ctaColor}`}
      >
        <span>{s.ctaLabel}</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
};
