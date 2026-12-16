import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ICONS } from '../data/icons';
import {
  AppRoute,
  CornerFamily,
  IconCustomization,
  IconDefinition,
  IconStyle,
} from '../types/icon';
import {
  USE_CASE_MEDIUMS,
  UseCaseMedium,
  isMediumVisible,
} from '../utils/useCaseShowcase';
import { IconGlyph } from './IconGlyph';
import { Button } from './ui/Button';
import { ApparelShowcase } from './usecase/ApparelShowcase';
import { PackagingShowcase } from './usecase/PackagingShowcase';
import { PrintShowcase } from './usecase/PrintShowcase';

interface PreviewViewProps {
  customization: IconCustomization;
  onChangeCustomization: (next: IconCustomization) => void;
  onSelectIcon: (icon: IconDefinition) => void;
  onNavigate: (route: AppRoute) => void;
}

const CORNERS: { id: CornerFamily; label: string }[] = [
  { id: 'rounded', label: 'Rounded' },
  { id: 'standard', label: 'Standard' },
  { id: 'sharp', label: 'Sharp' },
];

const STYLES: { id: IconStyle; label: string }[] = [
  { id: 'stroke', label: 'Stroke' },
  { id: 'light', label: 'Light' },
  { id: 'solid', label: 'Solid' },
  { id: 'duotone', label: 'Duotone' },
  { id: 'twotone', label: 'Twotone' },
  { id: 'bulk', label: 'Bulk' },
  { id: 'color', label: 'Color' },
];

