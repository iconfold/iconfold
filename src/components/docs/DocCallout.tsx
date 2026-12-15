import React from 'react';
import { AlertTriangle, Info, Lightbulb } from 'lucide-react';

export const DocCallout: React.FC<{
  variant: 'note' | 'tip' | 'warning';
  title: string;
  children: React.ReactNode;
}> = ({ variant, title, children }) => {
  const styles =
    variant === 'tip'
      ? {
          wrap: 'bg-[var(--surface-secondary)]',
          icon: (
            <Lightbulb
              size={15}
              className="text-[var(--fg)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ),
          title: 'text-[var(--fg)]',
        }
      : variant === 'warning'
        ? {
            wrap: 'bg-amber-500/12',
            icon: (
              <AlertTriangle
                size={15}
                className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
            ),
            title: 'text-amber-700 dark:text-amber-300',
          }
        : {
            wrap: 'bg-[var(--surface)]',
            icon: (
              <Info
                size={15}
                className="text-[var(--fg-secondary)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            ),
            title: 'text-[var(--fg)]',
          };

  return (
    <div className={`rounded-[20px] p-4 flex items-start gap-3 ${styles.wrap}`}>
      {styles.icon}
      <div className="min-w-0 space-y-1">
        <div className={`text-sm font-semibold ${styles.title}`}>{title}</div>
        <div className="text-[13px] font-normal leading-relaxed text-[var(--fg-secondary)]">{children}</div>
      </div>
    </div>
  );
};
