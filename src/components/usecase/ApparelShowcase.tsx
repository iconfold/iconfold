import React, { useState } from 'react';
import { IconCustomization, IconDefinition } from '../../types/icon';
import {
  FABRIC_SWATCHES,
  FabricSwatchId,
  getFabricSwatch,
  resolveMediumInkColor,
} from '../../utils/useCaseShowcase';
import { IconGlyph } from '../IconGlyph';

interface ApparelShowcaseProps {
  customization: IconCustomization;
  previewSize: number;
  getIcon: (name: string) => IconDefinition;
  onSelectIcon: (icon: IconDefinition) => void;
}

const SWATCH_CLASS_MAP: Record<
  FabricSwatchId,
  {
    surfaceBg: string;
    inkText: string;
    mutedText: string;
    badgeBg: string;
    chipBg: string;
  }
> = {
  chalk: {
    surfaceBg: 'bg-[#EFECE6]',
    inkText: 'text-[#18181B]',
    mutedText: 'text-[#52525B]',
    badgeBg: 'bg-[#E2DDD4] hover:bg-[#D6D0C5]',
    chipBg: 'bg-[#EFECE6] shadow-[inset_0_0_0_1px_rgba(24,24,27,0.22)]',
  },
  obsidian: {
    surfaceBg: 'bg-[#1B1B1F]',
    inkText: 'text-[#FAFAFA]',
    mutedText: 'text-[#A1A1AA]',
    badgeBg: 'bg-[#2A2A31] hover:bg-[#36363F]',
    chipBg: 'bg-[#1B1B1F] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]',
  },
  sage: {
    surfaceBg: 'bg-[#35453E]',
    inkText: 'text-[#F7F6F2]',
    mutedText: 'text-[#D1DDD6]',
    badgeBg: 'bg-[#43574E] hover:bg-[#4F665C]',
    chipBg: 'bg-[#35453E]',
  },
  cobalt: {
    surfaceBg: 'bg-[#1E3A6D]',
    inkText: 'text-[#F8FAFC]',
    mutedText: 'text-[#CBD5E1]',
    badgeBg: 'bg-[#294A85] hover:bg-[#335A9E]',
    chipBg: 'bg-[#1E3A6D]',
  },
};

