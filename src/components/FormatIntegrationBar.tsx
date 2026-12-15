import React from 'react';
import { IntegrationFormat } from '../types/icon';
import { INTEGRATION_FORMATS } from '../utils/codeGenerator';

interface FormatIntegrationBarProps {
  value: IntegrationFormat;
  onChange: (format: IntegrationFormat) => void;
  ariaLabel?: string;
  compact?: boolean;
  singleRow?: boolean;
}

export const FormatIntegrationBar: React.FC<FormatIntegrationBarProps> = ({
  value,
  onChange,
  ariaLabel = 'Formats and integration',
  compact = false,
  singleRow = false,
}) => {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={
        singleRow
          ? 'flex flex-nowrap items-center gap-1.5 overflow-x-auto'
          : 'flex flex-wrap items-center gap-1.5'
      }
    >
      {INTEGRATION_FORMATS.map((fmt) => {
        const active = value === fmt.id;
        return (
          <button
            key={fmt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(fmt.id)}
            className={`inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              compact ? 'h-8 px-3.5 text-[13px]' : 'h-9 px-4 text-[13px]'
            } ${
              active
                ? 'nav-active-gradient text-[var(--fg)] font-semibold'
                : 'bg-[var(--surface-secondary)] text-[var(--fg-secondary)] font-medium hover:text-[var(--fg)] hover:bg-[var(--border)]/70'
            }`}
          >
            {fmt.label}
          </button>
        );
      })}
    </div>
  );
};
