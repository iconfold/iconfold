import React, { useEffect, useMemo, useState } from 'react';
import {
  AlignLeft,
  ArrowLeft,
  ArrowRight,
  Code2,
  Grid,
  Palette,
  Search,
  SquareTerminal,
} from 'lucide-react';
import { ICONS } from '../data/icons';
import { AppRoute, IconCustomization, IntegrationFormat } from '../types/icon';
import {
  generateDataUri,
  generateIntegrationCode,
  generateSvgMarkup,
  INTEGRATION_FORMATS,
} from '../utils/codeGenerator';
import { FormatIntegrationBar } from './FormatIntegrationBar';
import { CustomizationDocsPages } from './docs/CustomizationDocsPages';
import { DocCallout } from './docs/DocCallout';
import { FoundationsDocsPages } from './docs/FoundationsDocsPages';
import {
  CLI_CONFIG_JSON,
  DOC_GROUPS,
  DOC_PAGES,
  DocPageId,
  getCliAddCommand,
  getCliInitCommand,
  getInstallCommand,
  MCP_CONFIG_JSON,
  MCP_TOOL_CALL_EXAMPLE,
  MCP_VSCODE_JSON,
  PackageManager,
} from './docs/docsData';
import { Breadcrumbs } from './ui/Breadcrumbs';
import { CodeBlock } from './ui/CodeBlock';
import { SegmentedControl } from './ui/SegmentedControl';

interface DocsViewProps {
  customization: IconCustomization;
  integrationFormat: IntegrationFormat;
  onChangeIntegrationFormat: (format: IntegrationFormat) => void;
  onNavigate: (route: AppRoute) => void;
  onNotify: (message: string, detail?: string) => void;
  targetPage?: { id: DocPageId; nonce: number } | null;
  onActivePageChange?: (pageId: DocPageId) => void;
}

