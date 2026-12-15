import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CreditCard,
  Folder,
  Layers,
  LayoutGrid,
  Mail,
  MousePointerClick,
  Pencil,
  Play,
  Shield,
  SlidersHorizontal,
  Sun,
  Terminal,
} from 'lucide-react';
import { ICON_CATEGORIES, ICONS } from '../data/icons';
import {
  GridColumns,
  IconCategory,
  IconCustomization,
  IconDefinition,
  IntegrationFormat,
  TierFilter,
  UserRole,
} from '../types/icon';
import { filterAndSortIcons, getCategoryCounts, getTierCounts, paginateIcons } from '../utils/iconFilter';
import { DrawStroke, rankIconsBySketch } from '../utils/shapeMatcher';
import { CustomizePanel } from './CustomizePanel';
import { DrawSearchPanel } from './DrawSearchPanel';
import { IconCard } from './IconCard';
import { TierFilterBar } from './TierFilterBar';
import { Button } from './ui/Button';
import { EmptyState } from './ui/EmptyState';
import { SearchInput } from './ui/Input';
import { Pagination } from './ui/Pagination';

interface ExplorerViewProps {
  query: string;
  onQueryChange: (q: string) => void;
  selectedCategory: IconCategory | 'All';
  onSelectCategory: (cat: IconCategory | 'All') => void;
  tierFilter: TierFilter;
  onChangeTierFilter: (tier: TierFilter) => void;
  userRole: UserRole;
  onRequireSubscribe: (reason?: string) => void;
  customization: IconCustomization;
  onChangeCustomization: (next: IconCustomization) => void;
  onResetCustomization: () => void;
  integrationFormat: IntegrationFormat;
  gridColumns: GridColumns;
  onChangeGridColumns: (cols: GridColumns) => void;
  selectedIcon: IconDefinition | null;
  onSelectIcon: (icon: IconDefinition) => void;
  onNotify: (message: string, detail?: string) => void;
}

const CATEGORY_ICONS: Record<IconCategory, React.ReactNode> = {
  Arrows: <ArrowUpRight size={14} aria-hidden="true" />,
  Interface: <MousePointerClick size={14} aria-hidden="true" />,
  Files: <Folder size={14} aria-hidden="true" />,
  Communication: <Mail size={14} aria-hidden="true" />,
  Developer: <Terminal size={14} aria-hidden="true" />,
  Media: <Play size={14} aria-hidden="true" />,
  Security: <Shield size={14} aria-hidden="true" />,
  Commerce: <CreditCard size={14} aria-hidden="true" />,
  Layout: <LayoutGrid size={14} aria-hidden="true" />,
  Weather: <Sun size={14} aria-hidden="true" />,
};

