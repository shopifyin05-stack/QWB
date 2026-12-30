import React, { useCallback, useEffect, useState } from 'react';
import { getPackBySlug, Pack, PACKS } from './data/catalog';
import { SAMPLE_QUESTIONS } from './data/questions';
import { AuthUser, RouteKey, SiteHeader } from './components/SiteHeader';
import { PolicyKey, SiteFooter } from './components/SiteFooter';
import {
  OrderRecord,
  PdfViewerModal,
  PolicyModal,
  ReceiptModal,
  SupportModal,
} from './components/Modals';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { PackDetailPage } from './pages/PackDetailPage';
import { FreeSamplePage } from './pages/FreeSamplePage';
import { AuthPage } from './pages/AuthPage';
import { CheckoutPage, PaymentMethod } from './pages/CheckoutPage';
import { SuccessPage } from './pages/SuccessPage';
import { LibraryPage, LibraryTab } from './pages/LibraryPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { PolicySectionId } from './data/policies';
import { buildRealSamplePdfBlob, triggerDownloadBlob } from './utils/pdfDownload';

const STORAGE_KEY = 'qwb-store-v1';

interface PersistedState {
  user: AuthUser | null;
  orders: OrderRecord[];
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      return {
        user: parsed.user ?? null,
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      };
    }
  } catch {
    // ignore storage errors
  }
  return { user: null, orders: [] };
}

function makeInitials(emailOrName: string): string {
  const base = emailOrName.split('@')[0].replace(/[^a-zA-Z\s]/g, ' ').trim();
  const parts = base.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  if (parts.length === 1 && parts[0].length >= 2) return parts[0].slice(0, 2).toUpperCase();
  return 'AS';
}

const VALID_POLICY_SECTIONS: PolicySectionId[] = [
  'ai',
  'refund',
  'terms',
  'privacy',
  'grievance',
  'about',
];

