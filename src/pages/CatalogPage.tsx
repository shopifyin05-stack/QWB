import React, { useMemo, useState } from 'react';
import { FileText } from 'lucide-react';
import { ExamId, formatINR, Pack, PACKS } from '../data/catalog';
import { CheckGreenBadge, MarkerUnderline } from '../components/Icons';
import { SubjectBook3D } from '../components/SubjectBook3D';
import { triggerHaptic } from '../utils/feedback';

type FilterMode = 'all' | ExamId;
type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'questions';

interface CatalogPageProps {
  ownedSlugs: string[];
  initialFilter?: FilterMode;
  onNavigate: (path: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  ownedSlugs,
  initialFilter = 'all',
  onNavigate,
}) => {
  const [filter, setFilter] = useState<FilterMode>(initialFilter);
  const [sort, setSort] = useState<SortMode>('featured');

  const visiblePacks = useMemo(() => {
    const filtered =
      filter === 'all' ? [...PACKS] : PACKS.filter((p) => p.exam === filter);
    filtered.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price || a.featuredOrder - b.featuredOrder;
      if (sort === 'price-desc') return b.price - a.price || a.featuredOrder - b.featuredOrder;
      if (sort === 'questions') return b.questionsCount - a.questionsCount || a.featuredOrder - b.featuredOrder;
      return a.featuredOrder - b.featuredOrder;
    });
    return filtered;
  }, [filter, sort]);

  return (
    <div className="min-h-[70dvh] bg-white pb-14">
      {/* Screen 03: Graph-paper banner with stationery illustration */}
      <section className="bg-graph-banner relative overflow-hidden border-b border-[#DCE6F5]">
        <div className="mx-auto flex max-w-page flex-col justify-between gap-4 px-4 py-8 sm:px-6 md:min-h-[186px] md:flex-row md:items-center lg:px-8">
          <div className="relative z-10">
            <h1 className="text-page-title text-ink">
              Question <MarkerUnderline offsetClass="-bottom-[0.14em]">banks</MarkerUnderline>
            </h1>
            <p className="mt-3 max-w-[44ch] text-[1.08rem] text-ink-secondary sm:text-[1.2rem]">
              Pick a full exam pack or focus on one subject.
            </p>
          </div>
          <div className="hidden shrink-0 md:block md:w-[46%] lg:w-[48%]">
            <img
              src="/images/banner-stationery.png"
              alt=""
              width={687}
              height={208}
              className="ml-auto h-auto max-h-[178px] w-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Filter pills & Sort dropdown */}
      <section className="mx-auto max-w-page px-4 pt-7 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter packs by exam">
            {(
              [
                { id: 'all', label: 'All packs' },
                { id: 'neet', label: 'NEET UG' },
                { id: 'jee', label: 'JEE Main' },
              ] as { id: FilterMode; label: string }[]
            ).map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    triggerHaptic('select');
                    setFilter(opt.id);
                  }}
                  className={`qwb-tap inline-flex min-h-[44px] items-center rounded-[10px] px-5 text-[1rem] font-bold transition ${
                    active
                      ? 'bg-action text-white shadow-sm hover:bg-action-hover'
                      : 'border border-[#475569]/55 bg-white text-ink hover:border-ink hover:bg-[#F7F9FE]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <label className="relative inline-flex w-full items-center sm:w-auto">
            <span className="visually-hidden">Sort question banks</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="min-h-[44px] w-full cursor-pointer rounded-[10px] border border-[#475569]/55 bg-white py-2 pl-4 pr-8 text-[0.98rem] font-bold text-ink transition hover:border-ink sm:w-auto"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-asc">Sort by: Price (Low to high)</option>
              <option value="price-desc">Sort by: Price (High to low)</option>
              <option value="questions">Sort by: Most questions</option>
            </select>
          </label>
        </div>

        {/* Responsive Pack Grid (Build Guide 01: 3 cols desktop, 2 cols tablet >=720px, 1 col mobile) */}
        <div
          key={`${filter}-${sort}`}
          className="mt-7 grid grid-cols-1 gap-6 min-[720px]:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePacks.map((pack: Pack, idx: number) => {
            const owned = ownedSlugs.includes(pack.slug);
            return (
              <article
                key={pack.slug}
                style={{ '--stagger': `${Math.min(idx, 5) * 45}ms` } as React.CSSProperties}
                className="qwb-stagger-in qwb-card-tap group flex flex-col overflow-hidden rounded-[16px] border border-[#B8C6DF] bg-white transition hover:border-action/50 hover:shadow-card"
              >
                {/* Cover image frame */}
                <div
                  className="relative aspect-[446/286] w-full overflow-hidden border-b border-[#E3EAF6]"
                  style={{ backgroundColor: pack.tintBg }}
                >
                  {pack.coverType === 'image' && pack.coverImage ? (
                    <img
                      src={pack.coverImage}
                      alt={`${pack.title} cover`}
                      width={446}
                      height={286}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <SubjectBook3D
                      subject={pack.subject || 'physics'}
                      examLabel={pack.examLabel}
                      className="transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  )}

                  {/* Crisp HTML top-left badge */}
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[0.82rem] font-bold text-ink shadow-sm backdrop-blur-xs">
                    {pack.kind === 'full' ? 'Full pack' : 'Subject pack'}
                  </span>

                  {owned && (
                    <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[0.8rem] font-bold text-success shadow-sm">
                      <CheckGreenBadge size="sm" />
                      <span>Purchased</span>
                    </span>
                  )}
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-[1.42rem] font-extrabold leading-tight text-ink">
                    {pack.title}
                  </h2>
                  <p className="mt-1 text-[1rem] text-ink-secondary">{pack.subtitle}</p>
                  <div className="mt-3 flex items-center gap-2 text-[0.95rem] font-medium text-ink">
                    <FileText className="h-4 w-4 text-ink-secondary" strokeWidth={2} aria-hidden="true" />
                    <span className="tabular-nums">{pack.questionsCount} questions</span>
                    <span aria-hidden="true" className="text-ink-muted">·</span>
                    <span>Solved PDF</span>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E3EAF6] pt-4">
                    <span className="font-display text-[1.65rem] font-extrabold text-ink tabular-nums">
                      {formatINR(pack.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        owned ? onNavigate('/library') : onNavigate(`/packs/${pack.slug}`)
                      }
                      className="btn-primary min-h-[44px] px-5 text-[0.98rem]"
                    >
                      <span>{owned ? 'Open library' : 'View pack'}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
