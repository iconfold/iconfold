import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { CornerFamily, GridColumns, IconCustomization, IconStyle, UserRole } from '../types/icon';
import { isStyleFree } from '../utils/subscription';
import { BarSlider } from './ui/BarSlider';
import { SegmentedControl } from './ui/SegmentedControl';

interface CustomizePanelProps {
  idPrefix: string;
  customization: IconCustomization;
  userRole?: UserRole;
  onChangeCustomization: (next: IconCustomization) => void;
  onReset: () => void;
  gridColumns?: GridColumns;
  onChangeGridColumns?: (cols: GridColumns) => void;
  compact?: boolean;
}

export const COLOR_SWATCHES = [
  { label: 'Default', value: 'currentColor', swatch: 'var(--fg)', hexDisplay: 'CURRENT' },
  { label: 'Blue', value: '#2563EB', swatch: '#2563EB', hexDisplay: '#2563EB' },
  { label: 'Emerald', value: '#10B981', swatch: '#10B981', hexDisplay: '#10B981' },
  { label: 'Rose', value: '#F43F5E', swatch: '#F43F5E', hexDisplay: '#F43F5E' },
  { label: 'Amber', value: '#F59E0B', swatch: '#F59E0B', hexDisplay: '#F59E0B' },
  { label: 'Sky', value: '#0EA5E9', swatch: '#0EA5E9', hexDisplay: '#0EA5E9' },
  { label: 'Indigo', value: '#615FFF', swatch: '#615FFF', hexDisplay: '#615FFF' },
];

const STYLE_OPTIONS: { value: IconStyle; label: string; fullRow?: boolean }[] = [
  { value: 'stroke', label: 'Stroke' },
  { value: 'light', label: 'Light' },
  { value: 'solid', label: 'Solid' },
  { value: 'bulk', label: 'Bulk' },
  { value: 'duotone', label: 'Duotone' },
  { value: 'twotone', label: 'Twotone' },
  { value: 'color', label: 'Color', fullRow: true },
];

