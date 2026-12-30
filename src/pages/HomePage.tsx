import React from 'react';
import { Bot, FileText, Minus, Plus } from 'lucide-react';
import { HOME_FAQS } from '../data/faqs';
import { PolicySectionId } from '../data/policies';
import { CheckGreenStroke, MarkerUnderline } from '../components/Icons';
import { triggerHaptic, useScrollReveal } from '../utils/feedback';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenSupport: () => void;
  onOpenPolicy: (section: PolicySectionId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenSupport,
  onOpenPolicy,
}) => {
  const examsReveal = useScrollReveal<HTMLElement>(0.1);
  const howReveal = useScrollReveal<HTMLElement>(0.1);
  const faqReveal = useScrollReveal<HTMLElement>(0.1);

  return (
    <div className="bg-white">
      {/* Screen 01 & Mobile 13a: Hero Section */}
      <section className="bg-graph-white relative overflow-hidden border-b border-[#EDF2FA]">
        <div className="mx-auto grid max-w-page grid-cols-1 items-end lg:min-h-[490px] lg:grid-cols-12">
          {/* Left column copy */}
          <div className="relative z-10 px-4 pb-6 pt-8 sm:px-6 md:pt-12 lg:col-span-6 lg:px-8 lg:pb-14 lg:pt-14">
            <div
              className="qwb-stagger-in flex items-center gap-3 text-[0.86rem] font-extrabold tracking-[0.06em] text-action uppercase sm:text-[0.94rem]"
              style={{ '--stagger': '0ms' } as React.CSSProperties}
            >
              <span className="inline-block h-[3px] w-7 rounded-full bg-action" aria-hidden="true" />
              <span>NEET UG / JEE MAIN</span>
            </div>

            <h1
              className="qwb-stagger-in text-hero mt-4 text-ink"
              style={{ '--stagger': '60ms' } as React.CSSProperties}
            >
              Know what to
              <br />
              <span className="text-action">
                practise{' '}
                <MarkerUnderline offsetClass="-bottom-[0.12em]">next.</MarkerUnderline>
              </span>
            </h1>

            {/* Mobile concise copy matching Screen 13a */}
            <p
              className="qwb-stagger-in mt-5 max-w-[36ch] text-[1.05rem] leading-[1.5] text-ink-secondary lg:hidden"
              style={{ '--stagger': '120ms' } as React.CSSProperties}
            >
              Practise recurring topics from 10 years of past papers with AI-assisted worked
              solutions.
            </p>
            {/* Desktop full copy matching Screen 01 */}
            <p
              className="qwb-stagger-in mt-5 hidden max-w-[40ch] text-[1.22rem] leading-[1.45] text-ink-secondary lg:block"
              style={{ '--stagger': '120ms' } as React.CSSProperties}
            >
              Our AI studies 10 years of past papers to help you focus on recurring topics and
              practise with step-by-step solutions.
            </p>

            {/* CTAs */}
            <div
              className="qwb-stagger-in mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5"
              style={{ '--stagger': '180ms' } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  onNavigate('/packs');
                }}
                className="btn-primary qwb-cta-sheen w-full sm:w-auto sm:px-6"
              >
                <span>Explore question banks</span>
                <span aria-hidden="true">→</span>
              </button>

              {/* Desktop outlined secondary button */}
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  onNavigate('/sample');
                }}
                className="btn-secondary hidden sm:inline-flex"
              >
                <FileText className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
                <span>Try a free sample</span>
              </button>

              {/* Mobile underlined link matching Screen 13a */}
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  onNavigate('/sample');
                }}
                className="qwb-tap mt-0.5 inline-flex min-h-[42px] items-center justify-center text-[1.02rem] font-bold text-action underline decoration-2 underline-offset-4 sm:hidden"
              >
                Try a free sample
              </button>
            </div>

            {/* Trust perks (mobile + desktop) */}
            <div
              className="qwb-stagger-in mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.84rem] font-medium text-ink sm:mt-6 sm:justify-start sm:gap-x-7 sm:text-[0.95rem]"
              style={{ '--stagger': '230ms' } as React.CSSProperties}
            >
              <span className="inline-flex items-center gap-1.5 sm:gap-2">
                <CheckGreenStroke className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>One-time payment</span>
              </span>
              <span className="inline-flex items-center gap-1.5 sm:gap-2">
                <CheckGreenStroke className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Instant PDF access</span>
              </span>
              <button
                type="button"
                onClick={() => onOpenPolicy('ai')}
                className="qwb-tap inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E8] bg-white/90 px-2.5 py-0.5 text-[0.78rem] font-bold text-ink-secondary hover:border-action hover:text-action sm:text-[0.82rem]"
              >
                <Bot className="h-3.5 w-3.5 text-action" aria-hidden="true" />
                <span>AI-assisted · No refunds</span>
              </button>
            </div>
          </div>

          {/* Right column hero students transparent cutout */}
          <div
            className="qwb-stagger-in relative flex justify-center px-2 pt-2 lg:col-span-6 lg:justify-end lg:self-end lg:px-0 lg:pt-4"
            style={{ '--stagger': '160ms' } as React.CSSProperties}
          >
            <img
              src="/images/hero-students.png"
              alt="Two students smiling and studying together from a QWB Question Wala Banks book"
              width={1536}
              height={987}
              fetchPriority="high"
              className="block h-auto w-full max-w-[440px] select-none object-contain object-bottom sm:max-w-[560px] lg:max-w-[680px] xl:-mr-6 xl:max-w-[740px]"
            />
          </div>
        </div>
      </section>

      {/* Choose your exam (Screen 01 & Mobile 13a) */}
      <section
        ref={examsReveal.ref}
        className="mx-auto max-w-page px-4 py-9 sm:px-6 md:py-12 lg:px-8"
      >
        <div
          className={`qwb-reveal flex items-end justify-between gap-4 ${
            examsReveal.visible ? 'is-visible' : ''
          }`}
        >
          <h2 className="text-section-title text-ink">Choose your exam</h2>
          <button
            type="button"
            onClick={() => onNavigate('/packs')}
            className="qwb-tap hidden items-center gap-1.5 text-[1rem] font-bold text-action transition hover:underline sm:inline-flex"
          >
            <span>View all packs</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {/* Mobile: crisp 2-up vertical cards matching Screen 13a | Desktop: 2-up horizontal cards matching Screen 01 */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-6 md:mt-6">
          {/* NEET UG */}
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              onNavigate('/packs/neet-ug-complete');
            }}
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className={`qwb-reveal qwb-card-tap group flex flex-col items-center rounded-[16px] bg-[#DDF6F3] p-3.5 text-center transition hover:shadow-card sm:flex-row sm:items-center sm:gap-5 sm:p-5 sm:text-left lg:gap-7 lg:p-6 ${
              examsReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="w-full max-w-[160px] shrink-0 overflow-hidden rounded-[12px] sm:w-[44%] sm:max-w-[235px]">
              <img
                src="/images/book-neet-ug.png"
                alt="NEET UG Question Bank hardcover book"
                width={446}
                height={286}
                className="aspect-[446/286] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-2.5 flex flex-col sm:mt-0">
              <span className="font-display text-[1.15rem] font-extrabold tracking-[-0.025em] text-ink sm:text-[1.75rem] lg:text-[2.25rem]">
                NEET UG
                <span className="ml-1 inline-block text-ink transition-transform duration-200 group-hover:translate-x-1 sm:hidden" aria-hidden="true">
                  →
                </span>
              </span>
              <span className="mt-1 hidden text-[1.02rem] text-ink-secondary sm:block">
                Physics, Chemistry &amp; Biology
              </span>
              <span className="mt-3 hidden items-center gap-1.5 text-[1.02rem] font-bold text-action group-hover:underline sm:inline-flex">
                <span>Explore NEET</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </span>
            </div>
          </button>

          {/* JEE Main */}
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              onNavigate('/packs/jee-main-complete');
            }}
            style={{ '--reveal-delay': '130ms' } as React.CSSProperties}
            className={`qwb-reveal qwb-card-tap group flex flex-col items-center rounded-[16px] bg-[#D9E7FD] p-3.5 text-center transition hover:shadow-card sm:flex-row sm:items-center sm:gap-5 sm:p-5 sm:text-left lg:gap-7 lg:p-6 ${
              examsReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="w-full max-w-[160px] shrink-0 overflow-hidden rounded-[12px] sm:w-[44%] sm:max-w-[235px]">
              <img
                src="/images/book-jee-main.png"
                alt="JEE Main Question Bank hardcover book"
                width={446}
                height={286}
                className="aspect-[446/286] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-2.5 flex flex-col sm:mt-0">
              <span className="font-display text-[1.15rem] font-extrabold tracking-[-0.025em] text-ink sm:text-[1.75rem] lg:text-[2.25rem]">
                JEE Main
                <span className="ml-1 inline-block text-ink transition-transform duration-200 group-hover:translate-x-1 sm:hidden" aria-hidden="true">
                  →
                </span>
              </span>
              <span className="mt-1 hidden text-[1.02rem] text-ink-secondary sm:block">
                Physics, Chemistry &amp; Maths
              </span>
              <span className="mt-3 hidden items-center gap-1.5 text-[1.02rem] font-bold text-action group-hover:underline sm:inline-flex">
                <span>Explore JEE</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </span>
            </div>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/packs')}
          className="qwb-tap mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-[0.98rem] font-bold text-action sm:hidden"
        >
          <span>View all packs</span>
          <span aria-hidden="true">→</span>
        </button>
      </section>

      {/* Screen 02: How QWB works */}
      <section
        id="how-it-works"
        ref={howReveal.ref}
        className="mx-auto max-w-page scroll-mt-20 border-t border-[#EDF2FA] px-3 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
      >
        <div
          className={`qwb-reveal flex items-end justify-between gap-2 sm:gap-4 ${
            howReveal.visible ? 'is-visible' : ''
          }`}
        >
          <h2 className="font-display text-[1.45rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.5rem] lg:text-[3.625rem]">
            How <MarkerUnderline offsetClass="-bottom-[0.14em]">QWB</MarkerUnderline> works
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/sample')}
            className="qwb-tap inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[0.82rem] font-bold text-action transition hover:underline sm:gap-1.5 sm:text-[1.02rem]"
          >
            <span>Try a free sample</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-1 sm:mt-10 sm:gap-2 md:gap-3 lg:gap-5">
          {/* Step 1 */}
          <article
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className={`qwb-reveal flex min-w-0 flex-col items-start text-left ${
              howReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="flex h-[68px] w-full items-center justify-center sm:h-[120px] md:h-[168px] lg:h-[200px]">
              <img
                src="/images/how-step-1.png"
                alt="Past paper sheets with checkmarks and a blue magnifying glass"
                width={339}
                height={216}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <h3 className="mt-2 font-display text-[0.72rem] font-extrabold leading-[1.18] tracking-[-0.02em] text-ink sm:mt-3.5 sm:text-[1rem] md:text-[1.25rem] lg:mt-4 lg:text-[1.6rem]">
              1. Study past papers
            </h3>
            <p className="mt-1 text-[0.625rem] leading-[1.35] text-ink-secondary sm:mt-1.5 sm:max-w-[30ch] sm:text-[0.84rem] md:text-[0.95rem] lg:text-[1.04rem]">
              Our AI analyses 10 years of exam papers.
            </p>
          </article>

          {/* Curved dashed arrow connector */}
          <div aria-hidden="true" className="flex items-center pt-[26px] sm:pt-[48px] md:pt-[70px] lg:pt-[84px]">
            <svg
              viewBox="0 0 76 32"
              fill="none"
              className="h-auto w-[18px] shrink-0 sm:w-[34px] md:w-[56px] lg:w-[76px]"
            >
              <path
                d="M4 22C22 6 52 6 70 18"
                stroke="#0B40F1"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="5 7"
                className="qwb-dash-march md:[stroke-width:2.4]"
              />
              <path
                d="M60 10L71 18.5L59 23.5"
                stroke="#0B40F1"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:[stroke-width:2.4]"
              />
            </svg>
          </div>

          {/* Step 2 */}
          <article
            style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
            className={`qwb-reveal flex min-w-0 flex-col items-start text-left ${
              howReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="flex h-[68px] w-full items-center justify-center sm:h-[120px] md:h-[168px] lg:h-[200px]">
              <img
                src="/images/how-step-2.png"
                alt="Graph notebook highlighting recurring topic bars"
                width={320}
                height={216}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <h3 className="mt-2 font-display text-[0.72rem] font-extrabold leading-[1.18] tracking-[-0.02em] text-ink sm:mt-3.5 sm:text-[1rem] md:text-[1.25rem] lg:mt-4 lg:text-[1.6rem]">
              2. Find recurring topics
            </h3>
            <p className="mt-1 text-[0.625rem] leading-[1.35] text-ink-secondary sm:mt-1.5 sm:max-w-[30ch] sm:text-[0.84rem] md:text-[0.95rem] lg:text-[1.04rem]">
              We group concepts that appear across years.
            </p>
          </article>

          {/* Curved dashed arrow connector */}
          <div aria-hidden="true" className="flex items-center pt-[26px] sm:pt-[48px] md:pt-[70px] lg:pt-[84px]">
            <svg
              viewBox="0 0 76 32"
              fill="none"
              className="h-auto w-[18px] shrink-0 sm:w-[34px] md:w-[56px] lg:w-[76px]"
            >
              <path
                d="M4 22C22 6 52 6 70 18"
                stroke="#0B40F1"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="5 7"
                className="qwb-dash-march md:[stroke-width:2.4]"
              />
              <path
                d="M60 10L71 18.5L59 23.5"
                stroke="#0B40F1"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="md:[stroke-width:2.4]"
              />
            </svg>
          </div>

          {/* Step 3 */}
          <article
            style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
            className={`qwb-reveal flex min-w-0 flex-col items-start text-left ${
              howReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="flex h-[68px] w-full items-center justify-center sm:h-[120px] md:h-[168px] lg:h-[200px]">
              <img
                src="/images/how-step-3.png"
                alt="Open workbook with green checkmarks and a yellow pencil"
                width={378}
                height={216}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <h3 className="mt-2 font-display text-[0.72rem] font-extrabold leading-[1.18] tracking-[-0.02em] text-ink sm:mt-3.5 sm:text-[1rem] md:text-[1.25rem] lg:mt-4 lg:text-[1.6rem]">
              3. Practise and review
            </h3>
            <p className="mt-1 text-[0.625rem] leading-[1.35] text-ink-secondary sm:mt-1.5 sm:max-w-[30ch] sm:text-[0.84rem] md:text-[0.95rem] lg:text-[1.04rem]">
              Work through questions with step-by-step solutions.
            </p>
          </article>
        </div>
      </section>

      {/* Subtle transparent notice strip */}
      <section className="mx-auto max-w-page px-4 pb-9 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 rounded-[14px] border border-[#CBD5E8] bg-[#F7FAFF] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-start gap-2.5 text-[0.86rem] leading-relaxed text-ink-secondary sm:items-center sm:text-[0.92rem]">
            <Bot className="mt-0.5 h-4 w-4 shrink-0 text-action sm:mt-0" aria-hidden="true" />
            <span>
              <strong className="font-bold text-ink">Transparency note:</strong> QWB packs are
              created using AI, independent of NTA, and sold as{' '}
              <strong className="font-bold text-ink">final digital PDFs (no returns or refunds)</strong>.
            </span>
          </div>
          <button
            type="button"
            onClick={() => onOpenPolicy('ai')}
            className="qwb-tap inline-flex shrink-0 items-center gap-1 self-start text-[0.86rem] font-bold text-action underline underline-offset-4 hover:text-action-hover sm:self-center"
          >
            <span>Read policies</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      {/* Screen 02: Common questions (FAQ) */}
      <section
        id="faqs"
        ref={faqReveal.ref}
        className="bg-graph-page scroll-mt-20 border-t border-[#DCE6F5] py-12 lg:py-16"
      >
        <div className="mx-auto grid max-w-page grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-10 lg:px-8">
          <div className={`qwb-reveal lg:col-span-4 ${faqReveal.visible ? 'is-visible' : ''}`}>
            <div className="text-[0.84rem] font-extrabold uppercase tracking-[0.06em] text-action">
              FOR STUDENTS &amp; PARENTS
            </div>
            <h2 className="mt-2 font-display text-[2.25rem] font-extrabold leading-[1.05] text-ink sm:text-[2.75rem]">
              Common
              <br />
              questions
            </h2>
            <button
              type="button"
              onClick={onOpenSupport}
              className="qwb-tap mt-5 inline-flex items-center gap-2 text-[1.02rem] font-bold text-action transition hover:underline"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path
                  d="M4 13V11C4 6.58 7.58 3 12 3C16.42 3 20 6.58 20 11V13"
                  stroke="#0B40F1"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <rect x="3" y="11" width="4" height="6" rx="2" stroke="#0B40F1" strokeWidth="2.1" />
                <rect x="17" y="11" width="4" height="6" rx="2" stroke="#0B40F1" strokeWidth="2.1" />
                <path
                  d="M19 17C19 19.2 17 20.5 14 20.5H12"
                  stroke="#0B40F1"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
              <span>Contact support</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
            className={`qwb-reveal qwb-accordion overflow-hidden rounded-[16px] border border-[#9FB2D4] bg-white lg:col-span-8 ${
              faqReveal.visible ? 'is-visible' : ''
            }`}
          >
            {HOME_FAQS.map((item, idx) => (
              <details
                key={item.id}
                open={item.defaultOpen}
                className={idx > 0 ? 'border-t border-[#9FB2D4]' : ''}
              >
                <summary className="flex min-h-[60px] items-center justify-between gap-4 bg-[#F1F6FE] px-5 py-4 text-left font-display text-[1.06rem] font-bold text-ink transition hover:bg-[#E7F0FE] sm:px-6 sm:text-[1.18rem]">
                  <span>{item.q}</span>
                  <span className="shrink-0 text-action" aria-hidden="true">
                    <Plus className="acc-icon-plus h-6 w-6" strokeWidth={2.5} />
                    <Minus className="acc-icon-minus h-6 w-6" strokeWidth={2.5} />
                  </span>
                </summary>
                <div className="bg-white px-5 py-4 pb-5 text-[0.98rem] leading-relaxed text-ink-secondary sm:px-6 sm:py-5 sm:text-[1.02rem]">
                  <p className="max-w-[62ch]">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
