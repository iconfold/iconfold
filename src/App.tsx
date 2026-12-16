import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BlogView } from './components/BlogView';
import { DocPageId } from './components/docs/docsData';
import { DocsView } from './components/DocsView';
import { DonateDialog } from './components/DonateDialog';
import { ExplorerView } from './components/ExplorerView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IconDetailDrawer } from './components/IconDetailDrawer';
import { PreviewView } from './components/PreviewView';
import { PricingView } from './components/PricingView';
import { SubscribeDialog, SubscribeDialogMode } from './components/SubscribeDialog';
import { ToastContainer, ToastItem } from './components/ui/Toast';
import { ICONS } from './data/icons';
import {
  AppRoute,
  BillingCycle,
  GridColumns,
  IconCategory,
  IconCustomization,
  IconDefinition,
  IntegrationFormat,
  SubscriptionState,
  TierFilter,
} from './types/icon';
import { getTierCounts } from './utils/iconFilter';
import {
  createProSubscription,
  downgradeToFree,
  loadSubscriptionState,
  saveSubscriptionState,
} from './utils/subscription';

const DEFAULT_CUSTOMIZATION: IconCustomization = {
  corner: 'rounded',
  style: 'stroke',
  size: 24,
  strokeWidth: 1.75,
  color: 'currentColor',
  presetLocked: false,
};

const DEFAULT_GRID_COLUMNS: GridColumns = 6;

