import React from 'react';
import { Language, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/qwbData';

interface FooterProps {
  lang: Language;
  onOpenSampleModal: () => void;
}

const Footer: React.FC<FooterProps> = ({ lang, onOpenSampleModal }) => {
  return (
    <footer className="bg-brand text-white/80 pb-20 sm:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="inline-flex bg-white rounded px-2.5 py-1.5 mb-3">
              <img src="/qwb-logo.png" alt="QWB Question Bank" className="h-7 w-auto object-contain" />
            </div>
            <p className="text-xs text-white/70 leading-relaxed max-w-xs mb-3">
              {lang === 'hinglish'
                ? 'Last 10 saal (2016–2025) ke official NEET & JEE papers par trained AI pattern analysis se bana focused PDF question bank.'
                : 'Focused, NCERT-referenced NEET & JEE PDF question banks built from 10 years (2016–2025) of official paper patterns.'}
            </p>
            <a
              href={buildWhatsAppUrl('Hello QWB team, I need support with NEET/JEE PDFs.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-white underline underline-offset-4 hover:text-white/80"
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Sections
            </h3>
            <ul className="space-y-2 text-xs text-white/70">
              <li><a href="#topic-index" className="hover:text-white transition-colors">Topic Index</a></li>
              <li><a href="#sample-preview" className="hover:text-white transition-colors">Sample Questions</a></li>
              <li>
                <button type="button" onClick={onOpenSampleModal} className="hover:text-white transition-colors">
                  Printable Sample PDF
                </button>
              </li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Is Built</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Disclaimer
            </h3>
            <p className="text-xs text-white/65 leading-relaxed">
              QWB (Question Wala Bank) is an independent study-material provider, not affiliated
              with NTA, IITs, NMC, or any government body. We never sell leaked papers or claim
              guaranteed exact exam questions.
            </p>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
          <p>© {new Date().getFullYear()} QWB Question Wala Bank.</p>
          <p>NEET UG &amp; JEE Main/Advanced PYQ Pattern PDFs</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