export const CustomizePanel: React.FC<CustomizePanelProps> = ({
  idPrefix,
  customization,
  userRole = 'free',
  onChangeCustomization,
  onReset,
  gridColumns,
  onChangeGridColumns,
  compact = false,
}) => {
  const colorHexLabel =
    customization.color === 'currentColor' ? 'Default' : customization.color.toUpperCase();

  const handleSelectCorner = (corner: CornerFamily) => {
    onChangeCustomization({
      ...customization,
      corner,
      presetLocked: true,
    });
  };

  const handleSelectStyle = (style: IconStyle) => {
    onChangeCustomization({
      ...customization,
      style,
      presetLocked: true,
    });
  };

  return (
    <div
      className={`rounded-[24px] bg-[var(--surface)] ${
        compact ? 'p-4 space-y-4' : 'p-5 space-y-4'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-[var(--fg)]">Customize</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Corner Family */}
      <div className="space-y-1.5">
        <span className="block text-[13px] font-medium text-[var(--fg-secondary)]">Corner</span>
        <SegmentedControl<CornerFamily>
          ariaLabel="Corner geometry"
          size="sm"
          fullWidth
          value={customization.corner}
          onChange={handleSelectCorner}
          options={[
            { value: 'rounded', label: 'Rounded' },
            { value: 'standard', label: 'Standard' },
            { value: 'sharp', label: 'Sharp' },
          ]}
        />
      </div>

      {/* All Icon Styles */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-medium text-[var(--fg-secondary)]">Style</span>
          <span className="font-mono text-xs font-normal text-[var(--fg-secondary)] capitalize">
            {customization.style}
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Customize style"
          className="grid grid-cols-2 gap-1.5"
        >
          {STYLE_OPTIONS.map((opt) => {
            const active = customization.style === opt.value;
            const freeStyle = isStyleFree(customization.corner, opt.value);
            const locked = userRole === 'free' && !freeStyle;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={active}
                title={locked ? 'Preview available · Subscribe to Pro to export' : 'Free style'}
                onClick={() => handleSelectStyle(opt.value)}
                className={`inline-flex h-9 items-center justify-between rounded-full px-3 text-[13px] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  opt.fullRow ? 'col-span-2' : ''
                } ${
                  active
                    ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                    : 'bg-[var(--surface-secondary)] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--border)]/70'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {opt.value === 'color' && (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{
                        background:
                          'conic-gradient(from 0deg, #ef4444, #f59e0b, #10b981, #0ea5e9, #6366f1, #ef4444)',
                      }}
                    />
                  )}
                  <span>{opt.label}</span>
                </span>

                {!freeStyle && (
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                      locked
                        ? 'bg-zinc-700 dark:bg-zinc-300'
                        : 'bg-zinc-500/65 dark:bg-zinc-400/65'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dimensions */}
      <div className="space-y-2">
        <span className="block text-[13px] font-medium text-[var(--fg-secondary)]">Dimensions</span>
        <BarSlider
          id={`${idPrefix}-size`}
          label="Size"
          value={customization.size}
          min={16}
          max={48}
          step={2}
          unit="px"
          onChange={(size) => onChangeCustomization({ ...customization, size })}
        />
        <BarSlider
          id={`${idPrefix}-stroke`}
          label="Stroke"
          value={customization.strokeWidth}
          min={0.75}
          max={3}
          step={0.25}
          unit="px"
          disabled={customization.style === 'solid'}
          onChange={(strokeWidth) => onChangeCustomization({ ...customization, strokeWidth })}
        />
      </div>

      {/* Color */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-medium text-[var(--fg-secondary)]">Color</span>
          <span className="font-mono text-xs font-normal text-[var(--fg-secondary)] tabular-nums">
            {colorHexLabel}
          </span>
        </div>

        <div className="flex items-center justify-between gap-1 rounded-full bg-[var(--surface-secondary)] p-1.5">
          {COLOR_SWATCHES.map((preset) => {
            const active = customization.color.toLowerCase() === preset.value.toLowerCase();
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => onChangeCustomization({ ...customization, color: preset.value })}
                aria-label={`Set color ${preset.label}`}
                aria-pressed={active}
                title={preset.label}
                className={`relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  active ? 'scale-110 shadow-sm' : 'hover:scale-110'
                }`}
                style={{ backgroundColor: preset.swatch }}
              >
                {active && (
                  <Check
                    size={12}
                    strokeWidth={2.5}
                    aria-hidden="true"
                    className={
                      preset.value === 'currentColor'
                        ? 'text-[var(--bg)]'
                        : 'text-white'
                    }
                  />
                )}
              </button>
            );
          })}

          {/* Rainbow custom color picker */}
          <label
            title="Custom color"
            className="relative flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full overflow-hidden hover:scale-110 transition-transform focus-within:ring-2 focus-within:ring-[var(--accent)]"
            style={{
              background:
                'conic-gradient(from 0deg, #ef4444, #f59e0b, #10b981, #0ea5e9, #6366f1, #ec4899, #ef4444)',
            }}
          >
            <span className="sr-only">Custom hex color</span>
            <input
              type="color"
              aria-label="Pick custom icon color"
              value={customization.color.startsWith('#') ? customization.color : '#F43F5E'}
              onChange={(e) => onChangeCustomization({ ...customization, color: e.target.value.toUpperCase() })}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </label>
        </div>
      </div>

      {/* Grid Columns */}
      {gridColumns !== undefined && onChangeGridColumns && (
        <div className="space-y-1.5">
          <span className="block text-[13px] font-medium text-[var(--fg-secondary)]">Grid</span>
          <SegmentedControl<'6' | '8' | '10' | '12'>
            ariaLabel="Grid columns"
            fullWidth
            value={String(gridColumns) as '6' | '8' | '10' | '12'}
            onChange={(val) => onChangeGridColumns(Number(val) as GridColumns)}
            options={[
              { value: '6', label: '6' },
              { value: '8', label: '8' },
              { value: '10', label: '10' },
              { value: '12', label: '12' },
            ]}
          />
        </div>
      )}
    </div>
  );
};