function parseHashRoute(hash: string): {
  route: RouteKey;
  slug?: string;
  scrollId?: string;
  tab?: LibraryTab;
  policySection?: PolicySectionId;
} {
  const clean = hash.replace(/^#/, '') || '/';
  const [pathAndQuery, anchor] = clean.split('#');
  const [path, query] = (pathAndQuery || '/').split('?');
  const params = new URLSearchParams(query || '');

  if (path === '/' || path === '') {
    return { route: 'home', scrollId: anchor || undefined };
  }
  if (path === '/packs') return { route: 'packs' };
  if (path.startsWith('/packs/')) {
    return { route: 'pack-detail', slug: path.replace('/packs/', '') };
  }
  if (path === '/sample') return { route: 'sample' };
  if (path === '/login') return { route: 'login' };
  if (path === '/checkout') return { route: 'checkout' };
  if (path === '/success') return { route: 'success' };
  if (path === '/library') {
    const t = params.get('tab');
    const tab: LibraryTab = t === 'orders' || t === 'account' ? t : 'packs';
    return { route: 'library', tab };
  }
  if (path === '/policies' || path === '/policy') {
    return { route: 'policies', policySection: 'ai' };
  }
  if (path.startsWith('/policies/')) {
    const candidate = path.replace('/policies/', '') as PolicySectionId;
    return {
      route: 'policies',
      policySection: VALID_POLICY_SECTIONS.includes(candidate) ? candidate : 'ai',
    };
  }
  if (path === '/ai-disclosure') return { route: 'policies', policySection: 'ai' };
  if (path === '/refund' || path === '/refund-policy') {
    return { route: 'policies', policySection: 'refund' };
  }
  if (path === '/terms') return { route: 'policies', policySection: 'terms' };
  if (path === '/privacy') return { route: 'policies', policySection: 'privacy' };
  if (path === '/grievance') return { route: 'policies', policySection: 'grievance' };
  if (path === '/about') return { route: 'policies', policySection: 'about' };
  return { route: 'home' };
}

const ROUTE_TITLES: Record<RouteKey, string> = {
  home: 'QWB — Question Wala Banks | Know what to practise next.',
  packs: 'Question banks | QWB Question Wala Banks',
  'pack-detail': 'Question bank pack | QWB Question Wala Banks',
  sample: 'Free sample | QWB Question Wala Banks',
  login: 'Log in or sign up | QWB Question Wala Banks',
  checkout: 'Checkout | QWB Question Wala Banks',
  success: 'Payment successful | QWB Question Wala Banks',
  library: 'My library | QWB Question Wala Banks',
  policies: 'Policies, AI Disclosure & No-Refund Terms | QWB Question Wala Banks',
};

function App() {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadState());
  const [hash, setHash] = useState<string>(() => window.location.hash || '#/');
  const [selectedPackSlug, setSelectedPackSlug] = useState<string>('neet-ug-complete');
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [pendingAuthReturn, setPendingAuthReturn] = useState<string>('/library');

  // Modals
  const [receiptOrder, setReceiptOrder] = useState<OrderRecord | null>(null);
  const [pdfPackSlug, setPdfPackSlug] = useState<string | null>(null);
  const [supportOpen, setSupportOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore storage errors
    }
  }, [persisted]);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const parsed = parseHashRoute(hash);
  const activePack: Pack =
    (parsed.slug && getPackBySlug(parsed.slug)) ||
    getPackBySlug(selectedPackSlug) ||
    PACKS[0];

  useEffect(() => {
    if (parsed.route === 'pack-detail' && parsed.slug && getPackBySlug(parsed.slug)) {
      setSelectedPackSlug(parsed.slug);
    }
    if (parsed.route === 'pack-detail') {
      document.title = `${activePack.title} | QWB Question Wala Banks`;
    } else {
      document.title = ROUTE_TITLES[parsed.route];
    }

    if (parsed.scrollId) {
      setTimeout(() => {
        document.getElementById(parsed.scrollId!)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else if (parsed.route !== 'policies') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [hash, parsed.route, parsed.slug, parsed.scrollId, activePack.title]);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    window.location.hash = `#${normalized}`;
    setHash(`#${normalized}`);
  }, []);

  const ownedSlugs = persisted.orders
    .filter((o) => o.status === 'paid')
    .map((o) => o.packSlug);

  const handleBuyNow = (pack: Pack) => {
    setSelectedPackSlug(pack.slug);
    if (!persisted.user) {
      setPendingAuthReturn('/checkout');
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  };

  const handleVerified = (email: string) => {
    const nextUser: AuthUser = {
      email,
      name: email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      initials: makeInitials(email),
    };
    setPersisted((prev) => ({ ...prev, user: nextUser }));
    navigate(pendingAuthReturn);
  };

  const handlePay = (method: PaymentMethod, outcome: 'paid' | 'pending' | 'failed') => {
    const buyerEmail = persisted.user?.email || 'student@example.com';
    const order: OrderRecord = {
      orderId: `QWB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 8999)}`,
      packSlug: activePack.slug,
      packTitle: activePack.title,
      questionsCount: activePack.questionsCount,
      amount: activePack.price,
      email: buyerEmail,
      paymentMethod: method,
      status: outcome,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setPersisted((prev) => ({
      ...prev,
      orders: [order, ...prev.orders.filter((o) => o.packSlug !== activePack.slug || outcome !== 'paid')],
    }));
    setLastOrder(order);
    if (outcome === 'paid') {
      navigate('/success');
    } else if (outcome === 'pending') {
      navigate('/library');
    }
  };

  const handleMarkPaid = (orderId: string) => {
    setPersisted((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.orderId === orderId ? { ...o, status: 'paid' } : o)),
    }));
  };

  const handleDownloadPdf = (slug: string) => {
    const pack = getPackBySlug(slug);
    if (!pack) return;
    const blob = buildRealSamplePdfBlob({
      title: pack.title,
      subtitle: pack.subtitle,
      examLabel: pack.examLabel,
      questionsCount: pack.questionsCount,
      buyerEmail: persisted.user?.email,
      questions: SAMPLE_QUESTIONS[pack.exam],
    });
    triggerDownloadBlob(blob, `${pack.slug}-qwb.pdf`);
  };

  const handleSignOut = () => {
    setPersisted((prev) => ({ ...prev, user: null }));
    navigate('/');
  };

  const handleUpdateName = (name: string) => {
    setPersisted((prev) =>
      prev.user
        ? {
            ...prev,
            user: {
              ...prev.user,
              name,
              initials: makeInitials(name),
            },
          }
        : prev
    );
  };

  const isMinimalHeader =
    parsed.route === 'login' || parsed.route === 'checkout' || parsed.route === 'success';
  const showFooter =
    parsed.route === 'home' ||
    parsed.route === 'packs' ||
    parsed.route === 'pack-detail' ||
    parsed.route === 'sample' ||
    parsed.route === 'library' ||
    parsed.route === 'policies';

  const latestPaidOrder =
    lastOrder ??
    persisted.orders.find((o) => o.status === 'paid') ?? {
      orderId: 'QWB-2026-1042',
      packSlug: activePack.slug,
      packTitle: activePack.title,
      questionsCount: activePack.questionsCount,
      amount: activePack.price,
      email: persisted.user?.email || 'student@example.com',
      paymentMethod: 'upi' as const,
      status: 'paid' as const,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

  return (
    <div className="flex min-h-dvh flex-col bg-white text-ink">
      <a href="#main-content" className="visually-hidden fixed left-3 top-3 z-50 rounded-lg bg-action px-4 py-2 font-bold text-white shadow-lg">
        Skip to main content
      </a>

      <SiteHeader
        route={parsed.route}
        minimal={isMinimalHeader}
        user={persisted.user}
        ownedCount={ownedSlugs.length}
        onNavigate={(path) => {
          if (path === '/login') setPendingAuthReturn('/library');
          navigate(path);
        }}
        onSignOut={handleSignOut}
        onOpenSupport={() => setSupportOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <div key={parsed.route} className="qwb-page-enter">
        {parsed.route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenSupport={() => setSupportOpen(true)}
            onOpenPolicy={(section) => navigate(`/policies/${section}`)}
          />
        )}

        {parsed.route === 'packs' && (
          <CatalogPage
            ownedSlugs={ownedSlugs}
            onNavigate={navigate}
          />
        )}

        {parsed.route === 'pack-detail' && (
          <PackDetailPage
            pack={activePack}
            isOwned={ownedSlugs.includes(activePack.slug)}
            onNavigate={navigate}
            onBuyNow={handleBuyNow}
            onOpenPolicy={(section) => navigate(`/policies/${section}`)}
          />
        )}

        {parsed.route === 'sample' && (
          <FreeSamplePage
            initialExam={activePack.exam}
            onNavigate={navigate}
          />
        )}

        {parsed.route === 'login' && (
          <AuthPage
            initialEmail={persisted.user?.email ?? ''}
            backLabel={pendingAuthReturn === '/checkout' ? 'Back to pack' : 'Back'}
            onBack={() =>
              pendingAuthReturn === '/checkout'
                ? navigate(`/packs/${activePack.slug}`)
                : navigate('/')
            }
            onVerified={handleVerified}
          />
        )}

        {parsed.route === 'checkout' && (
          <CheckoutPage
            pack={activePack}
            email={persisted.user?.email || 'student@example.com'}
            onChangeEmail={() => {
              setPendingAuthReturn('/checkout');
              navigate('/login');
            }}
            onBackToPack={() => navigate(`/packs/${activePack.slug}`)}
            onOpenPolicy={(p) => setActivePolicy(p)}
            onPay={handlePay}
          />
        )}

        {parsed.route === 'success' && (
          <SuccessPage
            pack={getPackBySlug(latestPaidOrder.packSlug) || activePack}
            order={latestPaidOrder}
            onGoToLibrary={() => navigate('/library')}
            onViewReceipt={() => setReceiptOrder(latestPaidOrder)}
            onOpenSupport={() => setSupportOpen(true)}
          />
        )}

        {parsed.route === 'library' && (
          <LibraryPage
            user={persisted.user}
            orders={persisted.orders}
            initialTab={parsed.tab}
            onNavigate={(path) => {
              if (path === '/login') setPendingAuthReturn('/library');
              navigate(path);
            }}
            onOpenPdf={(slug) => setPdfPackSlug(slug)}
            onDownloadPdf={handleDownloadPdf}
            onViewReceipt={(order) => setReceiptOrder(order)}
            onOpenSupport={() => setSupportOpen(true)}
            onSignOut={handleSignOut}
            onUpdateName={handleUpdateName}
            onMarkPaid={handleMarkPaid}
          />
        )}

        {parsed.route === 'policies' && (
          <PoliciesPage
            initialSection={parsed.policySection || 'ai'}
            onNavigate={navigate}
          />
        )}
        </div>
      </main>

      {showFooter && (
        <SiteFooter
          variant={parsed.route === 'library' ? 'library' : 'home'}
          extraBottomPad={parsed.route === 'pack-detail'}
          onOpenPolicy={(p) => setActivePolicy(p)}
          onOpenFullPolicyPage={(section) => {
            navigate(section ? `/policies/${section}` : '/policies');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onOpenSupport={() => setSupportOpen(true)}
        />
      )}

      {/* Accessible native <dialog> modals */}
      <ReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />
      <PdfViewerModal
        packSlug={pdfPackSlug}
        onClose={() => setPdfPackSlug(null)}
        onDownload={handleDownloadPdf}
      />
      <SupportModal
        open={supportOpen}
        contextEmail={persisted.user?.email}
        onClose={() => setSupportOpen(false)}
      />
      <PolicyModal
        policy={activePolicy}
        onSelectPolicy={(p) => setActivePolicy(p)}
        onOpenFullPage={(section) => {
          navigate(`/policies/${section}`);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}

export default App;
