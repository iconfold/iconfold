import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ICONS } from '../data/icons';
import { IconCustomization, IconDefinition } from '../types/icon';
import { filterAndSortIcons } from '../utils/iconFilter';
import { IconGlyph } from './IconGlyph';
import { Button } from './ui/Button';
import { Dialog } from './ui/Dialog';

interface QuickSearchDialogProps {
  open: boolean;
  initialQuery: string;
  customization: IconCustomization;
  onClose: () => void;
  onSelectIcon: (icon: IconDefinition) => void;
  onSearchInExplorer: (query: string) => void;
}

export const QuickSearchDialog: React.FC<QuickSearchDialogProps> = ({
  open,
  initialQuery,
  customization,
  onClose,
  onSelectIcon,
  onSearchInExplorer,
}) => {
  const [searchText, setSearchText] = useState(initialQuery);

  useEffect(() => {
    if (open) {
      setSearchText(initialQuery);
    }
  }, [open, initialQuery]);

  const matches = useMemo(
    () =>
      filterAndSortIcons(ICONS, {
        query: searchText,
        category: 'All',
        sortBy: 'a-z',
        tier: 'all',
      }),
    [searchText],
  );

  const visibleMatches = matches.slice(0, 12);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchInExplorer(searchText);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Quick Icon Search"
      description={`Search across all ${ICONS.length} icons by name, tag, or category.`}
      maxWidthClass="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative flex items-center">
          <Search
            size={15}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-[var(--fg-secondary)]"
          />
          <input
            type="search"
            autoFocus
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search icons (e.g. arrow, terminal, shield, cart)..."
            aria-label="Quick search icons"
            className="h-11 w-full rounded-full bg-[var(--surface-secondary)] pl-10 pr-4 text-[15px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
          />
        </div>

        <div className="flex items-center justify-between text-[13px] font-normal text-[var(--fg-secondary)] tabular-nums">
          <span>
            {matches.length} {matches.length === 1 ? 'icon' : 'icons'} found
          </span>
          <span>Click any icon to inspect or export</span>
        </div>

        {visibleMatches.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[290px] overflow-y-auto pr-0.5">
            {visibleMatches.map((icon) => (
              <button
                key={icon.name}
                type="button"
                onClick={() => {
                  onSelectIcon(icon);
                  onClose();
                }}
                className="flex items-center gap-2.5 rounded-[16px] bg-[var(--surface-secondary)]/70 px-2.5 py-2 text-left hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-elevated)] text-[var(--fg)]">
                  <IconGlyph
                    icon={icon}
                    styleType={customization.style}
                    corner={customization.corner}
                    size={16}
                    strokeWidth={customization.strokeWidth}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-medium text-[var(--fg)] truncate">
                    {icon.displayName}
                  </span>
                  <span className="block text-xs font-mono font-normal text-[var(--fg-secondary)] truncate">
                    {icon.category}
                  </span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-[20px] bg-[var(--surface-secondary)]/60 py-8 text-center text-sm font-normal text-[var(--fg-secondary)]">
            No icons matched "{searchText}". Try another keyword.
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-2">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button type="submit" variant="primary" size="sm">
            <span>View in Explorer ({matches.length})</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Button>
        </div>
      </form>
    </Dialog>
  );
};
