import React from 'react';
import { ChevronDown, Search, X } from 'lucide-react';

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  shortcutHint?: string;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ value, onChange, onClear, shortcutHint, className = '', placeholder = 'Search icons…', ...rest }, ref) => {
    return (
      <div className={`relative flex items-center ${className}`}>
        <Search
          size={15}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 text-[var(--fg-muted)]"
        />
        <input
          ref={ref}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={rest['aria-label'] ?? 'Search icons'}
          className={`h-10 w-full rounded-full bg-[var(--surface-secondary)] pl-9 ${
            value ? 'pr-9' : 'pr-3 sm:pr-14'
          } text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] transition-colors duration-150 hover:bg-[var(--border)]/65 focus:outline-none focus:bg-[var(--surface-elevated)] focus:ring-2 focus:ring-[var(--accent-soft)] [&::-webkit-search-cancel-button]:hidden`}
          {...rest}
        />
        <div className="absolute right-2.5 flex items-center gap-1.5">
          {value ? (
            <button
              type="button"
              onClick={() => {
                onChange('');
                onClear?.();
              }}
              aria-label="Clear search"
              className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--fg-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
            >
              <X size={14} aria-hidden="true" />
            </button>
          ) : (
            shortcutHint && (
              <kbd className="hidden sm:inline-flex h-5 items-center rounded-full bg-[var(--surface-elevated)] px-2 font-mono text-xs font-medium text-[var(--fg-secondary)]">
                {shortcutHint}
              </kbd>
            )
          )}
        </div>
      </div>
    );
  },
);

SearchInput.displayName = 'SearchInput';

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({ label, className = '', children, ...rest }) => {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      {label && <span className="sr-only">{label}</span>}
      <select
        aria-label={rest['aria-label'] ?? label}
        className="h-10 appearance-none rounded-full bg-[var(--surface-secondary)] pl-4 pr-8 text-[13px] font-medium text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--border)]/65 focus:outline-none focus:bg-[var(--surface-elevated)] focus:ring-2 focus:ring-[var(--accent-soft)] cursor-pointer"
        {...rest}
      >
        {children}
      </select>
      <ChevronDown
        size={14}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 text-[var(--fg-muted)]"
      />
    </div>
  );
};
