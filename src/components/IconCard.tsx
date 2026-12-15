import React, { useState } from 'react';
import { Check, Copy, Lock } from 'lucide-react';
import { GridColumns, IconCustomization, IconDefinition, IntegrationFormat, UserRole } from '../types/icon';
import { copyToClipboard } from '../utils/clipboard';
import { generateIntegrationCode, INTEGRATION_FORMATS } from '../utils/codeGenerator';
import { canAccessIconExport } from '../utils/subscription';
import { IconGlyph } from './IconGlyph';

interface IconCardProps {
  icon: IconDefinition;
  customization: IconCustomization;
  integrationFormat: IntegrationFormat;
  gridColumns: GridColumns;
  userRole: UserRole;
  selected: boolean;
  onSelect: (icon: IconDefinition) => void;
  onCopied: (icon: IconDefinition, filename: string, formatLabel: string) => void;
  onRequireSubscribe: (reason: string) => void;
}

export const IconCard: React.FC<IconCardProps> = ({
  icon,
  customization,
  integrationFormat,
  gridColumns,
  userRole,
  selected,
  onSelect,
  onCopied,
  onRequireSubscribe,
}) => {
  const [justCopied, setJustCopied] = useState(false);

  const access = canAccessIconExport(
    userRole,
    icon.tier,
    customization.corner,
    customization.style,
  );
  const isProIcon = icon.tier === 'pro';

  const formatMeta =
    INTEGRATION_FORMATS.find((f) => f.id === integrationFormat) ?? INTEGRATION_FORMATS[0];
  const copyFormatLabel = integrationFormat === 'web' ? 'SVG' : formatMeta.label;

  const handleQuickCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!access.allowed) {
      onRequireSubscribe(
        access.reason === 'pro-icon'
          ? `"${icon.displayName}" is a PRO icon. Subscribe to unlock copying & full exports.`
          : `The ${customization.corner} · ${customization.style} style requires PRO. Subscribe to unlock exports.`,
      );
      return;
    }
    const generated = generateIntegrationCode(icon, customization, integrationFormat, {
      webMode: 'svg',
      reactTs: true,
    });
    const ok = await copyToClipboard(generated.code);
    if (ok) {
      setJustCopied(true);
      onCopied(icon, generated.filename, copyFormatLabel);
      setTimeout(() => setJustCopied(false), 1500);
    }
  };

  const isCompactGrid = gridColumns >= 10;
  const containerPadding =
    gridColumns === 6
      ? 'p-2.5'
      : gridColumns === 8
      ? 'p-2'
      : 'p-1.5';
  const previewHeight =
    gridColumns === 6
      ? 'h-16'
      : gridColumns === 8
      ? 'h-14'
      : gridColumns === 10
      ? 'h-12'
      : 'h-11';
  const renderedSize = isCompactGrid ? Math.min(customization.size, 24) : customization.size;

  return (
    <div
      className={`group relative flex flex-col rounded-[10px] transition-[background-color,box-shadow] duration-150 ${containerPadding} ${
        selected
          ? 'nav-active-gradient shadow-sm'
          : 'bg-[var(--surface-secondary)]/65 hover:bg-[var(--surface-secondary)] dark:bg-[var(--surface)] dark:hover:bg-[var(--surface-elevated)]'
      }`}
    >
      {isProIcon && (
        <span
          aria-hidden="true"
          title="PRO"
          className={`absolute pointer-events-none rounded-full ${
            userRole === 'pro'
              ? 'bg-zinc-500/65 dark:bg-zinc-400/65'
              : 'bg-zinc-700 dark:bg-zinc-300'
          } ${isCompactGrid ? 'top-2 left-2 h-1.5 w-1.5' : 'top-2.5 left-2.5 h-1.5 w-1.5'}`}
        />
      )}

      <button
        type="button"
        title={icon.displayName}
        onClick={() => onSelect(icon)}
        aria-label={`Inspect ${icon.displayName} (${isProIcon ? 'PRO' : 'Free'}) icon`}
        aria-pressed={selected}
        className="flex flex-col items-center justify-center w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[6px]"
      >
        <div
          className={`flex w-full items-center justify-center text-[var(--fg)] transition-transform duration-150 group-hover:scale-[1.06] ${previewHeight}`}
        >
          <IconGlyph
            icon={icon}
            styleType={customization.style}
            corner={customization.corner}
            size={renderedSize}
            strokeWidth={customization.strokeWidth}
            color={customization.color}
          />
        </div>
      </button>

      <button
        type="button"
        onClick={handleQuickCopy}
        aria-label={
          access.allowed
            ? `Copy ${icon.name} ${copyFormatLabel}`
            : `Subscribe to copy ${icon.name} ${copyFormatLabel}`
        }
        title={access.allowed ? `Copy ${copyFormatLabel}` : 'Subscribe to PRO to copy'}
        className={`absolute ${
          isCompactGrid ? 'top-1 right-1 h-5 w-5' : 'top-1.5 right-1.5 h-6 w-6'
        } inline-flex items-center justify-center rounded-full bg-[var(--surface-elevated)] shadow-sm text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-secondary)] transition-opacity duration-150 cursor-pointer focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
          justCopied ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
        }`}
      >
        {justCopied ? (
          <Check size={isCompactGrid ? 10 : 12} className="text-[var(--success)]" aria-hidden="true" />
        ) : !access.allowed ? (
          <Lock size={isCompactGrid ? 10 : 11} className="text-amber-600 dark:text-amber-400" aria-hidden="true" />
        ) : (
          <Copy size={isCompactGrid ? 10 : 12} aria-hidden="true" />
        )}
      </button>
    </div>
  );
};
