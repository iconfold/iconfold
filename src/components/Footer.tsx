import React from 'react';
import { AppRoute } from '../types/icon';
import { MonkeyLogo } from './MonkeyLogo';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDonate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDonate }) => {
  return (
    <footer className="bg-[var(--surface)] mt-auto">
      <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 px-4 md:px-6 lg:px-8 py-5 text-[13px] font-normal text-[var(--fg-secondary)]">
        <div className="flex items-center gap-2">
          <MonkeyLogo size={20} className="shrink-0 text-[var(--fg)]" />
          <span className="font-semibold text-[var(--fg)]">manusiamonyet</span>
          <span aria-hidden="true">·</span>
          <span>MIT Open Source License</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => onNavigate('explorer')}
            className="font-medium hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            Icons
          </button>
          <button
            type="button"
            onClick={() => onNavigate('preview')}
            className="font-medium hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            Use Case
          </button>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="font-medium hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            Pricing
          </button>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="font-medium hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => onNavigate('docs')}
            className="font-medium hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            Documentation
          </button>
          <button
            type="button"
            onClick={onOpenDonate}
            className="font-medium hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            Support
          </button>
        </nav>
      </div>
    </footer>
  );
};
