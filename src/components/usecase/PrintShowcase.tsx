import React from 'react';
import { IconCustomization, IconDefinition } from '../../types/icon';
import { resolveMediumInkColor } from '../../utils/useCaseShowcase';
import { IconGlyph } from '../IconGlyph';

interface PrintShowcaseProps {
  customization: IconCustomization;
  getIcon: (name: string) => IconDefinition;
  onSelectIcon: (icon: IconDefinition) => void;
}

export const PrintShowcase: React.FC<PrintShowcaseProps> = ({
  customization,
  getIcon,
  onSelectIcon,
}) => {
  const paperInk = resolveMediumInkColor(customization.color, '#18181B');

  const posterSpecimenIcons = [
    { name: 'globe', label: 'Identity' },
    { name: 'layers', label: 'Offset Layers' },
    { name: 'camera', label: 'Editorial' },
    { name: 'music', label: 'Sound' },
    { name: 'sparkles', label: 'Foil Press' },
    { name: 'zap', label: 'Kinetic' },
  ];

  const eventMetaRows = [
    { icon: 'calendar', text: '14 Nov 2026' },
    { icon: 'clock', text: '18:00 – 22:00' },
    { icon: 'map-pin', text: 'Design Hall' },
  ];

  const stationeryIcons = [
    { icon: 'mail', text: 'studio@manusiamonyet.design' },
    { icon: 'globe', text: 'manusiamonyet.design' },
    { icon: 'phone', text: '+62 21 550 0192' },
    { icon: 'send', text: 'Press & Commissions' },
  ];

  const opticalPrintSizes = [
    { pt: '12pt', px: 12 },
    { pt: '16pt', px: 16 },
    { pt: '24pt', px: 24 },
    { pt: '32pt', px: 32 },
  ];

  return (
    <section aria-labelledby="usecase-print-heading" className="space-y-4">
      <div className="space-y-1">
        <h2
          id="usecase-print-heading"
          className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]"
        >
          02. Print Design &amp; Editorial
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-[13px] font-normal text-[var(--fg-secondary)]">
          <span>A3 Posters</span>
          <span aria-hidden="true">·</span>
          <span>Stationery</span>
          <span aria-hidden="true">·</span>
          <span>Point Scaling</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: A3 Exhibition Poster on Uncoated Paper */}
        <div className="lg:col-span-7 rounded-[24px] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">A3 Exhibition Poster</h3>
              <p className="text-[13px] font-normal text-[var(--fg-secondary)]">
                Registration crop marks with crisp vector ink weights on uncoated stock
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--fg-secondary)] shrink-0">
              297 × 420 mm
            </span>
          </div>

          <div className="relative rounded-[18px] bg-[#F5F2EB] text-[#18181B] p-6 sm:p-8 shadow-sm space-y-6">
            {/* Corner Print Registration Marks */}
            <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A]" aria-hidden="true">
              <span>+ CROP 01</span>
              <span>MUNKEN POLAR 240 GSM · {customization.corner.toUpperCase()}</span>
              <span>+ CROP 02</span>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[#52525B]">
                Annual Print &amp; Typography Symposium
              </div>
              <h4 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#18181B] max-w-lg text-balance">
                Geometry That Holds Ink from 12pt Type to Wall Scale
              </h4>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {posterSpecimenIcons.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onSelectIcon(getIcon(item.name))}
                  title={`Inspect ${item.name} print icon`}
                  className="flex flex-col items-center justify-center gap-2 rounded-[14px] bg-[#EAE6DC] hover:bg-[#DFD9CC] py-4 px-2 cursor-pointer transition-colors"
                >
                  <IconGlyph
                    icon={getIcon(item.name)}
                    styleType={customization.style}
                    corner={customization.corner}
                    size={26}
                    strokeWidth={customization.strokeWidth}
                    color={paperInk}
                  />
                  <span className="text-[11px] font-medium text-[#3F3F46] whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                {eventMetaRows.map((row) => (
                  <button
                    key={row.icon}
                    type="button"
                    onClick={() => onSelectIcon(getIcon(row.icon))}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#27272A] hover:opacity-70 cursor-pointer transition-opacity"
                  >
                    <IconGlyph
                      icon={getIcon(row.icon)}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={15}
                      strokeWidth={customization.strokeWidth}
                      color={paperInk}
                    />
                    <span>{row.text}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectIcon(getIcon('arrow-up-right'))}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#18181B] px-3.5 py-1.5 text-xs font-medium text-[#FAFAFA] hover:bg-[#27272A] cursor-pointer transition-colors"
              >
                <span>Register Seat</span>
                <IconGlyph
                  icon={getIcon('arrow-up-right')}
                  styleType={customization.style}
                  corner={customization.corner}
                  size={14}
                  strokeWidth={customization.strokeWidth}
                  color="#FAFAFA"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Stack: Stationery Business Card + Point Scale Proof */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Editorial Business Card */}
          <div className="rounded-[24px] bg-[var(--surface)] p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">Studio Stationery</h3>
              <span className="font-mono text-xs text-[var(--fg-secondary)]">85 × 55 mm</span>
            </div>

            <div className="rounded-[18px] bg-[#1B1B1F] text-[#FAFAFA] p-5 space-y-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[15px] font-semibold tracking-tight">manusiamonyet</div>
                  <div className="text-xs text-[#A1A1AA]">Print &amp; Brand Systems</div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectIcon(getIcon('bookmark'))}
                  aria-label="Inspect bookmark icon"
                  className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#2A2A31] hover:bg-[#35353E] cursor-pointer transition-colors"
                >
                  <IconGlyph
                    icon={getIcon('bookmark')}
                    styleType={customization.style}
                    corner={customization.corner}
                    size={18}
                    strokeWidth={customization.strokeWidth}
                    color={resolveMediumInkColor(customization.color, '#FAFAFA')}
                  />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {stationeryIcons.map((entry) => (
                  <button
                    key={entry.icon}
                    type="button"
                    onClick={() => onSelectIcon(getIcon(entry.icon))}
                    className="flex items-center gap-2.5 text-left text-[13px] text-[#E4E4E7] hover:text-white cursor-pointer transition-colors"
                  >
                    <IconGlyph
                      icon={getIcon(entry.icon)}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={14}
                      strokeWidth={customization.strokeWidth}
                      color={resolveMediumInkColor(customization.color, '#FAFAFA')}
                    />
                    <span className="truncate font-mono text-xs">{entry.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Optical Print Point Scale Proof */}
          <div className="rounded-[24px] bg-[var(--surface)] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">Print Scale Proof</h3>
              <span className="font-mono text-xs text-[var(--fg-secondary)] tabular-nums">
                {customization.strokeWidth}px stroke
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {opticalPrintSizes.map((scale) => (
                <button
                  key={scale.pt}
                  type="button"
                  onClick={() => onSelectIcon(getIcon('file-text'))}
                  title={`Inspect icon at ${scale.pt}`}
                  className="flex flex-col items-center justify-end gap-2.5 rounded-[16px] bg-[var(--surface-elevated)] hover:bg-[var(--surface-secondary)] p-3 h-24 cursor-pointer transition-colors"
                >
                  <div className="flex-1 flex items-center justify-center text-[var(--fg)]">
                    <IconGlyph
                      icon={getIcon('file-text')}
                      styleType={customization.style}
                      corner={customization.corner}
                      size={scale.px}
                      strokeWidth={customization.strokeWidth}
                      color={customization.color}
                    />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[var(--fg-secondary)] tabular-nums">
                    {scale.pt}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
