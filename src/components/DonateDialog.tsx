import React, { useState } from 'react';
import { Check, Heart } from 'lucide-react';
import { Button } from './ui/Button';
import { Dialog } from './ui/Dialog';

interface DonateDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (amount: number) => void;
}

const TIERS = [
  { amount: 5, label: 'Coffee', detail: 'Supports weekly maintenance' },
  { amount: 15, label: 'Supporter', detail: 'Funds new icon batches' },
  { amount: 50, label: 'Studio', detail: 'Sponsors open-source releases' },
];

export const DonateDialog: React.FC<DonateDialogProps> = ({ open, onClose, onSuccess }) => {
  const [selectedAmount, setSelectedAmount] = useState(15);
  const [submitted, setSubmitted] = useState(false);

  const handleConfirm = () => {
    setSubmitted(true);
    onSuccess(selectedAmount);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Support Master Icon Library"
      description="All icons are free and MIT-licensed. Contributions fund new dual-style icon releases and documentation."
      maxWidthClass="max-w-md"
    >
      {submitted ? (
        <div className="flex flex-col items-center py-6 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--success-soft)] text-[var(--success)]">
            <Check size={18} aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-base font-semibold text-[var(--fg)]">Thank you for your support</h3>
          <p className="mt-1 text-sm font-normal text-[var(--fg-secondary)]">
            Your ${selectedAmount} pledge helps keep the library open and maintained.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            {TIERS.map((tier) => {
              const active = selectedAmount === tier.amount;
              return (
                <button
                  key={tier.amount}
                  type="button"
                  onClick={() => setSelectedAmount(tier.amount)}
                  className={`flex flex-col items-start rounded-[18px] p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    active
                      ? 'nav-active-gradient'
                      : 'bg-[var(--surface-secondary)]/75 hover:bg-[var(--surface-secondary)]'
                  }`}
                >
                  <span className="font-mono text-lg font-semibold text-[var(--fg)] tabular-nums">
                    ${tier.amount}
                  </span>
                  <span className="mt-0.5 text-[13px] font-semibold text-[var(--fg)]">{tier.label}</span>
                  <span className="mt-1 text-xs font-normal leading-snug text-[var(--fg-secondary)]">{tier.detail}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-[18px] bg-[var(--surface-secondary)]/65 px-4 py-3 text-[13px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            100% open-source under the MIT License. Commercial & personal projects supported without attribution requirements.
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirm}>
              <Heart size={13} aria-hidden="true" />
              <span>Support with ${selectedAmount}</span>
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  );
};
