import React from 'react';
import { Plus } from 'lucide-react';
import { FAQS, Language, PolicyType, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/qwbData';

interface FaqSectionProps {
  lang: Language;
  onOpenPolicy: (policy: PolicyType) => void;
}

const FaqSection: React.FC<FaqSectionProps> = ({ lang, onOpenPolicy }) => {
  return (
    <section id="faq" className="scroll-mt-20 bg-surface-muted py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-3">
              {lang === 'hinglish' ? 'Frequently asked' : 'Frequently asked'}
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-4">
              {lang === 'hinglish'
                ? 'Koi bhi sawaal bacha ho — payment, refund, ya syllabus — seedha WhatsApp pe message kar do.'
                : 'Have a question about delivery, syllabus alignment, or refunds? Message our team directly.'}
            </p>
            <div className="flex flex-col items-start gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  lang === 'hinglish'
                    ? 'Namaste QWB team, mujhe order karne se pehle ek doubt poochna hai.'
                    : 'Hello QWB team, I have a question before ordering.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <button
                type="button"
                onClick={() => onOpenPolicy('refund')}
                className="text-xs font-medium text-ink-secondary underline underline-offset-4 hover:text-ink"
              >
                Read written Refund &amp; Replacement Policy
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 faq-list border-t border-line divide-y divide-line">
            {FAQS.map((item, idx) => (
              <details key={item.id} open={idx === 0} className="group">
                <summary className="flex items-center justify-between gap-4 py-4 sm:py-5 text-left text-sm sm:text-[15px] font-semibold text-ink hover:text-brand transition-colors">
                  <span>{item.q[lang]}</span>
                  <Plus
                    className="faq-plus w-4 h-4 text-ink-muted shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-5 pr-8 text-sm text-ink-secondary leading-relaxed">
                  {item.a[lang]}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
