import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COPY, Language, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/qwbData';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ lang, onToggleLang }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = COPY[lang].nav;

  const navLinks = [
    { href: '#topic-index', label: t.topics },
    { href: '#sample-preview', label: t.sample },
    { href: '#how-it-works', label: t.how },
    { href: '#pricing', label: t.pricing },
    { href: '#faq', label: t.faq },
  ];

  const helpUrl = buildWhatsAppUrl(
    lang === 'hinglish'
      ? 'Namaste QWB team, mujhe NEET/JEE PDF Question Bank ke baare mein jaankari chahiye.'
      : 'Hello QWB team, I have a question about the NEET/JEE PDF Question Bank.'
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-line">
      <a
        href="#main-content"
        className="visually-hidden fixed top-2 left-2 z-50 bg-brand text-white px-4 py-2 rounded-md text-sm font-medium"
      >
        Skip to main content
      </a>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand */}
          <a href="#top" className="shrink-0" aria-label="QWB Question Bank Home">
            <img
              src="/qwb-logo.png"
              alt="QWB Question Bank"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          {/* Primary Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted"
            >
              <button
                type="button"
                onClick={() => onToggleLang('hinglish')}
                aria-pressed={lang === 'hinglish'}
                className={`px-1.5 py-1 rounded transition-colors ${
                  lang === 'hinglish'
                    ? 'text-ink font-semibold underline underline-offset-4 decoration-brand'
                    : 'hover:text-ink'
                }`}
              >
                Hinglish
              </button>
              <span aria-hidden="true" className="text-line-strong">/</span>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-1.5 py-1 rounded transition-colors ${
                  lang === 'en'
                    ? 'text-ink font-semibold underline underline-offset-4 decoration-brand'
                    : 'hover:text-ink'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={helpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-block text-xs font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap"
            >
              {WHATSAPP_DISPLAY}
            </a>

            <a
              href="#pricing"
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-md bg-brand text-white text-xs font-semibold hover:bg-brand-hover transition-colors whitespace-nowrap"
            >
              {lang === 'hinglish' ? 'Buy PDF' : 'Get PDFs'}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-line text-ink hover:bg-surface-muted transition-colors"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-line bg-white px-4 py-3"
        >
          <ul className="divide-y divide-line">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-sm font-medium text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-3 mt-1 border-t border-line flex flex-col gap-2">
            <a
              href="#pricing"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-md bg-brand text-white text-sm font-semibold"
            >
              {lang === 'hinglish' ? 'View PDF Plans (₹149+)' : 'View PDF Plans (₹149+)'}
            </a>
            <a
              href={helpUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-md border border-line text-ink-secondary text-sm font-medium"
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
