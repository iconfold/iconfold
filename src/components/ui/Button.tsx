import React from 'react';

export type ButtonVariant = 'primary' | 'outline' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-3d-primary',
  outline:
    'bg-[var(--surface-secondary)] text-[var(--fg)] hover:bg-[var(--border)]/70',
  secondary:
    'bg-[var(--surface-secondary)] text-[var(--fg)] hover:bg-[var(--border)]/65',
  ghost:
    'bg-transparent text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-secondary)]',
  destructive:
    'bg-[var(--danger)] text-white hover:opacity-90',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[13px] rounded-full gap-1.5',
  md: 'h-10 px-4 text-sm rounded-full gap-2',
  lg: 'h-11 px-5 text-[15px] rounded-full gap-2',
  icon: 'h-10 w-10 p-0 rounded-full justify-center',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'outline', size = 'md', loading = false, disabled, className = '', children, ...rest }, ref) => {
    return (
      <button
        ref={ref}
        type={rest.type ?? 'button'}
        disabled={disabled || loading}
        className={`inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...rest}
      >
        {loading && (
          <svg
            className="animate-spin h-3.5 w-3.5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        )}
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