export const DocsView: React.FC<DocsViewProps> = ({
  customization,
  integrationFormat,
  onChangeIntegrationFormat,
  onNavigate,
  onNotify,
  targetPage,
  onActivePageChange,
}) => {
  const [activePage, setActivePage] = useState<DocPageId>(targetPage?.id ?? 'introduction');
  const [docSearch, setDocSearch] = useState('');
  const [pkgManager, setPkgManager] = useState<PackageManager>('npm');
  const [webMode, setWebMode] = useState<'svg' | 'html'>('svg');
  const [reactTs, setReactTs] = useState(true);
  const [mcpClient, setMcpClient] = useState<'claude-cursor' | 'vscode'>('claude-cursor');
  const [activeSubsection, setActiveSubsection] = useState<string>('');

  const sampleIcon = useMemo(
    () => ICONS.find((i) => i.name === 'terminal') ?? ICONS[0],
    [],
  );

  const pageIndex = DOC_PAGES.findIndex((p) => p.id === activePage);
  const currentPage = DOC_PAGES[pageIndex] ?? DOC_PAGES[0];
  const prevPage = pageIndex > 0 ? DOC_PAGES[pageIndex - 1] : null;
  const nextPage = pageIndex < DOC_PAGES.length - 1 ? DOC_PAGES[pageIndex + 1] : null;

  useEffect(() => {
    if (targetPage) {
      setActivePage(targetPage.id);
      const meta = DOC_PAGES.find((p) => p.id === targetPage.id);
      if (meta?.formatTarget) {
        onChangeIntegrationFormat(meta.formatTarget);
      }
    }
  }, [targetPage, onChangeIntegrationFormat]);

  useEffect(() => {
    onActivePageChange?.(activePage);
  }, [activePage, onActivePageChange]);

  useEffect(() => {
    setActiveSubsection(currentPage.subsections[0]?.id ?? '');
  }, [currentPage]);

  const filteredPages = useMemo(() => {
    const q = docSearch.trim().toLowerCase();
    if (!q) return DOC_PAGES;
    return DOC_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.group.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.includes(q)),
    );
  }, [docSearch]);

  const activeFormatMeta =
    INTEGRATION_FORMATS.find((f) => f.id === integrationFormat) ?? INTEGRATION_FORMATS[0];
  const installCmd = getInstallCommand(integrationFormat, pkgManager);

  const svgMarkup = useMemo(
    () => generateSvgMarkup(sampleIcon, customization),
    [sampleIcon, customization],
  );

  const activeSnippet = useMemo(
    () =>
      generateIntegrationCode(sampleIcon, customization, integrationFormat, {
        webMode,
        reactTs,
      }),
    [sampleIcon, customization, integrationFormat, webMode, reactTs],
  );

  const webHtmlSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'web', { webMode: 'html' }),
    [sampleIcon, customization],
  );
  const reactSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'react', { reactTs }),
    [sampleIcon, customization, reactTs],
  );
  const preactSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'preact'),
    [sampleIcon, customization],
  );
  const reactNativeSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'react-native'),
    [sampleIcon, customization],
  );
  const vueSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'vue'),
    [sampleIcon, customization],
  );
  const svelteSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'svelte'),
    [sampleIcon, customization],
  );
  const astroSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'astro'),
    [sampleIcon, customization],
  );
  const honoSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'hono'),
    [sampleIcon, customization],
  );
  const flutterSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'flutter'),
    [sampleIcon, customization],
  );
  const angularSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'angular'),
    [sampleIcon, customization],
  );
  const staticSnippet = useMemo(
    () => generateIntegrationCode(sampleIcon, customization, 'static'),
    [sampleIcon, customization],
  );

  const selectPage = (id: DocPageId) => {
    setActivePage(id);
    const meta = DOC_PAGES.find((p) => p.id === id);
    if (meta?.formatTarget) {
      onChangeIntegrationFormat(meta.formatTarget);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSub = (subId: string) => {
    setActiveSubsection(subId);
    const el = document.getElementById(`doc-sub-${subId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderPkgManagerToggle = (showForFlutter = false) => {
    if (!showForFlutter && integrationFormat === 'flutter') return null;
    return (
      <SegmentedControl<PackageManager>
        ariaLabel="Package manager"
        size="sm"
        value={pkgManager}
        onChange={setPkgManager}
        options={[
          { value: 'npm', label: 'npm' },
          { value: 'pnpm', label: 'pnpm' },
          { value: 'yarn', label: 'yarn' },
          { value: 'bun', label: 'bun' },
        ]}
      />
    );
  };

  const isCustomizationPage =
    activePage === 'custom-styles' ||
    activePage === 'custom-corners' ||
    activePage === 'custom-dimensions' ||
    activePage === 'custom-colors';

  const isFoundationsPage =
    activePage === 'foundations-grid' ||
    activePage === 'foundations-accessibility' ||
    activePage === 'foundations-tokens' ||
    activePage === 'foundations-api';

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 py-6 lg:py-8">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
        {/* Left Sidebar */}
        <aside aria-label="Documentation navigation" className="hidden lg:block w-[256px] shrink-0">
          <div className="sticky top-[92px] space-y-5 max-h-[calc(100vh-108px)] overflow-y-auto pr-2">
            {/* Docs Filter */}
            <div className="relative">
              <Search
                size={14}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]"
              />
              <input
                type="search"
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                placeholder="Filter docs…"
                aria-label="Filter documentation topics"
                className="h-10 w-full rounded-full bg-[var(--surface-secondary)] pl-9 pr-3 text-[13px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
              />
            </div>

            {DOC_GROUPS.map((group) => {
              const items = filteredPages.filter((p) => p.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="space-y-1.5">
                  <h2 className="px-3.5 text-xs font-semibold text-[var(--fg)]">{group}</h2>
                  <nav className="space-y-0.5">
                    {items.map((page) => {
                      const active = activePage === page.id;
                      return (
                        <button
                          key={page.id}
                          type="button"
                          onClick={() => selectPage(page.id)}
                          aria-current={active ? 'page' : undefined}
                          className={`relative flex w-full items-center gap-2 rounded-full px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                            active
                              ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                              : 'font-medium text-[var(--fg-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--fg)]'
                          }`}
                        >
                          <span className="shrink-0 opacity-85">{page.icon}</span>
                          <span className="truncate">{page.title}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              );
            })}

            {filteredPages.length === 0 && (
              <p className="px-3.5 text-[13px] font-normal text-[var(--fg-muted)]">
                No topics match "{docSearch}".
              </p>
            )}
          </div>
        </aside>

        {/* Main Article Column */}
        <article className="flex-1 min-w-0 max-w-[780px] space-y-8 pb-16">
          {/* Mobile Doc Page Selector */}
          <div className="lg:hidden">
            <label htmlFor="mobile-doc-select" className="sr-only">
              Documentation page
            </label>
            <select
              id="mobile-doc-select"
              value={activePage}
              onChange={(e) => selectPage(e.target.value as DocPageId)}
              className="h-10 w-full rounded-full bg-[var(--surface-secondary)] px-4 text-[13px] font-medium text-[var(--fg)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
            >
              {DOC_GROUPS.map((group) => (
                <optgroup key={group} label={group}>
                  {DOC_PAGES.filter((p) => p.group === group).map((page) => (
                    <option key={page.id} value={page.id}>
                      {page.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Page Header */}
          <header className="pb-2 space-y-2.5">
            <Breadcrumbs
              items={[
                { label: 'Icons', onClick: () => onNavigate('explorer') },
                { label: 'Docs', onClick: () => selectPage('introduction') },
                { label: currentPage.group },
                { label: currentPage.title },
              ]}
            />
            <div className="pt-1 text-[13px] font-semibold text-[var(--fg-secondary)]">
              {currentPage.group}
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--fg)]">
              {currentPage.title}
            </h1>
            <p className="font-sans text-base font-normal leading-relaxed text-[var(--fg-secondary)]">
              {currentPage.description}
            </p>
          </header>

          {/* 1. INTRODUCTION */}
          {activePage === 'introduction' && (
            <div className="space-y-8">
              <section id="doc-sub-overview" className="scroll-mt-24 space-y-4">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Core architecture
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Every icon in Master Icon Library is engineered on a unified{' '}
                  <code className="font-mono text-[13px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">
                    24 × 24
                  </code>{' '}
                  pixel viewBox with a 2px live-area margin. Documentation is organized into four core sections:{' '}
                  <span className="font-medium text-[var(--fg)]">Format</span> (Web, React, Preact, React Native, Vue, Svelte, Astro, Hono, Flutter, Angular, Static),{' '}
                  <span className="font-medium text-[var(--fg)]">Integration</span> (CLI &amp; MCP),{' '}
                  <span className="font-medium text-[var(--fg)]">Customization</span> (Styles, Corners, Dimensions &amp; Colors), and{' '}
                  <span className="font-medium text-[var(--fg)]">Foundations</span> (Optical Grid, Accessibility, Tokens &amp; API).
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-[20px] bg-[var(--surface)] p-4">
                    <div className="font-mono text-[15px] font-semibold text-[var(--fg)] tabular-nums">
                      7 Formats
                    </div>
                    <div className="mt-1 text-[13px] font-normal text-[var(--fg-secondary)]">
                      Dedicated guides for Web, React, RN, Vue, Svelte, Flutter &amp; Angular
                    </div>
                  </div>
                  <div className="rounded-[20px] bg-[var(--surface)] p-4">
                    <div className="font-mono text-[15px] font-semibold text-[var(--fg)] tabular-nums">
                      CLI &amp; MCP
                    </div>
                    <div className="mt-1 text-[13px] font-normal text-[var(--fg-secondary)]">
                      Automated terminal scaffolding &amp; AI assistant integration
                    </div>
                  </div>
                  <div className="rounded-[20px] bg-[var(--surface)] p-4">
                    <div className="font-mono text-[15px] font-semibold text-[var(--fg)]">
                      7 Styles × 3 Corners
                    </div>
                    <div className="mt-1 text-[13px] font-normal text-[var(--fg-secondary)]">
                      21 visual treatments paired with WCAG &amp; design tokens
                    </div>
                  </div>
                </div>

                <DocCallout variant="tip" title="Structured by workflow">
                  Pick a <span className="font-medium text-[var(--fg)]">Format</span> page for framework component syntax, an <span className="font-medium text-[var(--fg)]">Integration</span> page for CLI/MCP tooling, a <span className="font-medium text-[var(--fg)]">Customization</span> page to tune visual styling, or a <span className="font-medium text-[var(--fg)]">Foundations</span> page for grid, accessibility, and API contracts.
                </DocCallout>
              </section>

              <section id="doc-sub-tiers" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Free &amp; PRO tiers
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Core icons in <span className="font-medium text-[var(--fg)]">Rounded · Stroke</span> and <span className="font-medium text-[var(--fg)]">Rounded · Light</span> are free to copy, download, and use commercially. Icons marked with a PRO indicator dot unlock full access under PRO.
                </p>
                <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                        <th className="px-4 py-3 font-semibold">Capability</th>
                        <th className="px-4 py-3 font-semibold">Free</th>
                        <th className="px-4 py-3 font-semibold">PRO</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-medium text-[var(--fg)]">Icon catalog</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">44 Free icons</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg)]">All 106 icons (44 Free + 62 PRO)</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-medium text-[var(--fg)]">Corner families</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Rounded</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg)]">Rounded, Standard &amp; Sharp</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-medium text-[var(--fg)]">Styles</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Stroke &amp; Light</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg)]">All 7 styles</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-medium text-[var(--fg)]">CLI &amp; MCP access</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Free icons &amp; styles</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg)]">Full catalog via license token</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="doc-sub-explore-next" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Explore sections
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      id: 'format-react' as DocPageId,
                      title: 'Format: Web to Angular',
                      desc: 'Framework-specific code, props, and runtime guides.',
                      icon: <Code2 size={16} />,
                    },
                    {
                      id: 'integration-cli' as DocPageId,
                      title: 'Integration: CLI & MCP',
                      desc: 'Terminal scaffolding and Model Context Protocol setup.',
                      icon: <SquareTerminal size={16} />,
                    },
                    {
                      id: 'custom-styles' as DocPageId,
                      title: 'Customization',
                      desc: '7 styles, 3 corners, pixel dimensions, and color presets.',
                      icon: <Palette size={16} />,
                    },
                    {
                      id: 'foundations-grid' as DocPageId,
                      title: 'Foundations',
                      desc: '24×24 optical grid, WCAG accessibility, tokens & API.',
                      icon: <Grid size={16} />,
                    },
                  ].map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => selectPage(card.id)}
                      className="group flex flex-col justify-between rounded-[20px] bg-[var(--surface)] p-4 text-left hover:bg-[var(--surface-secondary)]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <div className="flex items-center justify-between gap-2 text-[var(--fg)]">
                        <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                          <span className="text-[var(--fg)]">{card.icon}</span>
                          <span>{card.title}</span>
                        </span>
                        <ArrowRight
                          size={15}
                          aria-hidden="true"
                          className="text-[var(--fg-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--fg)] transition-transform"
                        />
                      </div>
                      <p className="mt-1.5 text-[13px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                        {card.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* 2. QUICKSTART */}
          {activePage === 'quickstart' && (
            <div className="space-y-8">
              <section id="doc-sub-choose-platform" className="scroll-mt-24 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Target format
                  </h2>
                  {renderPkgManagerToggle()}
                </div>

                <FormatIntegrationBar
                  value={integrationFormat}
                  onChange={onChangeIntegrationFormat}
                />

                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Selected format: <span className="font-semibold text-[var(--fg)]">{activeFormatMeta.label}</span>. Open the dedicated <button type="button" onClick={() => selectPage(`format-${integrationFormat}` as DocPageId)} className="font-medium text-[var(--fg)] underline underline-offset-2 cursor-pointer">{activeFormatMeta.label} guide</button> for complete platform notes.
                </p>
              </section>

              <section id="doc-sub-step-by-step" className="scroll-mt-24 space-y-5 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  3-step setup
                </h2>

                <ol className="relative space-y-6 pl-9">
                  <li className="relative space-y-2.5">
                    <span
                      aria-hidden="true"
                      className="absolute -left-9 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--surface-secondary)] font-mono text-xs font-semibold text-[var(--fg)]"
                    >
                      1
                    </span>
                    <h3 className="text-[15px] font-semibold text-[var(--fg)]">
                      Install the {activeFormatMeta.label} package (or use CLI / MCP)
                    </h3>
                    <CodeBlock
                      code={installCmd}
                      language="bash"
                      filename={integrationFormat === 'flutter' ? 'terminal (flutter)' : `terminal (${pkgManager})`}
                      onCopySuccess={() => onNotify('Copied install command', installCmd)}
                    />
                  </li>

                  <li className="relative space-y-2.5">
                    <span
                      aria-hidden="true"
                      className="absolute -left-9 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--surface-secondary)] font-mono text-xs font-semibold text-[var(--fg)]"
                    >
                      2
                    </span>
                    <h3 className="text-[15px] font-semibold text-[var(--fg)]">
                      Render the generated component
                    </h3>
                    <CodeBlock
                      code={activeSnippet.code}
                      language={activeSnippet.language}
                      filename={activeSnippet.filename}
                      onCopySuccess={() => onNotify(`Copied ${activeFormatMeta.label} snippet`, activeSnippet.filename)}
                      maxHeightClass="max-h-[260px]"
                    />
                  </li>

                  <li className="relative space-y-2">
                    <span
                      aria-hidden="true"
                      className="absolute -left-9 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--surface-secondary)] font-mono text-xs font-semibold text-[var(--fg)]"
                    >
                      3
                    </span>
                    <h3 className="text-[15px] font-semibold text-[var(--fg)]">
                      Automate icon additions with CLI or MCP
                    </h3>
                    <p className="text-sm font-normal leading-relaxed text-[var(--fg-secondary)]">
                      Add multiple icons in one command via the <button type="button" onClick={() => selectPage('integration-cli')} className="font-medium text-[var(--fg)] underline underline-offset-2 cursor-pointer">CLI</button> or let your coding assistant fetch components directly via <button type="button" onClick={() => selectPage('integration-mcp')} className="font-medium text-[var(--fg)] underline underline-offset-2 cursor-pointer">MCP</button>.
                    </p>
                  </li>
                </ol>
              </section>

              <section id="doc-sub-tree-shaking" className="scroll-mt-24 space-y-3 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Tree-shaking &amp; bundle size
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Every icon is authored as an isolated module with <code className="font-mono text-[13px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">"sideEffects": false</code> (~450B gzipped per icon). Bundlers strip unused glyphs automatically when using named ES imports.
                </p>
              </section>
            </div>
          )}

          {/* 3. FORMAT: WEB */}
          {activePage === 'format-web' && (
            <div className="space-y-8">
              <section id="doc-sub-web-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Package &amp; usage
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Install <code className="font-mono text-[13px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">@master-icon/svg</code> for raw SVG assets and sprite helpers, or copy inline SVG/HTML directly from any Explorer modal with zero build dependencies.
                </p>
                <CodeBlock
                  code={getInstallCommand('web', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied install command', getInstallCommand('web', pkgManager))}
                />
              </section>

              <section id="doc-sub-web-output" className="scroll-mt-24 space-y-4 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    SVG vs HTML snippet
                  </h2>
                  <SegmentedControl<'svg' | 'html'>
                    ariaLabel="Web output mode"
                    size="sm"
                    value={webMode}
                    onChange={setWebMode}
                    options={[
                      { value: 'svg', label: 'SVG' },
                      { value: 'html', label: 'HTML' },
                    ]}
                  />
                </div>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  <span className="font-semibold text-[var(--fg)]">SVG</span> outputs a standalone <code className="font-mono text-[13px]">.svg</code> document with <code className="font-mono text-[13px]">xmlns</code> suitable for Figma, static <code className="font-mono text-[13px]">&lt;img&gt;</code> tags, or downloads. <span className="font-semibold text-[var(--fg)]">HTML</span> adds <code className="font-mono text-[13px]">aria-hidden="true"</code> and semantic <code className="font-mono text-[13px]">.icon-{sampleIcon.name}</code> class hooks for inline DOM injection.
                </p>
                <CodeBlock
                  code={webMode === 'svg' ? svgMarkup : webHtmlSnippet.code}
                  language={webMode === 'svg' ? 'svg' : 'html'}
                  filename={webMode === 'svg' ? `${sampleIcon.name}.svg` : webHtmlSnippet.filename}
                  onCopySuccess={() =>
                    onNotify(
                      `Copied ${webMode.toUpperCase()} snippet`,
                      webMode === 'svg' ? `${sampleIcon.name}.svg` : webHtmlSnippet.filename,
                    )
                  }
                />
              </section>

              <section id="doc-sub-web-data-uri" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  CSS mask &amp; Data URI
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Combine CSS <code className="font-mono text-[13px]">mask</code> with an encoded SVG Data URI to colorize icons purely from CSS variables without inline DOM nodes.
                </p>
                <CodeBlock
                  code={`.icon-${sampleIcon.name} {\n  width: ${customization.size}px;\n  height: ${customization.size}px;\n  background-color: currentColor;\n  mask: url("${generateDataUri(svgMarkup)}") no-repeat center / contain;\n}`}
                  language="css"
                  filename="icon-mask.css"
                  onCopySuccess={() => onNotify('Copied CSS Data URI snippet', 'icon-mask.css')}
                />
              </section>
            </div>
          )}

          {/* 4. FORMAT: REACT */}
          {activePage === 'format-react' && (
            <div className="space-y-8">
              <section id="doc-sub-react-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Installation
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <CodeBlock
                  code={getInstallCommand('react', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied React install', getInstallCommand('react', pkgManager))}
                />
              </section>

              <section id="doc-sub-react-component" className="scroll-mt-24 space-y-4 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    TSX / JSX component
                  </h2>
                  <SegmentedControl<'tsx' | 'jsx'>
                    ariaLabel="React syntax"
                    size="sm"
                    value={reactTs ? 'tsx' : 'jsx'}
                    onChange={(v) => setReactTs(v === 'tsx')}
                    options={[
                      { value: 'tsx', label: 'TSX' },
                      { value: 'jsx', label: 'JSX' },
                    ]}
                  />
                </div>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Generated React components bind <code className="font-mono text-[13px]">size</code>, <code className="font-mono text-[13px]">strokeWidth</code>, and <code className="font-mono text-[13px]">color</code> directly to every vector layer while spreading <code className="font-mono text-[13px]">...props</code> onto the root <code className="font-mono text-[13px]">&lt;svg&gt;</code> element.
                </p>
                <CodeBlock
                  code={reactSnippet.code}
                  language={reactSnippet.language}
                  filename={reactSnippet.filename}
                  onCopySuccess={() => onNotify('Copied React component', reactSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-react-props" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  React props &amp; forwarding
                </h2>
                <CodeBlock
                  code={`import { TerminalIcon } from './icons/TerminalIcon';\n\nexport function ActionButton() {\n  return (\n    <button type="button" className="inline-flex items-center gap-2">\n      <TerminalIcon size={18} strokeWidth={1.75} className="text-zinc-800 dark:text-zinc-200" aria-hidden="true" />\n      <span>Open Console</span>\n    </button>\n  );\n}`}
                  language="tsx"
                  filename="ActionButton.tsx"
                  onCopySuccess={() => onNotify('Copied React usage', 'ActionButton.tsx')}
                />
              </section>
            </div>
          )}

          {/* 4B. FORMAT: PREACT */}
          {activePage === 'format-preact' && (
            <div className="space-y-8">
              <section id="doc-sub-preact-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Installation
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <CodeBlock
                  code={getInstallCommand('preact', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied Preact install', getInstallCommand('preact', pkgManager))}
                />
              </section>

              <section id="doc-sub-preact-component" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Preact JSX component
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Components import <code className="font-mono text-[13px]">JSX</code> types directly from <code className="font-mono text-[13px]">preact</code> with zero <code className="font-mono text-[13px]">preact/compat</code> overhead, keeping bundles ultra-lean for Fresh and Vite Preact apps.
                </p>
                <CodeBlock
                  code={preactSnippet.code}
                  language={preactSnippet.language}
                  filename={preactSnippet.filename}
                  onCopySuccess={() => onNotify('Copied Preact component', preactSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-preact-props" className="scroll-mt-24 space-y-3 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  SVGAttributes &amp; signals
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Extending <code className="font-mono text-[13px]">JSX.SVGAttributes&lt;SVGSVGElement&gt;</code> forwards <code className="font-mono text-[13px]">class</code>, <code className="font-mono text-[13px]">className</code>, and Preact Signal props directly onto the root <code className="font-mono text-[13px]">&lt;svg&gt;</code> node.
                </p>
              </section>
            </div>
          )}

          {/* 5. FORMAT: REACT NATIVE */}
          {activePage === 'format-react-native' && (
            <div className="space-y-8">
              <section id="doc-sub-rn-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Native dependencies
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  React Native does not render HTML <code className="font-mono text-[13px]">&lt;svg&gt;</code> tags natively. Install <code className="font-mono text-[13px]">react-native-svg</code> alongside the React Native icon package (or use Expo's <code className="font-mono text-[13px]">npx expo install react-native-svg</code>).
                </p>
                <CodeBlock
                  code={getInstallCommand('react-native', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied React Native install', getInstallCommand('react-native', pkgManager))}
                />
              </section>

              <section id="doc-sub-rn-component" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Native component code
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Vector tags automatically convert to PascalCase <code className="font-mono text-[13px]">Svg</code>, <code className="font-mono text-[13px]">Path</code>, <code className="font-mono text-[13px]">Circle</code>, and <code className="font-mono text-[13px]">Rect</code> components typed with <code className="font-mono text-[13px]">SvgProps</code>.
                </p>
                <CodeBlock
                  code={reactNativeSnippet.code}
                  language={reactNativeSnippet.language}
                  filename={reactNativeSnippet.filename}
                  onCopySuccess={() => onNotify('Copied React Native component', reactNativeSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-rn-notes" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Color &amp; Expo notes
                </h2>
                <DocCallout variant="warning" title="Explicit default color instead of currentColor">
                  Because React Native Views do not cascade CSS <code className="font-mono text-xs">color</code>, generated native components default to <code className="font-mono text-xs">#18181B</code> and accept any theme color string via the <code className="font-mono text-xs">color</code> prop.
                </DocCallout>
              </section>
            </div>
          )}

          {/* 6. FORMAT: VUE */}
          {activePage === 'format-vue' && (
            <div className="space-y-8">
              <section id="doc-sub-vue-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Installation
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <CodeBlock
                  code={getInstallCommand('vue', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied Vue install', getInstallCommand('vue', pkgManager))}
                />
              </section>

              <section id="doc-sub-vue-sfc" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Vue 3 SFC example
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Generated <code className="font-mono text-[13px]">.vue</code> Single File Components use <code className="font-mono text-[13px]">&lt;script setup lang="ts"&gt;</code> with <code className="font-mono text-[13px]">withDefaults(defineProps&lt;...&gt;())</code> for full Nuxt 3 and Volar IDE type inference.
                </p>
                <CodeBlock
                  code={vueSnippet.code}
                  language={vueSnippet.language}
                  filename={vueSnippet.filename}
                  onCopySuccess={() => onNotify('Copied Vue SFC', vueSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-vue-bindings" className="scroll-mt-24 space-y-3 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Template bindings
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  All inner SVG layers bind dynamically via <code className="font-mono text-[13px]">:stroke="color"</code>, <code className="font-mono text-[13px]">:fill="color"</code>, and <code className="font-mono text-[13px]">:stroke-width="strokeWidth"</code>, and fallthrough attributes (<code className="font-mono text-[13px]">class</code>, <code className="font-mono text-[13px]">aria-label</code>) automatically bind onto the root <code className="font-mono text-[13px]">&lt;svg&gt;</code> element.
                </p>
              </section>
            </div>
          )}

          {/* 7. FORMAT: SVELTE */}
          {activePage === 'format-svelte' && (
            <div className="space-y-8">
              <section id="doc-sub-svelte-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Installation
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <CodeBlock
                  code={getInstallCommand('svelte', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied Svelte install', getInstallCommand('svelte', pkgManager))}
                />
              </section>

              <section id="doc-sub-svelte-component" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Svelte component example
                </h2>
                <CodeBlock
                  code={svelteSnippet.code}
                  language={svelteSnippet.language}
                  filename={svelteSnippet.filename}
                  onCopySuccess={() => onNotify('Copied Svelte component', svelteSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-svelte-props" className="scroll-mt-24 space-y-3 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Rest props &amp; SvelteKit
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Components forward <code className="font-mono text-[13px]">{'{...$$restProps}'}</code> onto the root <code className="font-mono text-[13px]">&lt;svg&gt;</code> so Tailwind classes and custom ARIA attributes work seamlessly in Svelte and SvelteKit SSR builds.
                </p>
              </section>
            </div>
          )}

          {/* 7B. FORMAT: ASTRO */}
          {activePage === 'format-astro' && (
            <div className="space-y-8">
              <section id="doc-sub-astro-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Installation
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <CodeBlock
                  code={getInstallCommand('astro', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied Astro install', getInstallCommand('astro', pkgManager))}
                />
              </section>

              <section id="doc-sub-astro-component" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Astro component example
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Generated <code className="font-mono text-[13px]">.astro</code> components define a typed <code className="font-mono text-[13px]">Props</code> interface in frontmatter and bind <code className="font-mono text-[13px]">Astro.props</code> directly to server-rendered SVG markup.
                </p>
                <CodeBlock
                  code={astroSnippet.code}
                  language={astroSnippet.language}
                  filename={astroSnippet.filename}
                  onCopySuccess={() => onNotify('Copied Astro component', astroSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-astro-props" className="scroll-mt-24 space-y-3 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Zero-JS island hydration
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Because Astro renders <code className="font-mono text-[13px]">.astro</code> templates purely at build or SSR request time, icons ship zero client JavaScript while still accepting custom <code className="font-mono text-[13px]">class</code> and ARIA attributes.
                </p>
              </section>
            </div>
          )}

          {/* 7C. FORMAT: HONO */}
          {activePage === 'format-hono' && (
            <div className="space-y-8">
              <section id="doc-sub-hono-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Installation
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <CodeBlock
                  code={getInstallCommand('hono', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied Hono install', getInstallCommand('hono', pkgManager))}
                />
              </section>

              <section id="doc-sub-hono-component" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Hono JSX component
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Typed with <code className="font-mono text-[13px]">JSX.IntrinsicElements['svg']</code> from <code className="font-mono text-[13px]">hono/jsx</code>, ready for Hono edge routes, HTMX partials, and Bun or Cloudflare Workers SSR.
                </p>
                <CodeBlock
                  code={honoSnippet.code}
                  language={honoSnippet.language}
                  filename={honoSnippet.filename}
                  onCopySuccess={() => onNotify('Copied Hono JSX component', honoSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-hono-edge" className="scroll-mt-24 space-y-3 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Edge SSR &amp; HTMX
                </h2>
                <CodeBlock
                  code={`import { Hono } from 'hono';\nimport { TerminalIcon } from './icons/TerminalIcon';\n\nconst app = new Hono();\napp.get('/', (c) => c.html(<button><TerminalIcon size={18} /> Launch</button>));`}
                  language="tsx"
                  filename="server.tsx"
                  onCopySuccess={() => onNotify('Copied Hono route example', 'server.tsx')}
                />
              </section>
            </div>
          )}

          {/* 8. FORMAT: FLUTTER */}
          {activePage === 'format-flutter' && (
            <div className="space-y-8">
              <section id="doc-sub-flutter-install" className="scroll-mt-24 space-y-4">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Pubspec setup
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Flutter icon widgets render vector paths via <code className="font-mono text-[13px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">flutter_svg</code>. Add it to your <code className="font-mono text-[13px]">pubspec.yaml</code>:
                </p>
                <CodeBlock
                  code="flutter pub add flutter_svg"
                  language="bash"
                  filename="terminal (pub)"
                  onCopySuccess={() => onNotify('Copied Flutter install command', 'flutter pub add flutter_svg')}
                />
              </section>

              <section id="doc-sub-flutter-widget" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  StatelessWidget example
                </h2>
                <CodeBlock
                  code={flutterSnippet.code}
                  language={flutterSnippet.language}
                  filename={flutterSnippet.filename}
                  onCopySuccess={() => onNotify('Copied Flutter widget', flutterSnippet.filename)}
                  maxHeightClass="max-h-[320px]"
                />
              </section>

              <section id="doc-sub-flutter-theming" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Theme &amp; ColorFilter
                </h2>
                <CodeBlock
                  code={`IconButton(\n  onPressed: () {},\n  icon: ${sampleIcon.name === 'terminal' ? 'TerminalIcon' : 'Icon'}(\n    size: 20,\n    color: Theme.of(context).colorScheme.onSurface,\n  ),\n)`}
                  language="dart"
                  filename="usage.dart"
                  onCopySuccess={() => onNotify('Copied Flutter usage snippet', 'usage.dart')}
                />
              </section>
            </div>
          )}

          {/* 9. FORMAT: ANGULAR */}
          {activePage === 'format-angular' && (
            <div className="space-y-8">
              <section id="doc-sub-angular-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Installation
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <CodeBlock
                  code={getInstallCommand('angular', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied Angular install', getInstallCommand('angular', pkgManager))}
                />
              </section>

              <section id="doc-sub-angular-component" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Standalone component
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Angular components ship as zero-module standalone classes (<code className="font-mono text-[13px]">standalone: true</code>) ready to import directly into any Angular 16+ component's <code className="font-mono text-[13px]">imports</code> array.
                </p>
                <CodeBlock
                  code={angularSnippet.code}
                  language={angularSnippet.language}
                  filename={angularSnippet.filename}
                  onCopySuccess={() => onNotify('Copied Angular component', angularSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-angular-inputs" className="scroll-mt-24 space-y-3 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  @Input() bindings
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  SVG geometry uses explicit Angular attribute bindings (<code className="font-mono text-[13px]">[attr.width]</code>, <code className="font-mono text-[13px]">[attr.stroke]</code>, <code className="font-mono text-[13px]">[attr.stroke-width]</code>) so property updates reflect cleanly without Angular template sanitizer warnings.
                </p>
              </section>
            </div>
          )}

          {/* 9B. FORMAT: STATIC */}
          {activePage === 'format-static' && (
            <div className="space-y-8">
              <section id="doc-sub-static-install" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Static bundle &amp; CLI
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <CodeBlock
                  code={getInstallCommand('static', pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied Static install', getInstallCommand('static', pkgManager))}
                />
              </section>

              <section id="doc-sub-static-svg" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Standalone .svg asset
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Static exports emit a complete XML-declared <code className="font-mono text-[13px]">.svg</code> asset file ready to save inside <code className="font-mono text-[13px]">public/icons/</code>, upload to object storage, or embed in static site generators.
                </p>
                <CodeBlock
                  code={staticSnippet.code}
                  language={staticSnippet.language}
                  filename={staticSnippet.filename}
                  onCopySuccess={() => onNotify('Copied Static SVG asset', staticSnippet.filename)}
                  maxHeightClass="max-h-[300px]"
                />
              </section>

              <section id="doc-sub-static-usage" className="scroll-mt-24 space-y-3 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Img, CSS &amp; CDN hosting
                </h2>
                <CodeBlock
                  code={`<!-- Serve directly as a cacheable static file -->\n<img src="/icons/${sampleIcon.name}.svg" width="${customization.size}" height="${customization.size}" alt="" />`}
                  language="html"
                  filename="static-usage.html"
                  onCopySuccess={() => onNotify('Copied Static HTML usage', 'static-usage.html')}
                />
              </section>
            </div>
          )}

          {/* 10. INTEGRATION: CLI */}
          {activePage === 'integration-cli' && (
            <div className="space-y-8">
              <section id="doc-sub-cli-init" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Initialize workspace
                  </h2>
                  {renderPkgManagerToggle(true)}
                </div>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Use <code className="font-mono text-[13px] px-1.5 py-0.5 rounded bg-[var(--surface-secondary)] text-[var(--fg)]">@master-icon/cli</code> to generate local, editable icon components directly inside your codebase—zero external runtime package required. Start by initializing a <code className="font-mono text-[13px]">master-icon.json</code> config file:
                </p>
                <CodeBlock
                  code={getCliInitCommand(pkgManager)}
                  language="bash"
                  filename={`terminal (${pkgManager})`}
                  onCopySuccess={() => onNotify('Copied CLI init command', getCliInitCommand(pkgManager))}
                />
                <CodeBlock
                  code={CLI_CONFIG_JSON}
                  language="json"
                  filename="master-icon.json"
                  onCopySuccess={() => onNotify('Copied master-icon.json', 'master-icon.json')}
                />
              </section>

              <section id="doc-sub-cli-add" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Add &amp; sync icons
                </h2>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  Pull one or more icons formatted for your active stack (<span className="font-medium text-[var(--fg)]">{activeFormatMeta.label}</span>, <span className="font-medium text-[var(--fg)]">{customization.corner}</span>, <span className="font-medium text-[var(--fg)]">{customization.style}</span>):
                </p>
                <CodeBlock
                  code={getCliAddCommand(pkgManager, customization, integrationFormat)}
                  language="bash"
                  filename="add icons"
                  onCopySuccess={() => onNotify('Copied CLI add command', `@master-icon/cli add`)}
                />
                <DocCallout variant="tip" title="PRO license token in CI/CD">
                  Set <code className="font-mono text-xs">MASTER_ICON_TOKEN</code> in your environment or run <code className="font-mono text-xs">npx @master-icon/cli login</code> when pulling PRO icons or styles in automated pipelines.
                </DocCallout>
              </section>

              <section id="doc-sub-cli-flags" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Commands &amp; flags
                </h2>
                <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                        <th className="px-4 py-3 font-semibold">Command / Flag</th>
                        <th className="px-4 py-3 font-semibold">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">init</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Detect framework and write <code className="font-mono text-xs">master-icon.json</code>.</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">add &lt;names...&gt;</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Generate component files for the listed icon names into <code className="font-mono text-xs">outDir</code>.</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">--format &lt;target&gt;</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]"><code className="font-mono text-xs">web | react | preact | react-native | vue | svelte | astro | hono | flutter | angular | static</code></td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">--style / --corner</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Override default style (<code className="font-mono text-xs">stroke..color</code>) or corner (<code className="font-mono text-xs">rounded | standard | sharp</code>).</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">diff / sync</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Preview and regenerate existing icons when changing global corner or stroke settings.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* 11. INTEGRATION: MCP */}
          {activePage === 'integration-mcp' && (
            <div className="space-y-8">
              <section id="doc-sub-mcp-setup" className="scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Client configuration
                  </h2>
                  <SegmentedControl<'claude-cursor' | 'vscode'>
                    ariaLabel="MCP client config format"
                    size="sm"
                    value={mcpClient}
                    onChange={setMcpClient}
                    options={[
                      { value: 'claude-cursor', label: 'Cursor / Claude' },
                      { value: 'vscode', label: 'VS Code' },
                    ]}
                  />
                </div>
                <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                  The <code className="font-mono text-[13px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">@master-icon/mcp</code> stdio server lets AI coding agents search all 106 icons by semantic intent and emit exact framework code directly into your project.
                </p>

                {mcpClient === 'claude-cursor' ? (
                  <CodeBlock
                    code={MCP_CONFIG_JSON}
                    language="json"
                    filename=".cursor/mcp.json (or claude_desktop_config.json)"
                    onCopySuccess={() => onNotify('Copied MCP config', 'mcp.json')}
                  />
                ) : (
                  <CodeBlock
                    code={MCP_VSCODE_JSON}
                    language="json"
                    filename=".vscode/mcp.json"
                    onCopySuccess={() => onNotify('Copied VS Code MCP config', '.vscode/mcp.json')}
                  />
                )}

                <DocCallout variant="note" title="Optional PRO credentials">
                  Add <code className="font-mono text-xs">"MASTER_ICON_TOKEN": "mil_..."</code> inside <code className="font-mono text-xs">env</code> to unlock PRO icons and styles inside MCP tool calls. Free icons and Rounded Stroke/Light styles work out of the box with no token.
                </DocCallout>
              </section>

              <section id="doc-sub-mcp-tools" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Available MCP tools
                </h2>
                <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                        <th className="px-4 py-3 font-semibold">Tool Name</th>
                        <th className="px-4 py-3 font-semibold">Parameters</th>
                        <th className="px-4 py-3 font-semibold">Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">search_icons</td>
                        <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">query, category?, tier?</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Search icons by name, tag, or UI intent.</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">get_icon_code</td>
                        <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">name, format, corner?, style?, size?</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Return ready-to-write component code for any of the 11 formats.</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">export_batch</td>
                        <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">names[], format, outDir</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">Generate multiple icon files in a single agent step.</td>
                      </tr>
                      <tr className="even:bg-[var(--surface-secondary)]/35">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">list_categories</td>
                        <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">—</td>
                        <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">List all 10 icon categories and icon counts.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="doc-sub-mcp-usage" className="scroll-mt-24 space-y-4 pt-2">
                <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  Example tool workflow
                </h2>
                <CodeBlock
                  code={MCP_TOOL_CALL_EXAMPLE}
                  language="json"
                  filename="mcp-tool-example.json"
                  onCopySuccess={() => onNotify('Copied MCP tool example', 'mcp-tool-example.json')}
                />
              </section>
            </div>
          )}

          {/* 12–15. CUSTOMIZATION PAGES */}
          {isCustomizationPage && (
            <CustomizationDocsPages
              activePage={activePage}
              sampleIcon={sampleIcon}
              customization={customization}
              integrationFormat={integrationFormat}
              onNotify={onNotify}
            />
          )}

          {/* 16–19. FOUNDATIONS PAGES */}
          {isFoundationsPage && (
            <FoundationsDocsPages
              activePage={activePage}
              sampleIcon={sampleIcon}
              customization={customization}
              onNotify={onNotify}
            />
          )}

          {/* Previous / Next Page Navigation */}
          <nav
            aria-label="Documentation pagination"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4"
          >
            {prevPage ? (
              <button
                type="button"
                onClick={() => selectPage(prevPage.id)}
                className="group flex items-center justify-between gap-3 rounded-[20px] bg-[var(--surface-secondary)]/70 px-5 py-3.5 text-left hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--fg-muted)]">Previous</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--fg)] truncate">
                    <ArrowLeft
                      size={14}
                      aria-hidden="true"
                      className="shrink-0 text-[var(--fg-secondary)] group-hover:-translate-x-0.5 transition-transform"
                    />
                    <span className="truncate">{prevPage.title}</span>
                  </div>
                </div>
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextPage && (
              <button
                type="button"
                onClick={() => selectPage(nextPage.id)}
                className="group flex items-center justify-end gap-3 rounded-[20px] bg-[var(--surface-secondary)]/70 px-5 py-3.5 text-right hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[var(--fg-muted)]">Next</div>
                  <div className="mt-0.5 flex items-center justify-end gap-1.5 text-sm font-semibold text-[var(--fg)] truncate">
                    <span className="truncate">{nextPage.title}</span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="shrink-0 text-[var(--fg-secondary)] group-hover:translate-x-0.5 transition-transform"
                    />
                  </div>
                </div>
              </button>
            )}
          </nav>
        </article>

        {/* Right Table of Contents */}
        <aside aria-label="On this page" className="hidden xl:block w-[212px] shrink-0">
          <div className="sticky top-[92px] space-y-3">
            <div className="flex items-center gap-1.5 px-3 text-xs font-semibold text-[var(--fg)]">
              <AlignLeft size={13} aria-hidden="true" className="text-[var(--fg-secondary)]" />
              <span>On this page</span>
            </div>
            <ul className="space-y-1">
              {currentPage.subsections.map((sub) => {
                const active = activeSubsection === sub.id;
                return (
                  <li key={sub.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSub(sub.id)}
                      className={`w-full rounded-full px-3.5 py-1.5 text-left text-[13px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        active
                          ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                          : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {sub.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};
