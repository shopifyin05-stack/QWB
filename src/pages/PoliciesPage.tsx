import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Ban,
  Bot,
  ExternalLink,
  Mail,
  MessageCircle,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  buildSupportWhatsAppUrl,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_WHATSAPP_DISPLAY,
} from '../data/catalog';
import {
  getPolicySection,
  LEGAL_EFFECTIVE_DATE,
  POLICY_QUICK_HIGHLIGHTS,
  POLICY_SECTIONS,
  PolicySectionId,
} from '../data/policies';
import { MarkerUnderline } from '../components/Icons';
import { triggerHaptic } from '../utils/feedback';

interface PoliciesPageProps {
  initialSection?: PolicySectionId;
  onNavigate: (path: string) => void;
}

export const PoliciesPage: React.FC<PoliciesPageProps> = ({
  initialSection = 'ai',
  onNavigate,
}) => {
  const [activeId, setActiveId] = useState<PolicySectionId>(initialSection);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setActiveId(initialSection);
  }, [initialSection]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const section = getPolicySection(activeId);

  const selectSection = (id: PolicySectionId) => {
    triggerHaptic('select');
    setActiveId(id);
    window.location.hash = `#/policies/${id}`;
    const el = document.getElementById('policy-reader-start');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const waUrl = buildSupportWhatsAppUrl(
    'Hello QWB Support, I have a question regarding QWB policies, AI disclosure, or my order.'
  );

  const iconForHighlight = (id: PolicySectionId) => {
    if (id === 'ai') return <Bot className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />;
    if (id === 'refund') return <Ban className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />;
    if (id === 'terms') return <Scale className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />;
    return <ShieldCheck className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />;
  };

  const toneStyles = {
    info: 'border-[#B8CEF8] bg-[#F1F6FF] text-action',
    danger: 'border-danger-border bg-danger-soft text-danger',
    warning: 'border-[#F0D388] bg-marker-soft text-marker-ink',
    neutral: 'border-[#BDE7D9] bg-teal-tint text-teal',
  };

  return (
    <div className="qwb-page-enter min-h-[75dvh] bg-white pb-16">
      {/* Slim reading progress bar beneath sticky header */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-[73px] z-30 h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-action transition-[width] duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Header Banner */}
      <section className="bg-graph-banner border-b border-[#DCE6F5]">
        <div className="mx-auto max-w-page px-4 py-7 sm:px-6 md:py-10 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="mb-3 inline-flex min-h-[38px] items-center gap-1.5 text-[0.95rem] font-bold text-action hover:underline"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
            <span>Back to home</span>
          </button>

          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-[0.8rem] font-extrabold uppercase tracking-[0.06em] text-action">
                LEGAL, AI DISCLOSURE &amp; POLICIES · INDIA
              </div>
              <h1 className="text-page-title mt-1 text-ink">
                Policies &amp;{' '}
                <MarkerUnderline offsetClass="-bottom-[0.14em]">terms</MarkerUnderline>
              </h1>
              <p className="mt-2.5 max-w-[54ch] text-[1rem] leading-relaxed text-ink-secondary sm:text-[1.12rem]">
                Everything explained clearly before you buy — how AI helps build QWB packs, our
                strict no-return / no-refund digital policy, liability limits, and privacy rules.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C6D4EC] bg-white px-3.5 py-1.5 text-[0.84rem] font-bold text-ink-secondary">
              <span>Last updated:</span>
              <span className="text-ink">{LEGAL_EFFECTIVE_DATE}</span>
            </div>
          </div>

          {/* 30-second plain-English summary cards */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {POLICY_QUICK_HIGHLIGHTS.map((card, i) => (
              <button
                key={card.id}
                type="button"
                onClick={() => selectSection(card.id)}
                className={`qwb-tap qwb-stagger-in flex flex-col items-start rounded-[14px] border p-4 text-left transition hover:shadow-card ${toneStyles[card.tone]}`}
                style={{ '--stagger': `${i * 55}ms` } as React.CSSProperties}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-extrabold uppercase tracking-[0.06em]">
                    {iconForHighlight(card.id)}
                    <span>{card.badge}</span>
                  </span>
                  <span aria-hidden="true" className="text-[0.9rem] font-extrabold opacity-75">
                    →
                  </span>
                </div>
                <div className="mt-2 font-display text-[1.04rem] font-extrabold leading-snug text-ink">
                  {card.title}
                </div>
                <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-secondary">
                  {card.body}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile sticky horizontally scrollable section pills */}
      <div
        id="policy-reader-start"
        className="sticky top-[73px] z-20 scroll-mt-[74px] border-b border-[#DCE6F5] bg-white/95 backdrop-blur-sm lg:hidden"
      >
        <div
          role="tablist"
          aria-label="Policy sections"
          className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 py-3"
        >
          {POLICY_SECTIONS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectSection(item.id)}
                className={`qwb-tap shrink-0 snap-start whitespace-nowrap rounded-full px-4 py-2 text-[0.88rem] font-bold transition ${
                  active
                    ? 'bg-action text-white shadow-sm'
                    : 'border border-[#CBD5E8] bg-[#F6F9FF] text-ink hover:bg-action-soft'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Layout */}
      <section className="mx-auto max-w-page px-4 pt-7 sm:px-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-8 lg:pt-10">
        {/* Desktop Sticky Left Navigation */}
        <aside className="hidden lg:col-span-3 lg:sticky lg:top-24 lg:block">
          <nav aria-label="Legal documents" className="space-y-1.5 rounded-[16px] border border-[#DCE4F2] bg-[#F8FAFF] p-3">
            <div className="px-3 pb-1 pt-1 text-[0.74rem] font-extrabold uppercase tracking-[0.06em] text-ink-muted">
              Sections
            </div>
            {POLICY_SECTIONS.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectSection(item.id)}
                  className={`qwb-tap flex w-full items-center justify-between rounded-[10px] px-3.5 py-2.5 text-left text-[0.94rem] font-bold transition ${
                    active
                      ? 'bg-action text-white shadow-sm'
                      : 'text-ink hover:bg-action-soft'
                  }`}
                >
                  <span>{item.shortLabel}</span>
                  <span aria-hidden="true" className={active ? 'opacity-90' : 'opacity-40'}>
                    →
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 rounded-[16px] border border-[#CBD5E8] bg-white p-4">
            <div className="text-[0.74rem] font-extrabold uppercase tracking-[0.06em] text-action">
              Need assistance?
            </div>
            <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink-secondary">
              Contact our Grievance Desk for payment issues, errata, or formal notices.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-3 inline-flex items-center gap-1.5 break-all text-[0.84rem] font-bold text-action hover:underline"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{SUPPORT_EMAIL}</span>
            </a>
          </div>
        </aside>

        {/* Active Section Document */}
        <article
          key={section.id}
          className="qwb-tab-enter space-y-6 lg:col-span-9"
        >
          <header className="border-b border-[#DCE4F2] pb-5">
            <div className="text-[0.78rem] font-extrabold uppercase tracking-[0.06em] text-action">
              {section.eyebrow}
            </div>
            <h2 className="mt-1 font-display text-[1.75rem] font-extrabold leading-[1.15] text-ink sm:text-[2.25rem]">
              {section.title}
            </h2>
            <p className="mt-2 max-w-[66ch] text-[1rem] leading-relaxed text-ink-secondary sm:text-[1.08rem]">
              {section.subtitle}
            </p>

            {/* TL;DR box */}
            <div className="mt-5 rounded-[14px] border border-[#C6D4EC] bg-[#F5F8FF] p-4 sm:p-5">
              <div className="text-[0.76rem] font-extrabold uppercase tracking-[0.06em] text-action">
                In short
              </div>
              <ul className="mt-2 space-y-1.5 text-[0.94rem] leading-relaxed text-ink">
                {section.summaryPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-action"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* Numbered Clauses */}
          <div className="space-y-7">
            {section.clauses.map((clause) => (
              <section key={clause.id} id={clause.id} className="max-w-[72ch] scroll-mt-32">
                <h3 className="font-display text-[1.16rem] font-extrabold leading-snug text-ink sm:text-[1.28rem]">
                  {clause.heading}
                </h3>

                {clause.paragraphs?.map((para, i) => (
                  <p
                    key={i}
                    className="mt-2.5 text-[0.97rem] leading-[1.68] text-ink-secondary sm:text-[1rem]"
                  >
                    {para}
                  </p>
                ))}

                {clause.bullets && (
                  <ul className="mt-3 space-y-2 rounded-[12px] border border-[#E3EAF6] bg-[#FAFBFD] p-4 text-[0.94rem] leading-relaxed text-ink-secondary sm:p-5 sm:text-[0.97rem]">
                    {clause.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {clause.callout && (
                  <div
                    className={`mt-4 flex items-start gap-3 rounded-[14px] border p-4 sm:p-5 ${toneStyles[clause.callout.tone]}`}
                  >
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="font-display text-[0.98rem] font-extrabold text-ink">
                        {clause.callout.title}
                      </div>
                      <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-secondary">
                        {clause.callout.body}
                      </p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Section Cross-Links */}
          <div className="mt-8 border-t border-[#DCE4F2] pt-6">
            <div className="text-[0.8rem] font-extrabold uppercase tracking-[0.06em] text-ink-muted">
              Jump to another section
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {POLICY_SECTIONS.filter((s) => s.id !== activeId).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectSection(s.id)}
                  className="qwb-tap inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-[#CBD5E8] bg-white px-4 text-[0.9rem] font-bold text-ink transition hover:border-action hover:bg-action-soft hover:text-action"
                >
                  <span>{s.shortLabel}</span>
                  <span aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </div>

          {/* Grievance / Contact Card */}
          <div className="mt-6 rounded-[16px] border border-[#C6D4EC] bg-graph-jee-soft p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-[0.76rem] font-extrabold uppercase tracking-[0.06em] text-action">
                  GRIEVANCE &amp; SUPPORT DESK
                </div>
                <h3 className="mt-1 font-display text-[1.22rem] font-extrabold text-ink">
                  Have a payment issue, errata report, or legal notice?
                </h3>
                <p className="mt-1 text-[0.92rem] text-ink-secondary">
                  {SUPPORT_HOURS} · Acknowledgement within 48 hours.
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:shrink-0">
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('QWB Grievance / Policy Inquiry')}`}
                  className="btn-primary qwb-tap min-h-[46px] px-4 text-[0.92rem]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email desk</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary qwb-tap min-h-[46px] px-4 text-[0.92rem]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp ({SUPPORT_WHATSAPP_DISPLAY})</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
};
