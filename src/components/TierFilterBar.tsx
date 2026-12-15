import React from 'react';
import { TierFilter } from '../types/icon';

interface TierFilterBarProps {
  value: TierFilter;
  onChange: (tier: TierFilter) => void;
  counts: { all: number; free: number; pro: number };
}

export const TierFilterBar: React.FC<TierFilterBarProps> = ({ value, onChange, counts }) => {
  const isAll = value === 'all';
  const isFree = value === 'free';
  const isPro = value === 'pro';

  return (
    <div
      role="radiogroup"
      aria-label="Filter icons by tier"
      className="inline-flex h-10 items-center gap-0.5 rounded-full bg-[var(--surface-secondary)] p-[3px] shrink-0"
    >
      <button
        type="button"
        role="radio"
        aria-checked={isAll}
        onClick={() => onChange('all')}
        className={`inline-flex h-[34px] items-center justify-center rounded-full px-3.5 text-[13px] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
          isAll
            ? 'nav-active-gradient font-semibold text-[var(--fg)]'
            : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
        }`}
      >
        All
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={isFree}
        onClick={() => onChange('free')}
        className={`inline-flex h-[34px] items-center gap-1 rounded-full px-3.5 text-[13px] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
          isFree
            ? 'nav-active-gradient font-semibold text-[var(--fg)]'
            : 'font-medium text-[var(--fg)] hover:bg-[var(--surface-elevated)]/60'
        }`}
      >
        <span>Free</span>
        <span
          className={`font-mono text-xs font-normal tabular-nums ${
            isFree ? 'opacity-85' : 'text-[var(--fg-secondary)]'
          }`}
        >
          ({counts.free})
        </span>
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={isPro}
        onClick={() => onChange('pro')}
        className={`inline-flex h-[34px] items-center gap-1.5 rounded-full px-3.5 text-[13px] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
          isPro
            ? 'nav-active-gradient font-semibold text-[var(--fg)]'
            : 'font-medium text-[var(--fg)] hover:bg-[var(--surface-elevated)]/60'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full shrink-0 ${
            isPro
              ? 'bg-zinc-900 dark:bg-zinc-100'
              : 'bg-zinc-700 dark:bg-zinc-300'
          }`}
        />
        <span>PRO</span>
        <span
          className={`font-mono text-xs font-normal tabular-nums ${
            isPro ? 'opacity-85' : 'text-[var(--fg-secondary)]'
          }`}
        >
          ({counts.pro})
        </span>
      </button>
    </div>
  );
};