export default function App() {
  const [route, setRoute] = useState<AppRoute>('explorer');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<IconCategory | 'All'>('All');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [gridColumns, setGridColumns] = useState<GridColumns>(DEFAULT_GRID_COLUMNS);
  const [customization, setCustomization] = useState<IconCustomization>(DEFAULT_CUSTOMIZATION);
  const [integrationFormat, setIntegrationFormat] = useState<IntegrationFormat>('web');
  const [selectedIcon, setSelectedIcon] = useState<IconDefinition | null>(null);

  const [subscription, setSubscription] = useState<SubscriptionState>(() => loadSubscriptionState());
  const [subscribeModal, setSubscribeModal] = useState<{
    open: boolean;
    reason?: string | null;
    cycle?: BillingCycle;
    mode?: SubscribeDialogMode;
  }>({
    open: false,
    reason: null,
  });

  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [selectedBlogPostId, setSelectedBlogPostId] = useState<string | null>(null);
  const [docTarget, setDocTarget] = useState<{ id: DocPageId; nonce: number } | null>(null);
  const [activeDocPage, setActiveDocPage] = useState<DocPageId>('introduction');

  const tierCounts = useMemo(() => getTierCounts(ICONS), []);

  useEffect(() => {
    const handleGlobalSearchShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalSearchShortcut);
    return () => window.removeEventListener('keydown', handleGlobalSearchShortcut);
  }, []);

  const notify = useCallback((message: string, detail?: string, variant: 'success' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, detail, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('mil-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleBrowseCategory = useCallback((category: IconCategory | 'All') => {
    setSelectedCategory(category);
    setRoute('explorer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    if (nextRoute === 'blog') {
      setSelectedBlogPostId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDocPage = useCallback((docPageId: DocPageId) => {
    setActiveDocPage(docPageId);
    setDocTarget((prev) => ({ id: docPageId, nonce: (prev?.nonce ?? 0) + 1 }));
    setRoute('docs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBlog = useCallback((postId: string | null = null) => {
    setSelectedBlogPostId(postId);
    setRoute('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResetAll = useCallback(() => {
    setCustomization(DEFAULT_CUSTOMIZATION);
    setGridColumns(DEFAULT_GRID_COLUMNS);
  }, []);

  const handleOpenSubscribe = useCallback(
    (reason?: string, cycle?: BillingCycle, mode: SubscribeDialogMode = 'subscribe') => {
      setSubscribeModal({ open: true, reason: reason ?? null, cycle, mode });
    },
    [],
  );

  const handleSubscribePro = useCallback(
    (cycle: BillingCycle, email: string) => {
      const next = createProSubscription(cycle, email);
      setSubscription(next);
      saveSubscriptionState(next);
      notify('Subscribed to Master Icon PRO', `All ${tierCounts.all} icons & styles unlocked`);
    },
    [notify, tierCounts.all],
  );

  const handleActivateKey = useCallback(
    (next: SubscriptionState, key: string) => {
      setSubscription(next);
      saveSubscriptionState(next);
      notify('PRO license activated', `Key ${key} verified · All ${tierCounts.all} icons unlocked`);
    },
    [notify, tierCounts.all],
  );

  const handleDowngradeFree = useCallback(() => {
    setSubscription((prev) => {
      const next = downgradeToFree(prev);
      saveSubscriptionState(next);
      return next;
    });
    notify('Switched to Free role', `${tierCounts.free} Free icons + Rounded Stroke active`, 'info');
  }, [notify, tierCounts.free]);

  const handleSearchInExplorer = useCallback((nextQuery: string) => {
    setQuery(nextQuery);
    setSelectedCategory('All');
    setRoute('explorer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      <Header
        activeRoute={route}
        activeDocPage={activeDocPage}
        onNavigate={handleNavigate}
        onOpenDocPage={handleOpenDocPage}
        onOpenBlog={handleOpenBlog}
        onSelectCategory={handleBrowseCategory}
        theme={theme}
        onToggleTheme={toggleTheme}
        userRole={subscription.role}
        customization={customization}
        searchOpen={quickSearchOpen}
        initialSearchQuery={query}
        onToggleSearch={(open) =>
          setQuickSearchOpen((prev) => (typeof open === 'boolean' ? open : !prev))
        }
        onSelectIcon={(icon) => setSelectedIcon(icon)}
        onSearchInExplorer={handleSearchInExplorer}
        onOpenSubscribe={(mode) => handleOpenSubscribe(undefined, undefined, mode)}
        onOpenDonate={() => setDonateOpen(true)}
      />

      <main className="flex-1">
        {route === 'explorer' && (
          <ExplorerView
            query={query}
            onQueryChange={setQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            tierFilter={tierFilter}
            onChangeTierFilter={setTierFilter}
            userRole={subscription.role}
            onRequireSubscribe={(reason) => handleOpenSubscribe(reason)}
            customization={customization}
            onChangeCustomization={setCustomization}
            onResetCustomization={handleResetAll}
            integrationFormat={integrationFormat}
            gridColumns={gridColumns}
            onChangeGridColumns={setGridColumns}
            selectedIcon={selectedIcon}
            onSelectIcon={(icon) => setSelectedIcon(icon)}
            onNotify={notify}
          />
        )}

        {route === 'preview' && (
          <PreviewView
            customization={customization}
            onChangeCustomization={setCustomization}
            onSelectIcon={(icon) => setSelectedIcon(icon)}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'pricing' && (
          <PricingView
            subscription={subscription}
            tierCounts={tierCounts}
            onNavigate={handleNavigate}
            onOpenSubscribe={(reason, cycle) => handleOpenSubscribe(reason, cycle, 'subscribe')}
            onDowngrade={handleDowngradeFree}
          />
        )}

        {route === 'docs' && (
          <DocsView
            customization={customization}
            integrationFormat={integrationFormat}
            onChangeIntegrationFormat={setIntegrationFormat}
            onNavigate={handleNavigate}
            onNotify={notify}
            targetPage={docTarget}
            onActivePageChange={setActiveDocPage}
          />
        )}

        {route === 'blog' && (
          <BlogView
            selectedPostId={selectedBlogPostId}
            onSelectPost={setSelectedBlogPostId}
            onNavigate={handleNavigate}
            onOpenDocPage={handleOpenDocPage}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenDonate={() => setDonateOpen(true)} />

      <IconDetailDrawer
        icon={selectedIcon}
        customization={customization}
        integrationFormat={integrationFormat}
        onChangeIntegrationFormat={setIntegrationFormat}
        userRole={subscription.role}
        onRequireSubscribe={(reason) => handleOpenSubscribe(reason)}
        onChangeCustomization={setCustomization}
        onResetCustomization={handleResetAll}
        onClose={() => setSelectedIcon(null)}
        onSelectIcon={(icon) => setSelectedIcon(icon)}
        onSelectCategory={handleBrowseCategory}
        onNotify={notify}
      />

      <SubscribeDialog
        open={subscribeModal.open}
        reason={subscribeModal.reason}
        initialCycle={subscribeModal.cycle}
        initialMode={subscribeModal.mode}
        subscription={subscription}
        tierCounts={tierCounts}
        onClose={() => setSubscribeModal({ open: false, reason: null })}
        onSubscribe={handleSubscribePro}
        onActivateKey={handleActivateKey}
        onDowngrade={handleDowngradeFree}
      />

      <DonateDialog
        open={donateOpen}
        onClose={() => setDonateOpen(false)}
        onSuccess={(amount) => notify('Thank you for sponsoring!', `$${amount} pledge recorded`, 'info')}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}
