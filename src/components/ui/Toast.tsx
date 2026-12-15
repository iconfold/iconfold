import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastItem {
  id: string;
  message: string;
  detail?: string;
  variant?: 'success' | 'info';
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 rounded-[20px] bg-[var(--surface-elevated)] px-4 py-3 shadow-xl"
        >
          {toast.variant === 'info' ? (
            <Info size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          ) : (
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--success)]" aria-hidden="true" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[var(--fg)]">{toast.message}</p>
            {toast.detail && <p className="mt-0.5 text-xs font-normal text-[var(--fg-secondary)] truncate">{toast.detail}</p>}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--fg-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--fg)] cursor-pointer"
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
};