export const ApparelShowcase: React.FC<ApparelShowcaseProps> = ({
  customization,
  previewSize,
  getIcon,
  onSelectIcon,
}) => {
  const [fabricId, setFabricId] = useState<FabricSwatchId>('obsidian');
  const swatch = getFabricSwatch(fabricId);
  const swatchStyle = SWATCH_CLASS_MAP[fabricId];
  const inkColor = resolveMediumInkColor(customization.color, swatch.inkHex);
  const labelInkColor = resolveMediumInkColor(customization.color, '#18181B');

  const teeGraphicIcons = [
    { name: 'globe', label: 'World' },
    { name: 'zap', label: 'Kinetic' },
    { name: 'arrow-up-right', label: 'Forward' },
  ];

  const careIcons = [
    { name: 'sun', label: 'Line Dry' },
    { name: 'refresh', label: 'Cold Wash' },
    { name: 'shield-check', label: 'Preshrunk' },
    { name: 'tag', label: 'Batch 026' },
    { name: 'shopping-bag', label: 'Retail' },
  ];

  return (
    <section aria-labelledby="usecase-apparel-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h2
            id="usecase-apparel-heading"
            className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]"
          >
            01. Apparel &amp; Merchandise
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-normal text-[var(--fg-secondary)]">
            <span>Screenprint</span>
            <span aria-hidden="true">·</span>
            <span>420 GSM Cotton</span>
            <span aria-hidden="true">·</span>
            <span>Woven Labels</span>
          </div>
        </div>

        <div
          role="radiogroup"
          aria-label="Select garment fabric color"
          className="inline-flex flex-wrap items-center rounded-full bg-[var(--surface-secondary)] p-1 gap-1 self-start sm:self-auto"
        >
          {FABRIC_SWATCHES.map((item) => {
            const active = item.id === fabricId;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setFabricId(item.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                    : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 rounded-full shrink-0 ${SWATCH_CLASS_MAP[item.id].chipBg}`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Heavyweight Boxy Tee Flat-Lay */}
        <div className="lg:col-span-7 rounded-[24px] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">Heavyweight Boxy Tee</h3>
              <p className="text-[13px] font-normal text-[var(--fg-secondary)]">
                Chest mark and back screenprint at 420 GSM cotton
              </p>
            </div>
            <span className="font-mono text-xs font-medium text-[var(--fg-secondary)] tabular-nums shrink-0">
              {swatch.label}
            </span>
          </div>

          <div className="relative mx-auto w-full max-w-[440px] flex items-center justify-center py-2">
            <svg
              viewBox="0 0 420 350"
              className="w-full h-auto block drop-shadow-sm"
              aria-hidden="true"
            >
              {/* Sculpted Garment Silhouette */}
              <path
                d="M142 22 C164 42, 256 42, 278 22 L334 38 L402 104 L362 152 L320 120 L320 328 C320 334, 315 338, 309 338 L111 338 C105 338, 100 334, 100 328 L100 120 L58 152 L18 104 L86 38 Z"
                fill={swatch.fabricHex}
              />
              {/* Collar Rib */}
              <path
                d="M142 22 C168 58, 252 58, 278 22 C258 34, 162 34, 142 22 Z"
                fill={swatch.seamHex}
              />
              {/* Sleeve & Shoulder Seams */}
              <path
                d="M100 120 L86 38 M320 120 L334 38 M100 318 L320 318"
                stroke={swatch.seamHex}
                strokeWidth="1.5"
                strokeDasharray="3 3"
                fill="none"
              />
            </svg>

            {/* Live Screenprint Graphic Layer inside Torso Safe Zone */}
            <div
              className={`absolute inset-x-[27%] top-[19%] bottom-[13%] flex flex-col justify-between p-3 sm:p-4 ${swatchStyle.inkText}`}
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectIcon(getIcon('sparkles'))}
                  title="Inspect sparkles chest print icon"
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${swatchStyle.badgeBg}`}
                >
                  <IconGlyph
                    icon={getIcon('sparkles')}
                    styleType={customization.style}
                    corner={customization.corner}
                    size={15}
                    strokeWidth={customization.strokeWidth}
                    color={inkColor}
                  />
                  <span>Studio</span>
                </button>
                <span className={`font-mono text-[11px] tabular-nums ${swatchStyle.mutedText}`}>
                  026
                </span>
              </div>

              <div className="my-auto py-3 space-y-3 text-center">
                <div className="flex items-center justify-center gap-2.5 sm:gap-3">
                  {teeGraphicIcons.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => onSelectIcon(getIcon(item.name))}
                      title={`Inspect ${item.name} print icon`}
                      aria-label={`Inspect ${item.name} print icon`}
                      className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-[16px] cursor-pointer transition-transform hover:-translate-y-0.5 ${swatchStyle.badgeBg}`}
                    >
                      <IconGlyph
                        icon={getIcon(item.name)}
                        styleType={customization.style}
                        corner={customization.corner}
                        size={previewSize + 8}
                        strokeWidth={customization.strokeWidth}
                        color={inkColor}
                      />
                    </button>
                  ))}
                </div>
                <div className="space-y-0.5">
                  <div className="text-[13px] sm:text-sm font-semibold tracking-tight">
                    manusiamonyet
                  </div>
                  <div className={`font-mono text-[10px] tracking-wide ${swatchStyle.mutedText}`}>
                    OPTICAL FORM · APPAREL ARCHIVE
                  </div>
                </div>
              </div>

              <div className={`flex items-center justify-between font-mono text-[10px] ${swatchStyle.mutedText}`}>
                <span>420 GSM</span>
                <span>VECTOR 300 LPI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Stack: Canvas Tote Bag + Woven Care Label */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Canvas Tote Bag */}
          <div className="rounded-[24px] bg-[var(--surface)] p-6 flex flex-col justify-between gap-4 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">Canvas Tote Print</h3>
              <span className="font-mono text-xs text-[var(--fg-secondary)]">16 oz Duck Canvas</span>
            </div>

            <div className="flex flex-col items-center justify-center pt-1">
              {/* Tote Shoulder Straps */}
              <div className="flex items-end justify-center gap-16 h-8 w-36" aria-hidden="true">
                <div className={`w-3.5 h-8 rounded-t-full ${swatchStyle.surfaceBg} opacity-90`} />
                <div className={`w-3.5 h-8 rounded-t-full ${swatchStyle.surfaceBg} opacity-90`} />
              </div>

              {/* Tote Body */}
              <div
                className={`w-full max-w-[260px] rounded-[18px] px-5 py-6 flex flex-col items-center text-center gap-3 shadow-sm ${swatchStyle.surfaceBg} ${swatchStyle.inkText}`}
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectIcon(getIcon('layers'))}
                    aria-label="Inspect layers tote icon"
                    className={`flex h-12 w-12 items-center justify-center rounded-[14px] cursor-pointer transition-transform hover:-translate-y-0.5 ${swatchStyle.badgeBg}`}
                  >
                    <IconGlyph
                      icon={getIcon('layers')}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={26}
                      strokeWidth={customization.strokeWidth}
                      color={inkColor}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectIcon(getIcon('map-pin'))}
                    aria-label="Inspect map-pin tote icon"
                    className={`flex h-12 w-12 items-center justify-center rounded-[14px] cursor-pointer transition-transform hover:-translate-y-0.5 ${swatchStyle.badgeBg}`}
                  >
                    <IconGlyph
                      icon={getIcon('map-pin')}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={24}
                      strokeWidth={customization.strokeWidth}
                      color={inkColor}
                    />
                  </button>
                </div>

                <div className="space-y-0.5">
                  <div className="text-[14px] font-semibold tracking-tight">Carry Utility</div>
                  <div className={`font-mono text-[11px] ${swatchStyle.mutedText}`}>
                    JAKARTA · STUDIO EDITION
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Woven Garment Neck & Care Label */}
          <div className="rounded-[24px] bg-[var(--surface)] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">Woven Care &amp; Neck Label</h3>
              <span className="font-mono text-xs text-[var(--fg-secondary)]">Damask Thread</span>
            </div>

            <div className="rounded-[18px] bg-[#F6F4EE] text-[#18181B] p-4 space-y-3 shadow-sm">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold tracking-tight">manusiamonyet</span>
                <span className="font-mono text-[11px] text-[#52525B] tabular-nums">
                  100% COTTON · SIZE L
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {careIcons.map((care) => (
                  <button
                    key={care.name}
                    type="button"
                    onClick={() => onSelectIcon(getIcon(care.name))}
                    title={`Inspect ${care.name} care symbol`}
                    className="flex flex-col items-center gap-1.5 rounded-[12px] bg-[#EBE7DD] hover:bg-[#DFDACD] px-1.5 py-2.5 text-center cursor-pointer transition-colors"
                  >
                    <IconGlyph
                      icon={getIcon(care.name)}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={previewSize}
                      strokeWidth={customization.strokeWidth}
                      color={labelInkColor}
                    />
                    <span className="text-[10px] font-medium text-[#3F3F46] leading-tight whitespace-nowrap">
                      {care.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
