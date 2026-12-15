import React from 'react';
import { Search } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description, actionLabel, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-[24px] bg-[var(--surface-secondary)]/55 px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-elevated)] text-[var(--fg-secondary)] shadow-sm">
        <Search size={18} aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-[var(--fg)]">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm font-normal leading-relaxed text-[var(--fg-secondary)]">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
