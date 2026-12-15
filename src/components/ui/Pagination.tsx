import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
}) => {
  if (totalItems === 0) return null;

  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push('ellipsis');
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
      <p className="text-[13px] font-normal text-[var(--fg-secondary)] tabular-nums">
        Showing <span className="font-medium text-[var(--fg)]">{startIndex + 1}</span>–
        <span className="font-medium text-[var(--fg)]">{endIndex}</span> of{' '}
        <span className="font-medium text-[var(--fg)]">{totalItems}</span> icons
      </p>

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center gap-1">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg-secondary)] hover:bg-[var(--border)]/70 hover:text-[var(--fg)] disabled:opacity-40 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>

          {pages.map((p, idx) =>
            p === 'ellipsis' ? (
              <span key={`e-${idx}`} className="px-1.5 text-[13px] text-[var(--fg-muted)]">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                aria-label={`Page ${p}`}
                aria-current={p === currentPage ? 'page' : undefined}
                onClick={() => onPageChange(p)}
                className={`inline-flex h-9 min-w-[36px] px-3 items-center justify-center rounded-full text-[13px] tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  p === currentPage
                    ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                    : 'bg-[var(--surface-secondary)] font-medium text-[var(--fg-secondary)] hover:bg-[var(--border)]/70 hover:text-[var(--fg)]'
                }`}
              >
                {p}
              </button>
            ),
          )}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--fg-secondary)] hover:bg-[var(--border)]/70 hover:text-[var(--fg)] disabled:opacity-40 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
};
