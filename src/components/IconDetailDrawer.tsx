import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Code2, Copy, Crown, Download, FileCode, Lock, X } from 'lucide-react';
import { ICONS } from '../data/icons';
import { IconCategory, IconCustomization, IconDefinition, IntegrationFormat, UserRole } from '../types/icon';
import { copyToClipboard, downloadSvgFile, downloadTextFile } from '../utils/clipboard';
import {
  generateDataUri,
  generateIntegrationCode,
  generateSvgMarkup,
  INTEGRATION_FORMATS,
} from '../utils/codeGenerator';
import { getRelatedIcons } from '../utils/iconFilter';
import { canAccessIconExport } from '../utils/subscription';
import { CustomizePanel } from './CustomizePanel';
import { FormatIntegrationBar } from './FormatIntegrationBar';
import { IconGlyph } from './IconGlyph';
import { Breadcrumbs } from './ui/Breadcrumbs';
import { Button } from './ui/Button';
import { CodeBlock } from './ui/CodeBlock';
import { DropdownMenu } from './ui/DropdownMenu';
import { SegmentedControl } from './ui/SegmentedControl';

interface IconDetailDrawerProps {
  icon: IconDefinition | null;
  customization: IconCustomization;
  integrationFormat: IntegrationFormat;
  onChangeIntegrationFormat: (format: IntegrationFormat) => void;
  userRole: UserRole;
  onRequireSubscribe: (reason?: string) => void;
  onChangeCustomization: (next: IconCustomization) => void;
  onResetCustomization: () => void;
  onClose: () => void;
  onSelectIcon: (icon: IconDefinition) => void;
  onSelectCategory: (category: IconCategory) => void;
  onNotify: (message: string, detail?: string) => void;
}

