import React, { useState, useEffect } from 'react';
import { MessageCircle, Menu, X, ShieldCheck } from 'lucide-react';
import { COPY, Language, buildWhatsAppUrl } from '../data/qwbData';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ lang, onToggleLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = COPY[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#how-it-works', label: t.how },
    { href: '#top-chapters', label: t.topics },
    { href: '#sample-preview', label: t.sample },
    { href: '#parents-guide', label: t.parents },
    { href: '#pricing', label: t.pricing },
    { href: '#faq', label: t.faq },
  ];

  const helpUrl = buildWhatsAppUrl(
    lang === 'hinglish'
      ? 'Namaste QWB team, mujhe NEET/JEE PDF Question Bank ke baare mein jaankari chahiye.'
      : 'Hello QWB team, I have a question about the NEET/JEE PDF Question Bank.'
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-md border-paper-line shadow-sm'
          : 'bg-paper/90 backdrop-blur-sm border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-2 left-2 z-50 bg-navy text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg"
      >
        Skip to main content
      </a>

      {/* Subtle Trust Announcement Strip */}
      <div className="bg-navy text-white text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-teal-300 shrink-0" aria-hidden="true" />
          <p className="font-medium tracking-wide">
            {lang === 'hinglish'
              ? '100% Syllabus-Aligned 10-Year PYQ Analysis · No Paper Leak Claims · Sample Pehle Free Dekho'
              : '100% Syllabus-Aligned 10-Year PYQ Pattern Bank · Not a Paper Leak · Inspect Free Sample First'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px] gap-3">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-offset-4"
            aria-label="QWB Question Wala Bank — Home"
          >
            <img
              src="/qwb-logo.png"
              alt="QWB Question Bank"
              className="h-9 sm:h-11 w-auto object-contain mix-blend-multiply"
            />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-muted hover:text-navy transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Toggle */}
            <div
              role="group"
              aria-label="Select language"
              className="inline-flex items-center p-0.5 rounded-full bg-paper-warm border border-paper-line"
            >
              <button
                type="button"
                onClick={() => onToggleLang('hinglish')}
                aria-pressed={lang === 'hinglish'}
                className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-colors ${
                  lang === 'hinglish'
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-ink-muted hover:text-navy'
                }`}
              >
                Hinglish
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-colors ${
                  lang === 'en'
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-ink-muted hover:text-navy'
                }`}
              >
                EN
              </button>
            </div>

            {/* Desktop WhatsApp Help */}
            <a
              href={helpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-verified-soft text-verified-dark border border-teal-200 hover:bg-teal-100/70 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.help}</span>
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-paper-line bg-white text-navy hover:bg-paper-warm transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-paper-line bg-paper px-4 py-4 shadow-elevated"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-navy hover:bg-paper-warm transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-ink-subtle text-xs" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-paper-line">
            <a
              href={helpUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-verified text-white hover:bg-verified-dark transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.help} · +91 87979 03378</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
