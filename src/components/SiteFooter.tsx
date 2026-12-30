import React from 'react';
import { QwbLogo } from './QwbLogo';
import { PolicySectionId } from '../data/policies';

export type PolicyKey = PolicySectionId;

interface SiteFooterProps {
  variant?: 'home' | 'library';
  extraBottomPad?: boolean;
  onOpenPolicy: (policy: PolicyKey) => void;
  onOpenFullPolicyPage: (section?: PolicySectionId) => void;
  onOpenSupport: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  variant = 'home',
  extraBottomPad = false,
  onOpenPolicy,
  onOpenFullPolicyPage,
  onOpenSupport,
}) => {
  return (
    <footer className={`bg-ink text-white ${extraBottomPad ? 'pb-24 lg:pb-0' : ''}`}>
      <div className="mx-auto flex max-w-page flex-col gap-5 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <QwbLogo inverted compact />
          {variant === 'home' && (
            <>
              <span className="hidden h-8 w-px bg-white/25 sm:block" aria-hidden="true" />
              <p className="text-[0.88rem] font-medium text-white/80">
                Independent practice material. No affiliation with NTA.
              </p>
            </>
          )}
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.92rem] font-bold text-white"
        >
          {variant === 'home' && (
            <button
              type="button"
              onClick={() => onOpenPolicy('about')}
              className="qwb-tap min-h-[38px] rounded py-1 hover:text-marker"
            >
              About QWB
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSupport}
            className="qwb-tap min-h-[38px] rounded py-1 hover:text-marker"
          >
            Help
          </button>
          <button
            type="button"
            onClick={() => onOpenFullPolicyPage('ai')}
            className="qwb-tap min-h-[38px] rounded py-1 hover:text-marker"
          >
            Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenFullPolicyPage('privacy')}
            className="qwb-tap min-h-[38px] rounded py-1 hover:text-marker"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => onOpenFullPolicyPage('terms')}
            className="qwb-tap min-h-[38px] rounded py-1 hover:text-marker"
          >
            Terms
          </button>
        </nav>
      </div>
    </footer>
  );
};