export const ExplorerView: React.FC<ExplorerViewProps> = ({
  query,
  onQueryChange,
  selectedCategory,
  onSelectCategory,
  tierFilter,
  onChangeTierFilter,
  userRole,
  onRequireSubscribe,
  customization,
  onChangeCustomization,
  onResetCustomization,
  integrationFormat,
  gridColumns,
  onChangeGridColumns,
  selectedIcon,
  onSelectIcon,
  onNotify,
}) => {
  const [page, setPage] = useState(1);
  const [showMobileCustomize, setShowMobileCustomize] = useState(false);
  const [drawMode, setDrawMode] = useState(false);
  const [drawStrokes, setDrawStrokes] = useState<DrawStroke[]>([]);

  const categoryCounts = useMemo(() => getCategoryCounts(ICONS), []);
  const tierCounts = useMemo(() => getTierCounts(ICONS), []);

  const filteredIcons = useMemo(() => {
    const base = filterAndSortIcons(ICONS, {
      query,
      category: selectedCategory,
      sortBy: 'a-z',
      tier: tierFilter,
    });
    if (drawMode && drawStrokes.length > 0) {
      return rankIconsBySketch(base, drawStrokes);
    }
    return base;
  }, [query, selectedCategory, tierFilter, drawMode, drawStrokes]);

  const pageSize =
    gridColumns === 6 ? 48 : gridColumns === 8 ? 64 : gridColumns === 10 ? 80 : 96;

  useEffect(() => {
    setPage(1);
  }, [query, selectedCategory, gridColumns, tierFilter, drawMode, drawStrokes]);

  const pagination = useMemo(
    () => paginateIcons(filteredIcons, page, pageSize),
    [filteredIcons, page, pageSize],
  );

  const gridClasses =
    gridColumns === 6
      ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5'
      : gridColumns === 8
      ? 'grid-cols-4 sm:grid-cols-6 lg:grid-cols-6 xl:grid-cols-8 gap-2'
      : gridColumns === 10
      ? 'grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-1.5'
      : 'grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-12 gap-1.5';

  const handleResetFilters = () => {
    onQueryChange('');
    onSelectCategory('All');
    onChangeTierFilter('all');
    setDrawStrokes([]);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 py-6 lg:py-8">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Sidebar: Categories */}
        <aside aria-label="Category filters" className="hidden lg:block w-[256px] shrink-0">
          <div className="sticky top-[92px] space-y-2">
            <h2 className="px-3.5 text-xs font-semibold text-[var(--fg)]">Categories</h2>
            <nav aria-label="Category filters" className="space-y-1">
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                aria-current={selectedCategory === 'All' ? 'true' : undefined}
                className={`relative flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  selectedCategory === 'All'
                    ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                    : 'font-medium text-[var(--fg-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--fg)]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="shrink-0 opacity-85">
                    <Layers size={15} aria-hidden="true" />
                  </span>
                  <span className="truncate">All Icons</span>
                </span>
                <span className="font-mono text-xs font-normal tabular-nums opacity-90">{categoryCounts.All}</span>
              </button>

              {ICON_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    aria-current={active ? 'true' : undefined}
                    className={`relative flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      active
                        ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                        : 'font-medium text-[var(--fg-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="shrink-0 opacity-85">{CATEGORY_ICONS[cat.id]}</span>
                      <span className="truncate">{cat.label}</span>
                    </span>
                    <span className="font-mono text-xs font-normal tabular-nums opacity-90">
                      {categoryCounts[cat.id] ?? 0}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Explorer Column */}
        <div className="flex-1 min-w-0">
          <h1 className="sr-only">Icon Explorer</h1>
          <div className="space-y-4">
            {/* Search, Draw & Tier Filter (All / Free / PRO) Toolbar */}
          <div className="space-y-4">
            <div className="flex flex-col xl:flex-row items-stretch xl:items-center gap-2.5">
              <div className="flex flex-1 min-w-0 items-center gap-2">
                <SearchInput
                  value={query}
                  onChange={onQueryChange}
                  placeholder={drawMode ? 'Narrow the matches by name' : 'Search icons by name or tag…'}
                  className="flex-1 min-w-0"
                />
                <Button
                  variant={drawMode ? 'primary' : 'outline'}
                  size="md"
                  aria-pressed={drawMode}
                  onClick={() => setDrawMode((prev) => !prev)}
                  className="h-10 px-4 shrink-0"
                >
                  <Pencil size={15} aria-hidden="true" />
                  <span>Draw</span>
                </Button>
              </div>

              <div className="flex items-center justify-between xl:justify-end gap-2 shrink-0">
                <TierFilterBar
                  value={tierFilter}
                  onChange={onChangeTierFilter}
                  counts={tierCounts}
                />

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowMobileCustomize((prev) => !prev)}
                  aria-expanded={showMobileCustomize}
                  className="lg:hidden h-10"
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                  <span>Customize</span>
                </Button>
              </div>
            </div>

            {/* Expandable Draw-to-find Sketch Panel */}
            {drawMode && (
              <DrawSearchPanel
                strokes={drawStrokes}
                onChangeStrokes={setDrawStrokes}
              />
            )}

            {/* Mobile / Tablet Expandable Customize Panel */}
            {showMobileCustomize && (
              <div className="lg:hidden">
                <CustomizePanel
                  idPrefix="mobile"
                  customization={customization}
                  userRole={userRole}
                  onChangeCustomization={onChangeCustomization}
                  onReset={onResetCustomization}
                  gridColumns={gridColumns}
                  onChangeGridColumns={onChangeGridColumns}
                  compact
                />
              </div>
            )}

            {/* Mobile / Tablet Horizontal Category Strip */}
            <div
              aria-label="Category filter strip"
              className="flex lg:hidden items-center gap-1.5 overflow-x-auto pb-1"
            >
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedCategory === 'All'
                    ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                    : 'bg-[var(--surface-secondary)] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--border)]/70'
                }`}
              >
                <span>All</span>
                <span className="font-mono text-xs font-normal tabular-nums">{categoryCounts.All}</span>
              </button>
              {ICON_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                        : 'bg-[var(--surface-secondary)] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--border)]/70'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="font-mono text-xs font-normal tabular-nums">{categoryCounts[cat.id] ?? 0}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Icon Grid */}
          {pagination.totalItems === 0 ? (
            <EmptyState
              title="No matching icons found"
              description={`No icons matched "${query}"${
                selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''
              }. Try a broader keyword or reset your filters.`}
              actionLabel="Reset filters"
              onAction={handleResetFilters}
            />
          ) : (
            <>
              <div data-testid="icon-grid" className={`grid ${gridClasses}`}>
                {pagination.items.map((icon) => (
                  <IconCard
                    key={icon.name}
                    icon={icon}
                    customization={customization}
                    integrationFormat={integrationFormat}
                    gridColumns={gridColumns}
                    userRole={userRole}
                    selected={selectedIcon?.name === icon.name}
                    onSelect={onSelectIcon}
                    onRequireSubscribe={(reason) => onRequireSubscribe(reason)}
                    onCopied={(_copied, filename, formatLabel) =>
                      onNotify(
                        `Copied ${formatLabel} to clipboard`,
                        `${filename} (${customization.corner} / ${customization.style})`,
                      )
                    }
                  />
                ))}
              </div>

              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                totalItems={pagination.totalItems}
                startIndex={pagination.startIndex}
                endIndex={pagination.endIndex}
                onPageChange={(nextPage) => {
                  setPage(nextPage);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </>
          )}
          </div>
        </div>

        {/* Right Sidebar: Customize Panel */}
        <aside aria-label="Customize icons" className="hidden lg:block w-[276px] shrink-0">
          <div className="sticky top-[92px]">
            <CustomizePanel
              idPrefix="sidebar"
              customization={customization}
              userRole={userRole}
              onChangeCustomization={onChangeCustomization}
              onReset={onResetCustomization}
              gridColumns={gridColumns}
              onChangeGridColumns={onChangeGridColumns}
              compact
            />
          </div>
        </aside>
      </div>
    </div>
  );
};
