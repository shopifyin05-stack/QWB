import React from 'react';
import { Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import {
  BUSINESS_INFO,
  Language,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/qwbData';

interface AboutSectionProps {
  lang: Language;
}

const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const emailUrl = `mailto:${BUSINESS_INFO.email}`;
  const isPlaceholderEmail = BUSINESS_INFO.email.startsWith('[');

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-white border-b border-line py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Heading & Editorial Accountability */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-3">
              {lang === 'hinglish'
                ? 'QWB ke peeche kaun hai?'
                : 'Who runs QWB & checks the solutions'}
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-4">
              {lang === 'hinglish'
                ? 'Online study material kharidne se pehle parents aur students ko pata hona chahiye ki website kaun chala raha hai aur answer keys kaise check hoti hain.'
                : 'Before paying for digital study material, students and parents deserve to know who is behind it and how answers are reviewed.'}
            </p>
            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
              {BUSINESS_INFO.verificationBio[lang]}
            </p>
          </div>

          {/* Right: Structured Founder / Contact Card */}
          <div className="lg:col-span-7 border border-line rounded-lg bg-surface-muted/50 p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row gap-5 items-start pb-5 border-b border-line">
              {/* Real Photo Slot (Clean Initials Fallback until founder.jpg is added) */}
              {BUSINESS_INFO.founderPhotoUrl ? (
                <img
                  src={BUSINESS_INFO.founderPhotoUrl}
                  alt={BUSINESS_INFO.founderName}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-md object-cover border border-line shrink-0"
                />
              ) : (
                <div
                  aria-label="Founder photo placeholder"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-md bg-brand text-white flex items-center justify-center font-display font-bold text-lg shrink-0"
                >
                  {BUSINESS_INFO.founderInitials}
                </div>
              )}

              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-ink leading-snug">
                  {BUSINESS_INFO.founderName}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-ink-secondary mb-2">
                  {BUSINESS_INFO.role[lang]} · {BUSINESS_INFO.brandName}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {BUSINESS_INFO.city}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {BUSINESS_INFO.supportHours}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Contact Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 text-xs sm:text-sm">
              <div>
                <dt className="text-ink-muted text-xs mb-1 inline-flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  WhatsApp Support
                </dt>
                <dd>
                  <a
                    href={buildWhatsAppUrl(
                      lang === 'hinglish'
                        ? 'Namaste QWB team, mujhe PDF bank ke baare mein poochna hai.'
                        : 'Hello QWB team, I have a question about the PDF bank.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-ink-muted text-xs mb-1 inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Support Email
                </dt>
                <dd>
                  {isPlaceholderEmail ? (
                    <span className="font-mono text-xs text-ink-secondary">
                      {BUSINESS_INFO.email}
                    </span>
                  ) : (
                    <a
                      href={emailUrl}
                      className="font-semibold text-brand underline underline-offset-4 hover:text-brand-hover break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-ink-muted text-xs mb-1">Languages</dt>
                <dd className="font-medium text-ink">{BUSINESS_INFO.languages}</dd>
              </div>

              <div>
                <dt className="text-ink-muted text-xs mb-1">Verification Method</dt>
                <dd className="font-medium text-ink">
                  Official NTA answer keys + NCERT cross-check
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
