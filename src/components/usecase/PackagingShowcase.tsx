import React from 'react';
import { IconCustomization, IconDefinition } from '../../types/icon';
import { resolveMediumInkColor } from '../../utils/useCaseShowcase';
import { IconGlyph } from '../IconGlyph';

interface PackagingShowcaseProps {
  customization: IconCustomization;
  previewSize: number;
  getIcon: (name: string) => IconDefinition;
  onSelectIcon: (icon: IconDefinition) => void;
}

export const PackagingShowcase: React.FC<PackagingShowcaseProps> = ({
  customization,
  previewSize,
  getIcon,
  onSelectIcon,
}) => {
  const thermalInk = resolveMediumInkColor(customization.color, '#18181B');
  const plaqueInk = resolveMediumInkColor(customization.color, '#FAFAFA');

  const handlingSymbols = [
    { name: 'arrow-up', label: 'This Way Up' },
    { name: 'shield-check', label: 'Fragile' },
    { name: 'cloud', label: 'Keep Dry' },
    { name: 'sun', label: 'Away Heat' },
    { name: 'box', label: 'Stack Max 4' },
    { name: 'check-circle', label: 'QC Passed' },
  ];

  const directionalSigns = [
    { icon: 'arrow-left', title: 'Print Studio', floor: 'Wing A · 02' },
    { icon: 'arrow-up-right', title: 'Apparel Atelier', floor: 'Wing B · 03' },
    { icon: 'arrow-right', title: 'Pickup Counter', floor: 'Lobby · 01' },
  ];

  const facilitySigns = [
    { icon: 'clock', label: '09:00–19:00' },
    { icon: 'mic', label: 'Audio Booth' },
    { icon: 'volume-x', label: 'Quiet Zone' },
    { icon: 'lock', label: 'Staff Access' },
  ];

  return (
    <section aria-labelledby="usecase-packaging-heading" className="space-y-4">
      <div className="space-y-1">
        <h2
          id="usecase-packaging-heading"
          className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]"
        >
          03. Packaging &amp; Signage
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-[13px] font-normal text-[var(--fg-secondary)]">
          <span>Shipping Labels</span>
          <span aria-hidden="true">·</span>
          <span>Handling Icons</span>
          <span aria-hidden="true">·</span>
          <span>Wayfinding</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Kraft Carton + Thermal Shipping Spec Label */}
        <div className="lg:col-span-6 rounded-[24px] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">Parcel &amp; Thermal Label</h3>
              <p className="text-[13px] font-normal text-[var(--fg-secondary)]">
                High-contrast thermal shipping pictograms on corrugated kraft packaging
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--fg-secondary)] tabular-nums shrink-0">
              203 DPI
            </span>
          </div>

          <div className="rounded-[20px] bg-[#C8B18E] p-4 sm:p-5 shadow-sm">
            <div className="rounded-[14px] bg-[#FAF9F5] text-[#18181B] p-5 space-y-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] font-semibold tracking-wide text-[#52525B]">
                    DISPATCH · STUDIO FULFILLMENT
                  </div>
                  <div className="text-lg font-semibold tracking-tight text-[#18181B]">
                    manusiamonyet · Parcel #048
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="text-sm font-semibold">1.42 KG</div>
                  <div className="text-[11px] text-[#52525B]">BOX B4</div>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {handlingSymbols.map((sym) => (
                  <button
                    key={sym.name}
                    type="button"
                    onClick={() => onSelectIcon(getIcon(sym.name))}
                    title={`Inspect ${sym.name} handling icon`}
                    className="flex flex-col items-center gap-1.5 rounded-[12px] bg-[#EFECE3] hover:bg-[#E4DFD2] p-2.5 text-center cursor-pointer transition-colors"
                  >
                    <IconGlyph
                      icon={getIcon(sym.name)}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={previewSize + 2}
                      strokeWidth={customization.strokeWidth}
                      color={thermalInk}
                    />
                    <span className="text-[10px] font-medium text-[#27272A] leading-tight whitespace-nowrap">
                      {sym.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Clean Barcode Strip */}
              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="flex items-end gap-[2px] h-7 flex-1 max-w-[190px]" aria-hidden="true">
                  {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 2, 3, 1, 2].map(
                    (w, idx) => (
                      <span
                        key={idx}
                        className={`bg-[#18181B] h-full inline-block ${
                          w === 1 ? 'w-[1.5px]' : w === 2 ? 'w-[3px]' : w === 3 ? 'w-[4.5px]' : 'w-[6px]'
                        }`}
                      />
                    ),
                  )}
                </div>
                <span className="font-mono text-xs text-[#3F3F46] tabular-nums">
                  MM-2026-048-JKT
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Architectural Wayfinding & Storefront Signage */}
        <div className="lg:col-span-6 rounded-[24px] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">Wayfinding &amp; Door Signage</h3>
              <p className="text-[13px] font-normal text-[var(--fg-secondary)]">
                Anodized architectural plaques built for distance readability
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--fg-secondary)] shrink-0">
              Laser Cut
            </span>
          </div>

          <div className="rounded-[20px] bg-[#111114] text-[#FAFAFA] p-5 sm:p-6 space-y-5 shadow-sm flex-1 flex flex-col justify-between">
            <div className="space-y-2.5">
              {directionalSigns.map((sign) => (
                <button
                  key={sign.title}
                  type="button"
                  onClick={() => onSelectIcon(getIcon(sign.icon))}
                  className="flex w-full items-center justify-between gap-3 rounded-[14px] bg-[#202026] hover:bg-[#2B2B33] px-4 py-3 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#111114]">
                      <IconGlyph
                        icon={getIcon(sign.icon)}
                        styleType={customization.style}
                        corner={customization.corner}
                        size={previewSize + 2}
                        strokeWidth={customization.strokeWidth}
                        color={plaqueInk}
                      />
                    </span>
                    <span className="text-[15px] font-semibold truncate">{sign.title}</span>
                  </div>
                  <span className="font-mono text-xs text-[#A1A1AA] shrink-0 tabular-nums">
                    {sign.floor}
                  </span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {facilitySigns.map((fac) => (
                <button
                  key={fac.icon}
                  type="button"
                  onClick={() => onSelectIcon(getIcon(fac.icon))}
                  className="flex items-center justify-center gap-2 rounded-[12px] bg-[#202026] hover:bg-[#2B2B33] px-3 py-2.5 text-xs font-medium text-[#E4E4E7] cursor-pointer transition-colors whitespace-nowrap"
                >
                  <IconGlyph
                    icon={getIcon(fac.icon)}
                    styleType={customization.style}
                    corner={customization.corner}
                    size={15}
                    strokeWidth={customization.strokeWidth}
                    color={plaqueInk}
                  />
                  <span>{fac.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