export const PreviewView: React.FC<PreviewViewProps> = ({
  customization,
  onChangeCustomization,
  onSelectIcon,
  onNavigate,
}) => {
  const [previewSize, setPreviewSize] = useState<number>(18);
  const [activeNavItem, setActiveNavItem] = useState<string>('layout-grid');
  const [selectedMedium, setSelectedMedium] = useState<UseCaseMedium>('all');

  const byName = useMemo(() => new Map(ICONS.map((icon) => [icon.name, icon])), []);
  const getIcon = (name: string): IconDefinition => byName.get(name) ?? ICONS[0];

  const renderGlyph = (name: string, sizeOverride?: number) => (
    <IconGlyph
      icon={getIcon(name)}
      styleType={customization.style}
      corner={customization.corner}
      size={sizeOverride ?? previewSize}
      strokeWidth={customization.strokeWidth}
      color={customization.color}
    />
  );

  const sidebarItems = [
    { icon: 'layout-grid', label: 'Dashboard' },
    { icon: 'folder-open', label: 'Projects' },
    { icon: 'terminal', label: 'Deployments' },
    { icon: 'credit-card', label: 'Billing' },
    { icon: 'shield-check', label: 'Security' },
    { icon: 'settings', label: 'Settings' },
  ];

  const kpiCards = [
    { icon: 'trending-up', label: 'Monthly Volume', value: '$48,290', delta: '+14.2%' },
    { icon: 'users', label: 'Active Seats', value: '1,284', delta: '+6.8%' },
    { icon: 'shield-check', label: 'Verified Keys', value: '99.94%', delta: 'Healthy' },
  ];

  const toolbarActions = [
    { icon: 'plus', label: 'New' },
    { icon: 'copy', label: 'Duplicate' },
    { icon: 'download', label: 'Export' },
    { icon: 'upload', label: 'Upload' },
    { icon: 'filter', label: 'Filter' },
    { icon: 'sliders', label: 'Tune' },
  ];

  const activityRows = [
    { icon: 'git-pull-request', title: 'Merged PR #418 into main', meta: 'Developer · 4m ago' },
    { icon: 'bell', title: 'Workspace webhook verified', meta: 'Communication · 18m ago' },
    { icon: 'lock', title: 'Hardware key rotated', meta: 'Security · 1h ago' },
    { icon: 'file-code', title: 'Generated 11 framework tokens', meta: 'Files · 3h ago' },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 py-8 space-y-8">
      {/* Header & Live Style Bar */}
      <div className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--fg)] text-balance">
              Use Cases Across Mediums
            </h1>
            <p className="font-sans text-[15px] font-normal text-[var(--fg-secondary)] max-w-2xl">
              Preview how corner geometry, stroke weight, and icon styles perform across apparel, print layouts, physical packaging, and digital product UI. Click any icon to inspect.
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={() => onNavigate('explorer')}>
            <span>Open Explorer</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Button>
        </div>

        {/* Medium Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter use cases by medium"
          className="inline-flex flex-wrap items-center rounded-[20px] sm:rounded-full bg-[var(--surface-secondary)] p-1 gap-0.5"
        >
          {USE_CASE_MEDIUMS.map((medium) => {
            const active = selectedMedium === medium.id;
            return (
              <button
                key={medium.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedMedium(medium.id)}
                className={`px-3.5 py-1.5 text-[13px] rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                    : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                }`}
              >
                {medium.label}
              </button>
            );
          })}
        </div>

        {/* Live Preview Controls */}
        <div className="rounded-[24px] bg-[var(--surface)] p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-full bg-[var(--surface-secondary)] p-1 gap-0.5">
              {CORNERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onChangeCustomization({ ...customization, corner: c.id })}
                  className={`px-3.5 py-1.5 text-[13px] rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    customization.corner === c.id
                      ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                      : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="inline-flex flex-wrap items-center rounded-full bg-[var(--surface-secondary)] p-1 gap-0.5">
              {STYLES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onChangeCustomization({ ...customization, style: st.id })}
                  className={`px-3.5 py-1.5 text-[13px] rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    customization.style === st.id
                      ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                      : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="inline-flex items-center rounded-full bg-[var(--surface-secondary)] p-1 gap-0.5">
            {[16, 18, 20, 24].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setPreviewSize(sz)}
                className={`px-3 py-1.5 text-[13px] font-mono rounded-full tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  previewSize === sz
                    ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                    : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                }`}
              >
                {sz}px
              </button>
            ))}
          </div>
        </div>
      </div>

      {isMediumVisible(selectedMedium, 'apparel') && (
        <ApparelShowcase
          customization={customization}
          previewSize={previewSize}
          getIcon={getIcon}
          onSelectIcon={onSelectIcon}
        />
      )}

      {isMediumVisible(selectedMedium, 'print') && (
        <PrintShowcase
          customization={customization}
          getIcon={getIcon}
          onSelectIcon={onSelectIcon}
        />
      )}

      {isMediumVisible(selectedMedium, 'packaging') && (
        <PackagingShowcase
          customization={customization}
          previewSize={previewSize}
          getIcon={getIcon}
          onSelectIcon={onSelectIcon}
        />
      )}

      {isMediumVisible(selectedMedium, 'product') && (
        <section aria-labelledby="usecase-product-heading" className="space-y-4">
          <div className="space-y-1">
            <h2
              id="usecase-product-heading"
              className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]"
            >
              04. Digital Product UI
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-normal text-[var(--fg-secondary)]">
              <span>SaaS Dashboards</span>
              <span aria-hidden="true">·</span>
              <span>Navigation &amp; Toolbars</span>
              <span aria-hidden="true">·</span>
              <span>Fintech Cards</span>
            </div>
          </div>

          {/* Realistic App Shell Preview */}
          <div className="rounded-[24px] bg-[var(--surface)] shadow-sm overflow-hidden">
            {/* Mock Browser / App Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--surface-elevated)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectIcon(getIcon('command'))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg)] hover:bg-[var(--border)]/70 cursor-pointer transition-colors"
              title="Inspect command icon"
            >
              {renderGlyph('command')}
            </button>
            <span className="text-[15px] font-semibold text-[var(--fg)]">Studio Workspace</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectIcon(getIcon('search'))}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-secondary)] px-3.5 py-1.5 text-[13px] font-normal text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--border)]/70 cursor-pointer transition-colors"
            >
              {renderGlyph('search', 14)}
              <span>Search workspace...</span>
              <kbd className="font-mono text-xs font-medium text-[var(--fg-muted)]">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() => onSelectIcon(getIcon('bell'))}
              aria-label="Inspect bell icon"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg)] hover:bg-[var(--border)]/70 cursor-pointer transition-colors"
            >
              {renderGlyph('bell', 16)}
            </button>

            <button
              type="button"
              onClick={() => onSelectIcon(getIcon('user'))}
              aria-label="Inspect user icon"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg)] hover:bg-[var(--border)]/70 cursor-pointer transition-colors"
            >
              {renderGlyph('user', 16)}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Mock Sidebar */}
          <aside className="lg:col-span-3 bg-[var(--surface-elevated)]/70 p-3.5 space-y-1">
            <div className="px-3.5 py-1 text-xs font-semibold text-[var(--fg-secondary)]">
              Navigation
            </div>
            {sidebarItems.map((item) => {
              const active = activeNavItem === item.icon;
              return (
                <button
                  key={item.icon}
                  type="button"
                  onClick={() => {
                    setActiveNavItem(item.icon);
                    onSelectIcon(getIcon(item.icon));
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-[13px] cursor-pointer transition-colors ${
                    active
                      ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                      : 'font-medium text-[var(--fg-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--fg)]'
                  }`}
                >
                  <span className="text-[var(--fg)] shrink-0">{renderGlyph(item.icon)}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Mock Main Content */}
          <div className="lg:col-span-9 p-5 sm:p-6 space-y-6">
            {/* Action Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {toolbarActions.map((act) => (
                  <button
                    key={act.icon}
                    type="button"
                    onClick={() => onSelectIcon(getIcon(act.icon))}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-secondary)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--border)]/70 cursor-pointer transition-colors"
                  >
                    {renderGlyph(act.icon, 15)}
                    <span>{act.label}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectIcon(getIcon('trash'))}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--danger-soft)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--danger)] hover:opacity-85 cursor-pointer transition-opacity"
              >
                {renderGlyph('trash', 15)}
                <span>Archive</span>
              </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {kpiCards.map((kpi) => (
                <button
                  key={kpi.label}
                  type="button"
                  onClick={() => onSelectIcon(getIcon(kpi.icon))}
                  className="text-left rounded-[20px] bg-[var(--surface-elevated)] p-4 hover:bg-[var(--surface-secondary)]/70 cursor-pointer transition-colors space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium text-[var(--fg-secondary)]">{kpi.label}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">
                      {renderGlyph(kpi.icon)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 tabular-nums">
                    <span className="text-2xl font-semibold text-[var(--fg)]">{kpi.value}</span>
                    <span className="text-[13px] font-mono font-normal text-[var(--fg-secondary)]">{kpi.delta}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom Split: Activity Feed + Quick Card */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 rounded-[20px] bg-[var(--surface-elevated)] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--fg)]">Recent Activity</span>
                  <span className="text-xs font-mono font-normal text-[var(--fg-secondary)]">Live</span>
                </div>
                <div className="space-y-1">
                  {activityRows.map((row) => (
                    <button
                      key={row.icon}
                      type="button"
                      onClick={() => onSelectIcon(getIcon(row.icon))}
                      className="flex w-full items-center gap-3 rounded-[14px] px-2 py-2 text-left hover:bg-[var(--surface-secondary)]/60 cursor-pointer transition-colors"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">
                        {renderGlyph(row.icon, 16)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-medium text-[var(--fg)] truncate">
                          {row.title}
                        </span>
                        <span className="block text-xs font-normal text-[var(--fg-secondary)]">
                          {row.meta}
                        </span>
                      </span>
                      <span className="text-[var(--fg-secondary)]">{renderGlyph('chevron-right', 14)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 rounded-[20px] bg-[var(--surface-elevated)] p-4 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => onSelectIcon(getIcon('wallet'))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg)] cursor-pointer"
                  >
                    {renderGlyph('wallet', 20)}
                  </button>
                  <h2 className="text-[15px] font-semibold text-[var(--fg)]">Payment &amp; Security Ready</h2>
                  <p className="text-[13px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                    Consistent stroke alignment keeps dense fintech cards, modals, and toolbars readable at every density.
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectIcon(getIcon('check-circle'))}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--surface-secondary)] py-2 text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--border)]/70 cursor-pointer transition-colors"
                  >
                    {renderGlyph('check-circle', 15)}
                    <span>Approve</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectIcon(getIcon('external-link'))}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--surface-secondary)] px-3.5 py-2 text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--border)]/70 cursor-pointer transition-colors"
                  >
                    {renderGlyph('external-link', 15)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        </section>
      )}
    </div>
  );
};
