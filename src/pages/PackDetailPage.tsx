import React, { useState } from 'react';
import { ArrowLeft, Bookmark, Bot, ChevronRight, FileText, Globe, Layers, Minus, Plus } from 'lucide-react';
import { formatINR, Pack, SubjectDetail } from '../data/catalog';
import { PACK_FAQS } from '../data/faqs';
import { PolicySectionId } from '../data/policies';
import { CheckGreenStroke, MarkerUnderline, SubjectIconTile } from '../components/Icons';
import { SubjectBook3D } from '../components/SubjectBook3D';
import { RecoveryBanner } from '../components/RecoveryBanner';
import { triggerHaptic } from '../utils/feedback';
import {
  JeeMathsPagePreview,
  JeeSolutionsPagePreview,
  NeetPhysicsPagePreview,
  NeetSolutionsPagePreview,
} from '../components/SamplePagePreviews';

interface PackDetailPageProps {
  pack: Pack;
  isOwned: boolean;
  onNavigate: (path: string) => void;
  onBuyNow: (pack: Pack) => void;
  onOpenPolicy: (section: PolicySectionId) => void;
}

type GalleryIndex = 0 | 1 | 2;
type TabKey = 'inside' | 'method' | 'faqs';

export const PackDetailPage: React.FC<PackDetailPageProps> = ({
  pack,
  isOwned,
  onNavigate,
  onBuyNow,
  onOpenPolicy,
}) => {
  const [galleryIdx, setGalleryIdx] = useState<GalleryIndex>(0);
  const [tab, setTab] = useState<TabKey>('inside');
  const [openSubject, setOpenSubject] = useState<string | null>(null);

  const isNeet = pack.exam === 'neet';
  const titleParts = pack.title.split(' ');
  const lastWord = titleParts.pop() ?? '';
  const leadTitle = titleParts.join(' ');

  const renderMainPreview = () => {
    if (galleryIdx === 1) {
      return isNeet ? <NeetPhysicsPagePreview /> : <JeeMathsPagePreview />;
    }
    if (galleryIdx === 2) {
      return isNeet ? <NeetSolutionsPagePreview /> : <JeeSolutionsPagePreview />;
    }
    if (pack.heroShowcase) {
      return (
        <img
          src={pack.heroShowcase}
          alt={`${pack.title} hardcover book and sample question pages`}
          width={816}
          height={462}
          className="h-full w-full object-cover"
        />
      );
    }
    if (pack.coverType === 'image' && pack.coverImage) {
      return (
        <img
          src={pack.coverImage}
          alt={`${pack.title} cover`}
          width={446}
          height={286}
          className="h-full w-full object-cover"
        />
      );
    }
    return (
      <SubjectBook3D
        subject={pack.subject || 'physics'}
        examLabel={pack.examLabel}
        className="min-h-[300px]"
      />
    );
  };

  return (
    <div className="bg-white pb-12 lg:pb-16">
      <div className="mx-auto max-w-page px-4 pt-5 sm:px-6 lg:px-8 lg:pt-6">
        {/* Mobile back link matching Screen 13b */}
        <button
          type="button"
          onClick={() => onNavigate('/packs')}
          className="mb-3 inline-flex items-center gap-1.5 text-[0.98rem] font-bold text-action lg:hidden"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
          <span>Question banks</span>
        </button>

        {/* Desktop breadcrumb matching Screens 04 & 05 */}
        <nav aria-label="Breadcrumb" className="mb-5 hidden items-center gap-2 text-[0.95rem] font-medium text-ink lg:flex">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-action hover:underline">
            Home
          </button>
          <span className="text-ink-muted" aria-hidden="true">/</span>
          <button type="button" onClick={() => onNavigate('/packs')} className="hover:text-action hover:underline">
            Question banks
          </button>
          <span className="text-ink-muted" aria-hidden="true">/</span>
          <span className="font-semibold text-ink">{pack.title}</span>
        </nav>

        {/* Main 2-col layout (Desktop 1024px+ side by side; Tablet/Mobile stacked in reading order) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Showcase image + 3 thumbnails */}
          <div className="lg:col-span-7">
            <div
              className={`relative aspect-[816/462] w-full overflow-hidden rounded-[16px] border border-[#DCE4F2] ${
                galleryIdx === 0
                  ? isNeet
                    ? 'bg-graph-neet-soft'
                    : 'bg-graph-jee-soft'
                  : 'overflow-y-auto bg-white'
              }`}
            >
              <div key={galleryIdx} className="qwb-tab-enter h-full w-full">
                {renderMainPreview()}
              </div>

              {galleryIdx === 0 && (
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-[10px] border border-[#CBD5E8]/80 bg-white/95 px-3 py-1.5 text-[0.88rem] font-bold text-ink shadow-sm sm:left-4 sm:top-4 sm:px-3.5 sm:text-[0.96rem]">
                  <FileText className="h-4 w-4 text-ink" strokeWidth={2.2} aria-hidden="true" />
                  <span>Digital PDF</span>
                </span>
              )}
            </div>

            {/* Thumbnail strip matching Screens 04 & 05 */}
            <div className="mt-3.5 grid grid-cols-3 gap-3 sm:max-w-[540px]">
              {/* Thumb 0: Cover / Pack */}
              <button
                type="button"
                onClick={() => setGalleryIdx(0)}
                aria-label="Preview pack cover"
                aria-pressed={galleryIdx === 0}
                className={`aspect-[160/96] overflow-hidden rounded-[12px] border-2 transition ${
                  galleryIdx === 0
                    ? 'border-action shadow-sm'
                    : 'border-[#CBD5E8] hover:border-ink/50'
                }`}
                style={{ backgroundColor: pack.tintBg }}
              >
                {pack.coverType === 'image' && pack.coverImage ? (
                  <img
                    src={pack.coverImage}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-2 font-display text-[0.8rem] font-extrabold text-ink">
                    {pack.subtitle}
                  </div>
                )}
              </button>

              {/* Thumb 1: Sample Question page */}
              <button
                type="button"
                onClick={() => setGalleryIdx(1)}
                aria-label="Preview sample question page"
                aria-pressed={galleryIdx === 1}
                className={`aspect-[160/96] overflow-hidden rounded-[12px] border-2 bg-white text-left transition ${
                  galleryIdx === 1
                    ? 'border-action shadow-sm'
                    : 'border-[#CBD5E8] hover:border-ink/50'
                }`}
              >
                {isNeet ? (
                  <NeetPhysicsPagePreview compact />
                ) : (
                  <JeeMathsPagePreview compact />
                )}
              </button>

              {/* Thumb 2: Sample Solutions page */}
              <button
                type="button"
                onClick={() => setGalleryIdx(2)}
                aria-label="Preview sample solution page"
                aria-pressed={galleryIdx === 2}
                className={`aspect-[160/96] overflow-hidden rounded-[12px] border-2 bg-white text-left transition ${
                  galleryIdx === 2
                    ? 'border-action shadow-sm'
                    : 'border-[#CBD5E8] hover:border-ink/50'
                }`}
              >
                {isNeet ? (
                  <NeetSolutionsPagePreview compact />
                ) : (
                  <JeeSolutionsPagePreview compact />
                )}
              </button>
            </div>
          </div>

          {/* Right: Pack Details & Purchase Card */}
          <div className="lg:col-span-5">
            <div
              className="hidden text-[0.9rem] font-extrabold uppercase tracking-[0.05em] lg:block"
              style={{ color: isNeet ? '#007665' : '#0B40F1' }}
            >
              {pack.kind === 'full' ? 'FULL PACK' : 'SUBJECT PACK'} &nbsp;/&nbsp; {pack.examLabel}
            </div>

            <h1 className="text-page-title mt-1 text-ink">
              {leadTitle && `${leadTitle} `}
              <MarkerUnderline offsetClass="-bottom-[0.14em]">{lastWord}</MarkerUnderline>
            </h1>

            <p className="mt-2.5 text-[1.16rem] font-medium text-ink-secondary">
              {pack.subtitle}
            </p>

            {/* Metadata strip */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#DCE4F2] pb-5 text-[0.98rem] font-bold text-ink">
              <span className="inline-flex items-center gap-2">
                <Layers className="h-5 w-5 text-ink" strokeWidth={2} aria-hidden="true" />
                <span className="tabular-nums">{pack.questionsCount} questions</span>
              </span>
              <span className="h-5 w-px bg-[#CBD5E8]" aria-hidden="true" />
              <span className="inline-flex items-center gap-2">
                <Globe className="h-5 w-5 text-ink" strokeWidth={2} aria-hidden="true" />
                <span>{pack.language}</span>
              </span>
              <span className="h-5 w-px bg-[#CBD5E8]" aria-hidden="true" />
              <span className="inline-flex items-center gap-2">
                <FileText className="h-5 w-5 text-ink" strokeWidth={2} aria-hidden="true" />
                <span>{pack.format}</span>
              </span>
            </div>

            {/* Price (desktop prominent) */}
            <div className="mt-5 hidden items-baseline gap-3 lg:flex">
              <span className="font-display text-[2.5rem] font-extrabold leading-none text-ink tabular-nums">
                {formatINR(pack.price)}
              </span>
              <span className="text-[1.02rem] font-medium text-ink-secondary">
                One-time purchase
              </span>
            </div>

            {/* Feature bullets */}
            <ul className="mt-5 space-y-2.5 text-[1.02rem] font-medium text-ink">
              {pack.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckGreenStroke className="mt-0.5 h-5 w-5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Already purchased banner (Build Guide 02) */}
            {isOwned ? (
              <div className="mt-6">
                <RecoveryBanner
                  stateKey="already-purchased"
                  onAction={() => onNavigate('/library')}
                />
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {/* Desktop Buy now */}
                <button
                  type="button"
                  onClick={() => onBuyNow(pack)}
                  className="btn-primary hidden w-full text-[1.08rem] lg:inline-flex"
                >
                  <span>Buy now &nbsp;·&nbsp; {formatINR(pack.price)}</span>
                  <span aria-hidden="true">→</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/sample')}
                  className="btn-secondary w-full"
                >
                  <FileText className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                  <span>Try a free sample</span>
                </button>

                <div className="hidden items-center gap-2 pt-1 text-[0.95rem] font-medium text-ink-secondary lg:flex">
                  <Bookmark className="h-4 w-4 text-ink" strokeWidth={2.1} aria-hidden="true" />
                  <span>Available in My library after payment</span>
                </div>

                {/* Clear upfront AI + No-Refund disclosure */}
                <div className="flex items-start gap-2 rounded-[12px] border border-[#CBD5E8] bg-[#F7FAFF] px-3.5 py-2.5 text-[0.83rem] leading-relaxed text-ink-secondary">
                  <Bot className="mt-0.5 h-4 w-4 shrink-0 text-action" aria-hidden="true" />
                  <span>
                    <strong className="font-bold text-ink">AI-assisted digital PDF.</strong>{' '}
                    Final sale —{' '}
                    <button
                      type="button"
                      onClick={() => onOpenPolicy('refund')}
                      className="font-bold text-action underline underline-offset-2"
                    >
                      no returns or refunds
                    </button>
                    .{' '}
                    <button
                      type="button"
                      onClick={() => onOpenPolicy('ai')}
                      className="font-bold text-action underline underline-offset-2"
                    >
                      AI notice
                    </button>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Underline tabs (Screens 04 & 05) */}
        <div className="mt-10 border-b border-[#CBD5E8]">
          <div
            role="tablist"
            aria-label="Pack details"
            className="flex flex-nowrap gap-5 overflow-x-auto sm:gap-9"
          >
            {(
              [
                { id: 'inside', label: 'What’s inside' },
                { id: 'method', label: 'How we select topics' },
                { id: 'faqs', label: 'FAQs' },
              ] as { id: TabKey; label: string }[]
            ).map((t) => {
              const selected = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    triggerHaptic('select');
                    setTab(t.id);
                  }}
                  className={`qwb-tap relative min-h-[46px] shrink-0 whitespace-nowrap pb-3 font-display text-[0.94rem] font-extrabold transition sm:text-[1.15rem] ${
                    selected ? 'text-action' : 'text-ink hover:text-action'
                  }`}
                >
                  {t.label}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[-1px] h-[3px] rounded-full bg-action"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab content */}
        <div key={tab} className="qwb-tab-enter mt-6">
          {tab === 'inside' && (
            <div>
              <div
                className={`grid grid-cols-1 gap-4 sm:gap-6 ${
                  pack.subjects.length === 1 ? 'max-w-[460px]' : 'md:grid-cols-3'
                }`}
              >
                {pack.subjects.map((sub: SubjectDetail) => {
                  const expanded = openSubject === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setOpenSubject(expanded ? null : sub.id)}
                      className={`flex items-center justify-between gap-4 rounded-[16px] border p-4 text-left transition sm:p-5 ${
                        expanded
                          ? 'border-action bg-[#F4F8FF]'
                          : 'border-[#B8C6DF] bg-white hover:border-action/60 hover:bg-[#FAFBFD]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <SubjectIconTile subject={sub.id} />
                        <div>
                          <div className="font-display text-[1.28rem] font-extrabold text-ink">
                            {sub.label}
                          </div>
                          <div className="text-[0.96rem] text-ink-secondary tabular-nums">
                            {sub.questions} questions
                          </div>
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-5 w-5 shrink-0 text-action transition-transform ${
                          expanded ? 'rotate-90' : ''
                        }`}
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {openSubject && (
                <div key={openSubject} className="qwb-tab-enter mt-5 overflow-hidden rounded-[16px] border border-[#CBD5E8] bg-white">
                  {pack.subjects
                    .filter((s) => s.id === openSubject)
                    .map((s) => (
                      <div key={s.id}>
                        <div className="flex items-center justify-between border-b border-[#DCE4F2] bg-[#F4F8FF] px-5 py-3.5">
                          <h2 className="font-display text-[1.1rem] font-extrabold text-ink">
                            {s.label} — High-frequency chapter breakdown
                          </h2>
                          <span className="text-[0.88rem] font-bold text-action tabular-nums">
                            {s.questions} solved Qs
                          </span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[460px] text-left text-[0.95rem]">
                            <thead>
                              <tr className="border-b border-line-soft text-[0.8rem] uppercase tracking-[0.04em] text-ink-muted">
                                <th scope="col" className="px-5 py-3 font-bold">Chapter</th>
                                <th scope="col" className="px-4 py-3 font-bold">Unit</th>
                                <th scope="col" className="px-4 py-3 font-bold">Past frequency</th>
                                <th scope="col" className="px-5 py-3 text-right font-bold">Questions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-line-soft">
                              {s.chapters.map((ch) => (
                                <tr key={ch.name} className="hover:bg-[#FAFBFD]">
                                  <td className="px-5 py-3 font-semibold text-ink">{ch.name}</td>
                                  <td className="px-4 py-3 text-ink-secondary">{ch.unit}</td>
                                  <td className="px-4 py-3">
                                    <span className="inline-flex rounded-full bg-teal-tint px-2.5 py-0.5 text-[0.8rem] font-bold text-teal">
                                      {ch.frequency}
                                    </span>
                                  </td>
                                  <td className="px-5 py-3 text-right font-bold text-ink tabular-nums">
                                    {ch.questions}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {tab === 'method' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: '10-year paper mapping',
                  text: `We group publicly available ${pack.examLabel} papers chapter by chapter to track recurring concepts across years.`,
                },
                {
                  step: '02',
                  title: 'Balanced difficulty',
                  text: 'Each subject combines quick concept checks with calculation-heavy numericals that mirror real exam pacing.',
                },
                {
                  step: '03',
                  title: 'Verified worked steps',
                  text: 'Every answer includes step-by-step reasoning so you can see where common sign or unit mistakes happen.',
                },
              ].map((card) => (
                <div key={card.step} className="rounded-[16px] border border-[#CBD5E8] bg-[#F8FAFF] p-5">
                  <div className="font-display text-[0.86rem] font-extrabold text-action">
                    STEP {card.step}
                  </div>
                  <h3 className="mt-1.5 font-display text-[1.18rem] font-extrabold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[0.96rem] leading-relaxed text-ink-secondary">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === 'faqs' && (
            <div className="qwb-accordion max-w-[780px] overflow-hidden rounded-[16px] border border-[#9FB2D4] bg-white">
              {PACK_FAQS.map((item, idx) => (
                <details
                  key={item.id}
                  open={item.defaultOpen}
                  className={idx > 0 ? 'border-t border-[#9FB2D4]' : ''}
                >
                  <summary className="flex min-h-[58px] items-center justify-between gap-4 bg-[#F1F6FE] px-5 py-4 text-left font-display text-[1.06rem] font-bold text-ink hover:bg-[#E7F0FE]">
                    <span>{item.q}</span>
                    <span className="shrink-0 text-action" aria-hidden="true">
                      <Plus className="acc-icon-plus h-5 w-5" strokeWidth={2.5} />
                      <Minus className="acc-icon-minus h-5 w-5" strokeWidth={2.5} />
                    </span>
                  </summary>
                  <div className="bg-white px-5 py-4 text-[0.98rem] leading-relaxed text-ink-secondary">
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile sticky bottom purchase bar matching Screen 13b & Build Guide 01 */}
      <div className="qwb-sticky-bar safe-pb fixed inset-x-0 bottom-0 z-40 border-t border-[#CBD5E8] bg-white/95 px-4 pt-3 shadow-[0_-6px_22px_rgba(7,20,53,0.1)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-page items-center justify-between gap-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[1.65rem] font-extrabold leading-none text-ink tabular-nums">
              {formatINR(pack.price)}
            </span>
            <span className="text-[0.86rem] font-medium text-ink-secondary">One-time</span>
          </div>
          <span className="h-7 w-px bg-[#DCE4F2]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => (isOwned ? onNavigate('/library') : onBuyNow(pack))}
            className="btn-primary min-w-[156px] flex-1"
          >
            <span>{isOwned ? 'Open library' : 'Buy now'}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};