export const IconDetailDrawer: React.FC<IconDetailDrawerProps> = ({
  icon,
  customization,
  integrationFormat,
  onChangeIntegrationFormat,
  userRole,
  onRequireSubscribe,
  onChangeCustomization,
  onResetCustomization,
  onClose,
  onSelectIcon,
  onSelectCategory,
  onNotify,
}) => {
  const [webMode, setWebMode] = useState<'svg' | 'html'>('svg');
  const [reactTs, setReactTs] = useState(true);
  const [copiedActive, setCopiedActive] = useState(false);

  useEffect(() => {
    setCopiedActive(false);
  }, [icon?.name, integrationFormat, webMode, reactTs]);

  useEffect(() => {
    if (!icon) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [icon, onClose]);

  const relatedIcons = useMemo(() => {
    if (!icon) return [];
    return getRelatedIcons(icon, ICONS, 6);
  }, [icon]);

  const svgMarkup = useMemo(
    () => (icon ? generateSvgMarkup(icon, customization) : ''),
    [icon, customization],
  );
  const activeIntegration = useMemo(
    () =>
      icon
        ? generateIntegrationCode(icon, customization, integrationFormat, { webMode, reactTs })
        : { code: '', filename: '', language: 'html' },
    [icon, customization, integrationFormat, webMode, reactTs],
  );

  if (!icon) return null;

  const access = canAccessIconExport(
    userRole,
    icon.tier,
    customization.corner,
    customization.style,
  );
  const lockReason =
    access.reason === 'pro-icon'
      ? `"${icon.displayName}" is a PRO icon. Subscribe to unlock SVG & framework exports.`
      : `The ${customization.corner} · ${customization.style} style requires PRO. Subscribe to unlock exports.`;

  const activeFormatMeta =
    INTEGRATION_FORMATS.find((f) => f.id === integrationFormat) ?? INTEGRATION_FORMATS[0];
  const activeLabel =
    integrationFormat === 'web'
      ? webMode === 'svg'
        ? 'SVG'
        : 'HTML'
      : activeFormatMeta.label;
  const activeCode = activeIntegration.code;
  const activeFilename = activeIntegration.filename;
  const activeLanguage = activeIntegration.language;

  const handleCopyActive = async () => {
    if (!access.allowed) {
      onRequireSubscribe(lockReason);
      return;
    }
    const ok = await copyToClipboard(activeCode);
    if (ok) {
      setCopiedActive(true);
      onNotify(
        `Copied ${activeLabel} to clipboard`,
        `${activeFilename} (${customization.corner} / ${customization.style})`,
      );
      setTimeout(() => setCopiedActive(false), 1600);
    }
  };

  const handleDownloadActive = () => {
    if (!access.allowed) {
      onRequireSubscribe(lockReason);
      return;
    }
    if (integrationFormat === 'web' && webMode === 'svg') {
      const svgFilename = `${icon.name}-${customization.corner}-${customization.style}.svg`;
      downloadSvgFile(svgFilename, svgMarkup);
      onNotify('Downloaded SVG file', svgFilename);
      return;
    }
    downloadTextFile(activeFilename, activeCode);
    onNotify(`Downloaded ${activeLabel} file`, activeFilename);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${icon.displayName} icon details`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-black/40 backdrop-blur-[1px] transition-opacity"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-[560px] flex-col overflow-hidden rounded-[24px] bg-[var(--bg)] shadow-2xl">
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between gap-3 bg-[var(--bg)] px-5 py-4 shrink-0">
          <div className="min-w-0">
            <Breadcrumbs
              items={[
                {
                  label: icon.category,
                  onClick: () => {
                    onSelectCategory(icon.category);
                    onClose();
                  },
                },
                { label: icon.name },
              ]}
            />
            <div className="flex items-center gap-2.5 mt-1">
              <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[var(--fg)] truncate">
                {icon.displayName}
              </h2>
              <span
                className={`text-xs font-semibold uppercase tracking-wider shrink-0 ${
                  icon.tier === 'pro'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-[var(--fg-secondary)]'
                }`}
              >
                {icon.tier === 'pro' ? 'PRO' : 'Free'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close icon details"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--border)]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Preview Canvas */}
          <div className="relative flex h-44 items-center justify-center rounded-[20px] bg-[var(--surface)] preview-grid-bg overflow-hidden">
            <div className="text-[var(--fg)] transition-transform duration-150">
              <IconGlyph
                icon={icon}
                styleType={customization.style}
                corner={customization.corner}
                size={Math.max(36, customization.size * 1.8)}
                strokeWidth={customization.strokeWidth}
                color={customization.color}
              />
            </div>

            <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-xs font-mono font-normal text-[var(--fg-muted)] tabular-nums">
              <span>viewBox 0 0 24 24</span>
              <span>
                {customization.size}px · {customization.corner} · {customization.style}
              </span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex items-center gap-2">
            {access.allowed ? (
              <>
                <Button variant="primary" size="md" onClick={handleCopyActive} className="flex-1 min-w-0 px-3">
                  {copiedActive ? (
                    <Check size={15} className="shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy size={15} className="shrink-0" aria-hidden="true" />
                  )}
                  <span>{copiedActive ? `Copied ${activeLabel}` : `Copy ${activeLabel}`}</span>
                </Button>

                <Button
                  variant="outline"
                  size="md"
                  onClick={handleDownloadActive}
                  title={`Download ${activeFilename}`}
                  className="px-3"
                >
                  <Download size={15} className="shrink-0" aria-hidden="true" />
                  <span>Download</span>
                </Button>

                <DropdownMenu
                  trigger={
                    <Button variant="outline" size="md" aria-label="More export formats" className="px-3">
                      <span>Export</span>
                      <ChevronDown size={14} className="shrink-0" aria-hidden="true" />
                    </Button>
                  }
                  items={[
                    {
                      label: 'Copy SVG',
                      icon: <Code2 size={14} />,
                      onClick: async () => {
                        await copyToClipboard(svgMarkup);
                        onNotify('Copied SVG', `${icon.name}.svg`);
                      },
                    },
                    {
                      label: 'Download SVG',
                      icon: <Download size={14} />,
                      onClick: () => {
                        const svgFilename = `${icon.name}-${customization.corner}-${customization.style}.svg`;
                        downloadSvgFile(svgFilename, svgMarkup);
                        onNotify('Downloaded SVG file', svgFilename);
                      },
                    },
                    ...INTEGRATION_FORMATS.map((fmt) => ({
                      label: fmt.id === 'web' ? 'Copy Web (HTML)' : `Copy ${fmt.label}`,
                      icon: <FileCode size={14} />,
                      onClick: async () => {
                        const res = generateIntegrationCode(icon, customization, fmt.id, {
                          webMode: 'html',
                          reactTs,
                        });
                        await copyToClipboard(res.code);
                        onNotify(`Copied ${fmt.label} snippet`, res.filename);
                      },
                    })),
                    {
                      label: 'Copy SVG Data URI',
                      icon: <Code2 size={14} />,
                      onClick: async () => {
                        await copyToClipboard(generateDataUri(svgMarkup));
                        onNotify('Copied Data URI', `${icon.name}`);
                      },
                    },
                  ]}
                />
              </>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={() => onRequireSubscribe(lockReason)}
                className="flex-1 min-w-0 px-3"
              >
                <Crown size={15} className="shrink-0" aria-hidden="true" />
                <span>Subscribe to PRO to Copy & Export</span>
              </Button>
            )}
          </div>

          {/* Full Customize Panel (Corner + All Styles + Dimensions + Color) */}
          <CustomizePanel
            idPrefix="detail"
            customization={customization}
            userRole={userRole}
            onChangeCustomization={onChangeCustomization}
            onReset={onResetCustomization}
            compact
          />

          {/* Formats & Integration Code Export */}
          <section aria-label="Formats and integration" className="space-y-3 pt-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold tracking-tight text-[var(--fg)]">
                Formats and integration
              </h3>

              {integrationFormat === 'web' && (
                <SegmentedControl<'svg' | 'html'>
                  ariaLabel="Web format"
                  size="sm"
                  value={webMode}
                  onChange={setWebMode}
                  options={[
                    { value: 'svg', label: 'SVG' },
                    { value: 'html', label: 'HTML' },
                  ]}
                />
              )}

              {integrationFormat === 'react' && (
                <SegmentedControl<'tsx' | 'jsx'>
                  ariaLabel="React language"
                  size="sm"
                  value={reactTs ? 'tsx' : 'jsx'}
                  onChange={(v) => setReactTs(v === 'tsx')}
                  options={[
                    { value: 'tsx', label: 'TSX' },
                    { value: 'jsx', label: 'JSX' },
                  ]}
                />
              )}
            </div>

            <FormatIntegrationBar
              value={integrationFormat}
              onChange={onChangeIntegrationFormat}
              compact
            />

            {access.allowed ? (
              <CodeBlock
                code={activeCode}
                language={activeLanguage}
                filename={activeFilename}
                onCopySuccess={(label) => onNotify(`Copied ${label} snippet`, activeFilename)}
                maxHeightClass="max-h-[240px]"
              />
            ) : (
              <div className="rounded-[20px] bg-[var(--surface)] p-5 text-center space-y-3">
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <Lock size={16} aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[var(--fg)]">PRO Subscription Required</p>
                  <p className="text-[13px] font-normal text-[var(--fg-secondary)] max-w-xs mx-auto">{lockReason}</p>
                </div>
                <Button variant="primary" size="sm" onClick={() => onRequireSubscribe(lockReason)}>
                  <Crown size={14} className="shrink-0" aria-hidden="true" />
                  <span>Unlock with PRO</span>
                </Button>
              </div>
            )}
          </section>

          {/* Metadata */}
          <section aria-label="Icon metadata" className="space-y-2.5 pt-2">
            <h3 className="text-sm font-semibold tracking-tight text-[var(--fg)]">Metadata</h3>
            <dl className="grid grid-cols-[108px_1fr] gap-y-2 text-[13px]">
              <dt className="font-normal text-[var(--fg-secondary)]">Category</dt>
              <dd className="font-medium text-[var(--fg)]">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(icon.category);
                    onClose();
                  }}
                  className="hover:text-[var(--accent)] underline-offset-2 hover:underline cursor-pointer"
                >
                  {icon.category}
                </button>
              </dd>

              <dt className="font-normal text-[var(--fg-secondary)]">Added in</dt>
              <dd className="font-mono font-normal text-[var(--fg)] tabular-nums">v{icon.addedIn}</dd>

              <dt className="font-normal text-[var(--fg-secondary)]">Keywords</dt>
              <dd className="font-normal text-[var(--fg-secondary)]">
                {icon.tags.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    {idx > 0 && <span aria-hidden="true" className="mx-1.5 text-[var(--fg-muted)]">·</span>}
                    <span className="text-[var(--fg)]">{tag}</span>
                  </React.Fragment>
                ))}
              </dd>
            </dl>
          </section>

          {/* Related Icons */}
          {relatedIcons.length > 0 && (
            <section aria-label="Related icons" className="space-y-3 pt-2">
              <h3 className="text-sm font-semibold tracking-tight text-[var(--fg)]">Related Icons</h3>
              <div className="grid grid-cols-3 gap-2">
                {relatedIcons.map((rel) => (
                  <button
                    key={rel.name}
                    type="button"
                    onClick={() => onSelectIcon(rel)}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-[18px] bg-[var(--surface-secondary)]/70 px-2 py-3 text-center hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <IconGlyph
                      icon={rel}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={20}
                      strokeWidth={customization.strokeWidth}
                      color={customization.color}
                    />
                    <span className="w-full truncate font-mono text-xs font-normal text-[var(--fg-secondary)]">
                      {rel.name}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
