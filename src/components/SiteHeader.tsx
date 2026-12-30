import React, { useEffect, useRef, useState } from 'react';
import { Bookmark, ChevronDown, Headphones, LogOut, Menu, X } from 'lucide-react';
import { QwbLogo } from './QwbLogo';
import { PACKS } from '../data/catalog';

export type RouteKey =
  | 'home'
  | 'packs'
  | 'pack-detail'
  | 'sample'
  | 'login'
  | 'checkout'
  | 'success'
  | 'library'
  | 'policies';

export interface AuthUser {
  email: string;
  name: string;
  initials: string;
}

interface SiteHeaderProps {
  route: RouteKey;
  minimal?: boolean;
  user: AuthUser | null;
  ownedCount: number;
  onNavigate: (path: string) => void;
  onSignOut: () => void;
  onOpenSupport: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  route,
  minimal = false,
  user,
  ownedCount,
  onNavigate,
  onSignOut,
  onOpenSupport,
}) => {
  const [packsMenuOpen, setPacksMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const packsRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (packsRef.current && !packsRef.current.contains(e.target as Node)) {
        setPacksMenuOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPacksMenuOpen(false);
        setAccountOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    setPacksMenuOpen(false);
    setAccountOpen(false);
    setMobileOpen(false);
  }, [route]);

  const go = (path: string) => {
    setPacksMenuOpen(false);
    setAccountOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  };

  if (minimal) {
    return (
      <header
        className={`sticky top-0 z-40 border-b border-[#E3EAF6] transition-[background-color,box-shadow] duration-200 ${
          scrolled ? 'bg-white/95 shadow-[0_4px_18px_-8px_rgba(7,20,53,0.14)] backdrop-blur-md' : 'bg-white'
        }`}
      >
        <div className="mx-auto flex min-h-[70px] max-w-page items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}
            className="rounded-lg py-1"
            aria-label="QWB Question Wala Banks home"
          >
            <QwbLogo compact />
          </a>

          <button
            type="button"
            onClick={onOpenSupport}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-3 text-[1rem] font-bold text-ink transition hover:bg-action-soft"
          >
            <Headphones className="h-5 w-5 text-ink" strokeWidth={2.2} aria-hidden="true" />
            <span>Need help?</span>
          </button>
        </div>
      </header>
    );
  }

  const isPacksActive = route === 'packs' || route === 'pack-detail';
  const isSampleActive = route === 'sample';

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#E3EAF6] transition-[background-color,box-shadow] duration-200 ${
        scrolled ? 'bg-white/95 shadow-[0_4px_18px_-8px_rgba(7,20,53,0.14)] backdrop-blur-md' : 'bg-white'
      }`}
    >
      <div className="mx-auto flex min-h-[72px] max-w-page items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          className="shrink-0 rounded-lg py-1"
          aria-label="QWB Question Wala Banks home"
        >
          <QwbLogo compact />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex xl:gap-4">
          <div ref={packsRef} className="relative">
            <button
              type="button"
              onClick={() => setPacksMenuOpen((v) => !v)}
              aria-expanded={packsMenuOpen}
              aria-controls="header-packs-menu"
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] px-4 text-[1rem] font-bold transition ${
                isPacksActive
                  ? 'bg-action text-white hover:bg-action-hover'
                  : 'text-ink hover:bg-action-soft'
              }`}
            >
              <span>Question banks</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${packsMenuOpen ? 'rotate-180' : ''}`}
                strokeWidth={2.6}
                aria-hidden="true"
              />
            </button>

            {packsMenuOpen && (
              <div
                id="header-packs-menu"
                className="absolute left-0 top-[calc(100%+10px)] z-50 w-[300px] rounded-[16px] border border-line bg-white p-2 shadow-popover"
              >
                <a
                  href="#/packs"
                  onClick={(e) => {
                    e.preventDefault();
                    go('/packs');
                  }}
                  className="flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[0.95rem] font-bold text-action hover:bg-action-soft"
                >
                  <span>Browse all question banks</span>
                  <span aria-hidden="true">→</span>
                </a>
                <div className="my-1.5 border-t border-line-soft" />
                <ul className="space-y-0.5">
                  {PACKS.slice(0, 5).map((p) => (
                    <li key={p.slug}>
                      <a
                        href={`#/packs/${p.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          go(`/packs/${p.slug}`);
                        }}
                        className="flex items-center justify-between rounded-[10px] px-3.5 py-2 hover:bg-[#F5F8FF]"
                      >
                        <span className="flex flex-col">
                          <span className="text-[0.92rem] font-bold text-ink">{p.title}</span>
                          <span className="text-[0.8rem] text-ink-muted">
                            {p.questionsCount} questions · ₹{p.price}
                          </span>
                        </span>
                        <span
                          className="rounded-md px-2 py-0.5 text-[0.72rem] font-bold"
                          style={{
                            backgroundColor: p.tintBg,
                            color: p.accentText,
                          }}
                        >
                          {p.kind === 'full' ? 'Full' : 'Subject'}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <a
            href="#/sample"
            aria-current={isSampleActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              go('/sample');
            }}
            className={`inline-flex min-h-[42px] items-center rounded-[10px] px-4 text-[1rem] font-bold transition ${
              isSampleActive
                ? 'bg-action text-white hover:bg-action-hover'
                : 'text-ink hover:bg-action-soft'
            }`}
          >
            Free sample
          </a>

          <a
            href="#/#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              go('/#how-it-works');
            }}
            className="inline-flex min-h-[42px] items-center rounded-[10px] px-3.5 text-[1rem] font-bold text-ink transition hover:bg-action-soft"
          >
            How it works
          </a>

          <a
            href="#/#faqs"
            onClick={(e) => {
              e.preventDefault();
              go('/#faqs');
            }}
            className="inline-flex min-h-[42px] items-center rounded-[10px] px-3.5 text-[1rem] font-bold text-ink transition hover:bg-action-soft"
          >
            FAQs
          </a>

          <span className="mx-1 h-7 w-px bg-[#CBD5E8]" aria-hidden="true" />

          {user ? (
            <div ref={accountRef} className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                aria-expanded={accountOpen}
                aria-controls="header-account-menu"
                aria-label={`Account menu for ${user.email}`}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-1.5 transition hover:bg-action-soft"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#DAE5FF] font-display text-[0.95rem] font-extrabold text-ink">
                  {user.initials}
                </span>
                <ChevronDown className="h-4 w-4 text-ink" strokeWidth={2.5} aria-hidden="true" />
              </button>

              {accountOpen && (
                <div
                  id="header-account-menu"
                  className="absolute right-0 top-[calc(100%+10px)] z-50 w-[240px] rounded-[16px] border border-line bg-white p-2 shadow-popover"
                >
                  <div className="px-3 py-2">
                    <div className="truncate text-[0.9rem] font-bold text-ink">{user.name}</div>
                    <div className="truncate text-[0.8rem] text-ink-muted">{user.email}</div>
                  </div>
                  <div className="my-1 border-t border-line-soft" />
                  <button
                    type="button"
                    onClick={() => go('/library')}
                    className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[0.92rem] font-semibold text-ink hover:bg-action-soft"
                  >
                    <Bookmark className="h-4 w-4 text-action" aria-hidden="true" />
                    <span>My packs ({ownedCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go('/library?tab=orders')}
                    className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[0.92rem] font-semibold text-ink hover:bg-action-soft"
                  >
                    <span>Orders &amp; receipts</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go('/library?tab=account')}
                    className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[0.92rem] font-semibold text-ink hover:bg-action-soft"
                  >
                    <span>Account settings</span>
                  </button>
                  <div className="my-1 border-t border-line-soft" />
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      onSignOut();
                    }}
                    className="flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[0.92rem] font-semibold text-danger hover:bg-danger-soft"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <a
              href="#/login"
              onClick={(e) => {
                e.preventDefault();
                go('/login');
              }}
              className="inline-flex min-h-[42px] items-center rounded-[10px] px-3.5 text-[1rem] font-bold text-ink transition hover:bg-action-soft"
            >
              Log in
            </a>
          )}

          <a
            href="#/library"
            aria-current={route === 'library' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              go('/library');
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-action px-5 text-[1rem] font-bold text-white transition hover:bg-action-hover"
          >
            <Bookmark className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
            <span>My library</span>
          </a>
        </nav>

        {/* Mobile actions matching Screens 13 & 14 */}
        <div className="flex items-center gap-1 lg:hidden">
          <button
            type="button"
            onClick={() => go('/library')}
            aria-label="My library"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-ink transition hover:bg-action-soft"
          >
            <Bookmark className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
            {ownedCount > 0 && (
              <span
                className="qwb-dot-pulse absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-success"
                aria-hidden="true"
              />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-site-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="qwb-tap inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-ink transition hover:bg-action-soft"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-site-menu"
          aria-label="Mobile navigation"
          className="qwb-drawer-enter border-t border-[#E3EAF6] bg-white px-4 pb-5 pt-3 shadow-popover lg:hidden"
        >
          <ul className="space-y-1">
            <li>
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  go('/');
                }}
                className={`flex min-h-[48px] items-center rounded-[10px] px-3.5 text-[1rem] font-bold ${
                  route === 'home' ? 'bg-action-soft text-action' : 'text-ink hover:bg-action-soft'
                }`}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#/packs"
                onClick={(e) => {
                  e.preventDefault();
                  go('/packs');
                }}
                className={`flex min-h-[48px] items-center justify-between rounded-[10px] px-3.5 text-[1rem] font-bold ${
                  isPacksActive ? 'bg-action-soft text-action' : 'text-ink hover:bg-action-soft'
                }`}
              >
                <span>Question banks</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
            <li>
              <a
                href="#/sample"
                onClick={(e) => {
                  e.preventDefault();
                  go('/sample');
                }}
                className={`flex min-h-[48px] items-center justify-between rounded-[10px] px-3.5 text-[1rem] font-bold ${
                  isSampleActive ? 'bg-action-soft text-action' : 'text-ink hover:bg-action-soft'
                }`}
              >
                <span>Free sample</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
            <li>
              <a
                href="#/#how-it-works"
                onClick={(e) => {
                  e.preventDefault();
                  go('/#how-it-works');
                }}
                className="flex min-h-[48px] items-center rounded-[10px] px-3.5 text-[1rem] font-bold text-ink hover:bg-action-soft"
              >
                How it works
              </a>
            </li>
            <li>
              <a
                href="#/#faqs"
                onClick={(e) => {
                  e.preventDefault();
                  go('/#faqs');
                }}
                className="flex min-h-[48px] items-center rounded-[10px] px-3.5 text-[1rem] font-bold text-ink hover:bg-action-soft"
              >
                FAQs
              </a>
            </li>
          </ul>

          <div className="my-3 border-t border-line-soft" />

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => go('/library')}
              className="btn-primary w-full"
            >
              <Bookmark className="h-5 w-5" aria-hidden="true" />
              <span>My library{ownedCount > 0 ? ` (${ownedCount})` : ''}</span>
            </button>

            {user ? (
              <div className="flex items-center justify-between rounded-[10px] border border-line-soft bg-[#F6F9FF] px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="truncate text-[0.88rem] font-bold text-ink">{user.email}</div>
                  <div className="text-[0.78rem] text-ink-muted">Signed in</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSignOut();
                  }}
                  className="shrink-0 rounded-lg px-2.5 py-1.5 text-[0.86rem] font-bold text-danger hover:bg-danger-soft"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => go('/login')}
                className="btn-secondary w-full"
              >
                Log in or sign up
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSupport();
              }}
              className="qwb-tap flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] text-[0.95rem] font-bold text-action hover:bg-action-soft"
            >
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>Need help?</span>
            </button>

            <a
              href="#/policies"
              onClick={(e) => {
                e.preventDefault();
                go('/policies');
              }}
              className={`qwb-tap flex min-h-[40px] w-full items-center justify-center rounded-[10px] text-[0.84rem] font-semibold transition ${
                route === 'policies'
                  ? 'bg-action-soft text-action'
                  : 'text-ink-muted hover:bg-[#F5F8FF] hover:text-ink'
              }`}
            >
              Policies, AI Disclosure &amp; No-Refund Terms
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
