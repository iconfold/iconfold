import React from 'react';
import { AppRoute } from '../types/icon';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenDonate: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDonate }) => {
  return (
    <footer className="bg-[var(--surface)] mt-auto">
      <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 px-4 md:px-6 lg:px-8 py-5 text-[13px] font-normal text-[var(--fg-secondary)]">
        <div className="flex items-center gap-2">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[var(--fg)]"
          >
            <path
              d="M6 2.5H14.5V7.5C14.5 8.88 15.62 10 17 10H21.5V18C21.5 19.93 19.93 21.5 18 21.5H6C4.07 21.5 2.5 19.93 2.5 18V6C2.5 4.07 4.07 2.5 6 2.5Z"
              fill="currentColor"
            />
            <path
              d="M15.6 2.8L21.2 8.4H17C16.23 8.4 15.6 7.77 15.6 7V2.8Z"
              fill="currentColor"
              fillOpacity="0.4"
            />
          </svg>
          <span className="font-semibold text-[var(--fg)]">IconFold</span>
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
            Example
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
