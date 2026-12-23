import React from 'react';
import QwbLogo from './QwbLogo';
import {
  BUSINESS_INFO,
  Language,
  PolicyType,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/qwbData';

interface FooterProps {
  lang: Language;
  onOpenSampleModal: () => void;
  onOpenPolicy: (policy: PolicyType) => void;
}

const Footer: React.FC<FooterProps> = ({ lang, onOpenSampleModal, onOpenPolicy }) => {
  return (
    <footer id="site-footer" className="bg-brand text-white/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-4">
            <div className="mb-4">
              <QwbLogo variant="light" size="md" />
            </div>
            <p className="text-xs text-white/70 leading-relaxed max-w-xs mb-3">
              {lang === 'hinglish'
                ? 'Last 10 saal (2016–2025) ke official NEET UG & JEE Main papers ke pattern par based PDF question bank.'
                : 'Focused, NCERT-referenced NEET UG & JEE Main PDF question banks built from 2016–2025 official paper patterns.'}
            </p>
            <div className="space-y-1 text-xs">
              <div>
                <a
                  href={buildWhatsAppUrl('Hello QWB team, I need support with NEET UG / JEE Main PDFs.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white underline underline-offset-4 hover:text-white/80"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </div>
              <div className="text-white/60">
                {BUSINESS_INFO.supportHours} · {BUSINESS_INFO.city}
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Sections
            </h3>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#topic-index" className="hover:text-white transition-colors">Topic Index</a></li>
              <li><a href="#sample-preview" className="hover:text-white transition-colors">Sample PDF</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li>
                <button type="button" onClick={onOpenSampleModal} className="hover:text-white transition-colors">
                  Print Specimen
                </button>
              </li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Policies
            </h3>
            <ul className="space-y-2 text-xs text-white/70">
              <li>
                <button type="button" onClick={() => onOpenPolicy('refund')} className="hover:text-white transition-colors">
                  Refund Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy('privacy')} className="hover:text-white transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy('terms')} className="hover:text-white transition-colors">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Disclaimer
            </h3>
            <p className="text-xs text-white/65 leading-relaxed">
              QWB (Question Wala Bank) is an independent study-material provider, not affiliated
              with NTA, IITs, NMC, or any government body. We do not sell leaked papers or claim
              guaranteed exact exam questions.
            </p>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
          <p>© {new Date().getFullYear()} QWB Question Wala Bank.</p>
          <p>NEET UG &amp; JEE Main PYQ Pattern PDFs · Payments via ZapUPI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
