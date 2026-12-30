import React, { useState } from 'react';
import { BookOpen, Download, FileText, Globe, LogOut } from 'lucide-react';
import { formatINR, getPackBySlug } from '../data/catalog';
import { RECOVERY_STATES, RecoveryStateKey } from '../data/faqs';
import { CheckGreenBadge, LifebuoyIcon, MarkerUnderline } from '../components/Icons';
import { OrderRecord } from '../components/Modals';
import { RecoveryBanner } from '../components/RecoveryBanner';
import { AuthUser } from '../components/SiteHeader';
import { SubjectBook3D } from '../components/SubjectBook3D';

export type LibraryTab = 'packs' | 'orders' | 'account';

interface LibraryPageProps {
  user: AuthUser | null;
  orders: OrderRecord[];
  initialTab?: LibraryTab;
  onNavigate: (path: string) => void;
  onOpenPdf: (slug: string) => void;
  onDownloadPdf: (slug: string) => void;
  onViewReceipt: (order: OrderRecord) => void;
  onOpenSupport: () => void;
  onSignOut: () => void;
  onUpdateName: (name: string) => void;
  onMarkPaid: (orderId: string) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({
  user,
  orders,
  initialTab = 'packs',
  onNavigate,
  onOpenPdf,
  onDownloadPdf,
  onViewReceipt,
  onOpenSupport,
  onSignOut,
  onUpdateName,
  onMarkPaid,
}) => {
  const [tab, setTab] = useState<LibraryTab>(initialTab);
  const [nameInput, setNameInput] = useState(user?.name ?? '');
  const [savedNotice, setSavedNotice] = useState(false);
  const [downloadErrorSlug, setDownloadErrorSlug] = useState<string | null>(null);
  const [previewState, setPreviewState] = useState<RecoveryStateKey | null>(null);

  const paidOrders = orders.filter((o) => o.status === 'paid');
  const pendingOrders = orders.filter((o) => o.status === 'pending');

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onUpdateName(nameInput.trim());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="min-h-[72dvh] bg-white pb-14">
      {/* Screen 12 & Mobile 14c: Banner */}
      <section className="bg-graph-banner relative overflow-hidden border-b border-[#DCE6F5]">
        <div className="mx-auto flex max-w-page flex-col justify-between gap-4 px-4 py-7 sm:px-6 md:min-h-[178px] md:flex-row md:items-center lg:px-8">
          <div>
            <h1 className="text-page-title text-ink">
              My <MarkerUnderline offsetClass="-bottom-[0.14em]">library</MarkerUnderline>
            </h1>
            <p className="mt-2.5 text-[1.06rem] text-ink-secondary sm:text-[1.18rem]">
              Your question banks, solutions and receipts.
            </p>
          </div>
          <div className="hidden shrink-0 md:block md:w-[46%] lg:w-[48%]">
            <img
              src="/images/banner-stationery.png"
              alt=""
              width={687}
              height={208}
              className="ml-auto h-auto max-h-[170px] w-auto object-contain"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-page px-4 pt-4 sm:px-6 lg:px-8">
        {/* Underline tabs matching Screen 12 & Mobile 14c */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CBD5E8]">
          <div role="tablist" aria-label="Library sections" className="flex items-center gap-6 sm:gap-9">
            {(
              [
                { id: 'packs', label: 'My packs' },
                { id: 'orders', label: 'Orders & receipts' },
                { id: 'account', label: 'Account' },
              ] as { id: LibraryTab; label: string }[]
            ).map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={`relative min-h-[48px] pb-3 font-display text-[1.04rem] font-extrabold transition sm:text-[1.16rem] ${
                    t.id === 'account' ? 'hidden sm:block' : ''
                  } ${active ? 'text-action' : 'text-ink hover:text-action'}`}
                >
                  {t.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[-1px] h-[3.5px] rounded-full bg-action"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/packs')}
            className="hidden items-center gap-1.5 text-[1rem] font-bold text-action hover:underline md:inline-flex"
          >
            <span>Browse question banks</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {/* Pending orders notice (Build Guide 02) */}
        {tab === 'packs' && pendingOrders.length > 0 && (
          <div className="mt-6">
            <RecoveryBanner
              stateKey="payment-pending"
              onAction={() => onMarkPaid(pendingOrders[0].orderId)}
            />
          </div>
        )}

        {/* Download interrupted notice */}
        {tab === 'packs' && downloadErrorSlug && (
          <div className="mt-6">
            <RecoveryBanner
              stateKey="download-interrupted"
              onAction={() => {
                onDownloadPdf(downloadErrorSlug);
                setDownloadErrorSlug(null);
              }}
            />
          </div>
        )}

        {/* TAB 1: MY PACKS */}
        {tab === 'packs' && (
          <div className="qwb-tab-enter mt-6 space-y-5">
            {paidOrders.length === 0 ? (
              <div className="space-y-4">
                <RecoveryBanner
                  stateKey="empty-library"
                  onAction={() => onNavigate('/login')}
                />
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={() => onNavigate('/packs')} className="btn-primary">
                    <span>Browse question banks</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <button type="button" onClick={() => onNavigate('/sample')} className="btn-secondary">
                    <span>Try a free sample</span>
                  </button>
                </div>
              </div>
            ) : (
              paidOrders.map((order) => {
                const pack = getPackBySlug(order.packSlug);
                if (!pack) return null;
                return (
                  <article
                    key={order.orderId}
                    className="rounded-[16px] border border-[#B8C6DF] bg-white p-4 sm:p-6"
                  >
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-7">
                      {/* Cover preview */}
                      <div className="relative md:col-span-4">
                        <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[0.86rem] font-extrabold text-success shadow-sm md:hidden">
                          <CheckGreenBadge size="sm" />
                          <span>Purchased</span>
                        </span>
                        <div
                          className={`overflow-hidden rounded-[12px] ${
                            pack.slug === 'neet-ug-complete' ? 'bg-graph-neet-soft' : ''
                          }`}
                          style={{ backgroundColor: pack.tintBg }}
                        >
                          {pack.coverType === 'image' && (pack.libraryImage || pack.coverImage) ? (
                            <img
                              src={pack.libraryImage || pack.coverImage}
                              alt={`${pack.title} cover`}
                              className="aspect-[434/318] h-auto w-full object-cover md:aspect-[434/292]"
                            />
                          ) : (
                            <div className="aspect-[434/292] w-full">
                              <SubjectBook3D
                                subject={pack.subject || 'physics'}
                                examLabel={pack.examLabel}
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Details & actions */}
                      <div className="md:col-span-8">
                        <div className="hidden items-center justify-between gap-3 md:flex">
                          <span className="inline-flex items-center gap-2 text-[1.02rem] font-extrabold text-success">
                            <CheckGreenBadge size="md" />
                            <span>Purchased</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onViewReceipt(order)}
                            className="inline-flex items-center gap-2 text-[0.98rem] font-bold text-action underline underline-offset-4 hover:text-action-hover"
                          >
                            <FileText className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                            <span>View receipt</span>
                          </button>
                        </div>

                        <h2 className="mt-1 font-display text-[1.6rem] font-extrabold leading-tight text-ink sm:text-[2.1rem] md:mt-2.5">
                          {pack.title}
                        </h2>
                        <p className="mt-1 hidden text-[1.12rem] text-ink-secondary md:block">
                          {pack.subtitle}
                        </p>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.96rem] font-medium text-ink">
                          <span className="inline-flex items-center gap-1.5">
                            <FileText className="h-4 w-4 hidden md:inline" aria-hidden="true" />
                            <span className="tabular-nums">{pack.questionsCount} questions</span>
                          </span>
                          <span className="text-ink-muted md:h-4 md:w-px md:bg-[#CBD5E8]" aria-hidden="true">
                            <span className="md:hidden">·</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Globe className="h-4 w-4 hidden md:inline" aria-hidden="true" />
                            <span>
                              {pack.language}
                              <span className="md:hidden"> {pack.format}</span>
                            </span>
                          </span>
                          <span className="hidden h-4 w-px bg-[#CBD5E8] md:inline-block" aria-hidden="true" />
                          <span className="hidden items-center gap-1.5 md:inline-flex">
                            <FileText className="h-4 w-4" aria-hidden="true" />
                            <span>{pack.format}</span>
                          </span>
                        </div>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                          <button
                            type="button"
                            onClick={() => onOpenPdf(pack.slug)}
                            className="btn-primary sm:min-w-[205px]"
                          >
                            <BookOpen className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                            <span>Open PDF</span>
                            <span aria-hidden="true">↗</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onDownloadPdf(pack.slug)}
                            className="btn-outline-blue sm:min-w-[205px]"
                          >
                            <Download className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                            <span>Download PDF</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onViewReceipt(order)}
                          className="mt-4 inline-flex items-center gap-2 text-[0.98rem] font-bold text-action underline underline-offset-4 md:hidden"
                        >
                          <FileText className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                          <span>View receipt</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: ORDERS & RECEIPTS */}
        {tab === 'orders' && (
          <div className="qwb-tab-enter mt-6">
            {orders.length === 0 ? (
              <RecoveryBanner
                stateKey="empty-library"
                onAction={() => onNavigate('/packs')}
              />
            ) : (
              <div className="overflow-hidden rounded-[16px] border border-[#B8C6DF] bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-[0.96rem]">
                    <thead className="border-b border-[#DCE4F2] bg-[#F4F8FF] text-[0.8rem] uppercase tracking-[0.04em] text-ink-muted">
                      <tr>
                        <th scope="col" className="px-5 py-3.5 font-bold">Order ID</th>
                        <th scope="col" className="px-4 py-3.5 font-bold">Pack</th>
                        <th scope="col" className="px-4 py-3.5 font-bold">Date</th>
                        <th scope="col" className="px-4 py-3.5 font-bold">Amount</th>
                        <th scope="col" className="px-4 py-3.5 font-bold">Status</th>
                        <th scope="col" className="px-5 py-3.5 text-right font-bold">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E3EAF6]">
                      {orders.map((ord) => (
                        <tr key={ord.orderId} className="hover:bg-[#FAFBFD]">
                          <td className="px-5 py-4 font-bold text-ink tabular-nums">
                            {ord.orderId}
                          </td>
                          <td className="px-4 py-4">
                            <div className="font-bold text-ink">{ord.packTitle}</div>
                            <div className="text-[0.84rem] text-ink-muted">{ord.email}</div>
                          </td>
                          <td className="px-4 py-4 text-ink-secondary">{ord.createdAt}</td>
                          <td className="px-4 py-4 font-bold text-ink tabular-nums">
                            {formatINR(ord.amount)}
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.82rem] font-bold ${
                                ord.status === 'paid'
                                  ? 'bg-success-soft text-success'
                                  : ord.status === 'pending'
                                    ? 'bg-marker-soft text-marker-ink'
                                    : 'bg-danger-soft text-danger'
                              }`}
                            >
                              {ord.status === 'paid' ? 'Paid' : ord.status === 'pending' ? 'Pending' : 'Failed'}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => onViewReceipt(ord)}
                              className="font-bold text-action underline underline-offset-2 hover:text-action-hover"
                            >
                              View receipt
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ACCOUNT + Optional Build Guide 02 State Gallery */}
        {tab === 'account' && (
          <div className="qwb-tab-enter mt-6 space-y-6">
            {user ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <form
                  onSubmit={handleSaveName}
                  className="rounded-[16px] border border-[#B8C6DF] bg-white p-6"
                >
                  <h2 className="font-display text-[1.35rem] font-extrabold text-ink">
                    Account details
                  </h2>
                  <p className="mt-1 text-[0.94rem] text-ink-secondary">
                    Receipts and PDF library access are linked to this email.
                  </p>
                  <div className="mt-4 space-y-4">
                    <div>
                      <label htmlFor="acc-name" className="mb-1.5 block text-[0.92rem] font-bold text-ink">
                        Display name
                      </label>
                      <input
                        id="acc-name"
                        type="text"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="min-h-[48px] w-full rounded-[10px] border border-[#94A3B8] px-3.5 text-[1rem] text-ink"
                      />
                    </div>
                    <div>
                      <div className="mb-1 text-[0.92rem] font-bold text-ink">Email address</div>
                      <div className="rounded-[10px] bg-[#F4F8FF] px-3.5 py-3 text-[0.98rem] font-semibold text-ink">
                        {user.email}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button type="submit" className="btn-primary min-h-[44px]">
                        Save name
                      </button>
                      {savedNotice && (
                        <span role="status" className="text-[0.9rem] font-bold text-success">
                          Saved!
                        </span>
                      )}
                    </div>
                  </div>
                </form>

                <div className="flex flex-col justify-between rounded-[16px] border border-[#B8C6DF] bg-[#F7FAFF] p-6">
                  <div>
                    <h2 className="font-display text-[1.35rem] font-extrabold text-ink">
                      Session &amp; recovery
                    </h2>
                    <p className="mt-2 text-[0.96rem] leading-relaxed text-ink-secondary">
                      You can sign in on any phone or computer with{' '}
                      <span className="font-semibold text-ink">{user.email}</span> to restore all
                      purchased packs.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={onSignOut}
                      className="btn-secondary text-danger hover:border-danger hover:bg-danger-soft"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <RecoveryBanner
                stateKey="empty-library"
                onAction={() => onNavigate('/login')}
              />
            )}

            {/* Collapsible Build Guide 02 state preview */}
            <details className="rounded-[16px] border border-[#CBD5E8] bg-white p-5">
              <summary className="cursor-pointer font-display text-[1.08rem] font-extrabold text-ink">
                Purchase &amp; access recovery states (reference)
              </summary>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {(Object.keys(RECOVERY_STATES) as RecoveryStateKey[]).map((key) => (
                  <RecoveryBanner
                    key={key}
                    stateKey={key}
                    onAction={() => setPreviewState(key)}
                  />
                ))}
              </div>
              {previewState && (
                <p role="status" className="mt-3 text-[0.88rem] font-semibold text-action">
                  Selected state preview: {RECOVERY_STATES[previewState].title}
                </p>
              )}
            </details>
          </div>
        )}

        {/* Bottom Support Banner matching Screen 12 & Mobile 14c */}
        <section className="mt-7 flex flex-col items-start justify-between gap-4 rounded-[16px] bg-jee-tint p-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <LifebuoyIcon className="h-12 w-12 sm:h-14 sm:w-14" />
            <div>
              <h2 className="hidden font-display text-[1.36rem] font-extrabold text-ink sm:block">
                Need help with your purchase?
              </h2>
              <p className="hidden text-[0.98rem] text-ink-secondary sm:block">
                Get help with payments or downloads.
              </p>
              <button
                type="button"
                onClick={onOpenSupport}
                className="inline-flex items-center gap-2 font-display text-[1.15rem] font-extrabold text-ink sm:hidden"
              >
                <span>Contact support</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSupport}
            className="hidden min-h-[48px] shrink-0 items-center gap-2 rounded-[10px] border-2 border-ink bg-white px-6 text-[1rem] font-extrabold text-ink transition hover:bg-ink hover:text-white sm:inline-flex"
          >
            <span>Contact support</span>
            <span aria-hidden="true">→</span>
          </button>
        </section>
      </div>
    </div>
  );
};
