import React from 'react';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { Language, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/qwbData';

interface FooterProps {
  lang: Language;
  onOpenSampleModal: () => void;
}

const Footer: React.FC<FooterProps> = ({ lang, onOpenSampleModal }) => {
  return (
    <footer className="bg-navy-900 text-navy-100 pb-24 sm:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center bg-white rounded-xl px-3 py-2 mb-4">
              <img
                src="/qwb-logo.png"
                alt="QWB Question Bank"
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm text-navy-100/80 leading-relaxed max-w-sm mb-4">
              {lang === 'hinglish'
                ? 'Last 10 saal (2016–2025) ke official NEET & JEE papers par trained AI pattern analysis se bana focused, NCERT-mapped PDF question bank.'
                : 'A focused, NCERT-mapped NEET & JEE PDF question bank built from AI pattern analysis of 10 years (2016–2025) of official exam papers.'}
            </p>
            <a
              href={buildWhatsAppUrl('Hello QWB Team, I need support with NEET/JEE PDFs.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-teal-300 hover:text-teal-200 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Support: {WHATSAPP_DISPLAY}</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-navy-100/80">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#top-chapters" className="hover:text-white transition-colors">Top Repeating Chapters</a></li>
              <li>
                <button type="button" onClick={onOpenSampleModal} className="hover:text-white transition-colors">
                  Free Sample PDF Preview
                </button>
              </li>
              <li><a href="#parents-guide" className="hover:text-white transition-colors">For Parents &amp; Guardians</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Plans</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ &amp; Support</a></li>
            </ul>
          </div>

          {/* Honesty / Legal Disclaimer */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-teal-300" aria-hidden="true" />
              <span>Academic Disclaimer</span>
            </h3>
            <p className="text-xs text-navy-100/75 leading-relaxed">
              QWB (Question Wala Bank) is an independent educational study-material provider. We are
              not affiliated with NTA (National Testing Agency), IITs, NMC, or any government body.
              Our PDFs are compiled from publicly available syllabus patterns and historical exam
              trends — we never sell leaked papers or claim guaranteed exact exam questions.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-navy-100/60">
          <p>© {new Date().getFullYear()} QWB Question Wala Bank. All rights reserved.</p>
          <p>Made for Indian NEET &amp; JEE aspirants and their families.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
