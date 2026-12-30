import React from 'react';
import { QwbLogo } from './QwbLogo';

export type PolicyKey = 'about' | 'refund' | 'privacy' | 'terms';

interface SiteFooterProps {
  variant?: 'home' | 'library';
  onOpenPolicy: (policy: PolicyKey) => void;
  onOpenSupport: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  variant = 'home',
  onOpenPolicy,
  onOpenSupport,
}) => {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-page flex-col gap-5 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <QwbLogo inverted compact />
          {variant === 'home' && (
            <>
              <span className="hidden h-8 w-px bg-white/25 sm:block" aria-hidden="true" />
              <p className="text-[0.9rem] font-medium text-white/85">
                Independent practice material. No affiliation with NTA.
              </p>
            </>
          )}
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.94rem] font-bold text-white"
        >
          {variant === 'home' && (
            <button
              type="button"
              onClick={() => onOpenPolicy('about')}
              className="rounded py-1 hover:text-marker"
            >
              About QWB
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSupport}
            className="rounded py-1 hover:text-marker"
          >
            Help
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('refund')}
            className="rounded py-1 hover:text-marker"
          >
            Refund policy
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('privacy')}
            className="rounded py-1 hover:text-marker"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('terms')}
            className="rounded py-1 hover:text-marker"
          >
            Terms
          </button>
        </nav>
      </div>
    </footer>
  );
};
