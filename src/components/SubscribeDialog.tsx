import React, { useEffect, useState } from 'react';
import { Check, Crown, KeyRound } from 'lucide-react';
import { BillingCycle, SubscriptionState } from '../types/icon';
import { activateProWithKey, DEMO_LICENSE_KEY } from '../utils/subscription';
import { Button } from './ui/Button';
import { Dialog } from './ui/Dialog';
import { SegmentedControl } from './ui/SegmentedControl';

export type SubscribeDialogMode = 'subscribe' | 'key';

interface SubscribeDialogProps {
  open: boolean;
  reason?: string | null;
  initialCycle?: BillingCycle;
  initialMode?: SubscribeDialogMode;
  subscription: SubscriptionState;
  tierCounts: { all: number; free: number; pro: number };
  onClose: () => void;
  onSubscribe: (cycle: BillingCycle, email: string) => void;
  onActivateKey: (nextSubscription: SubscriptionState, key: string) => void;
  onDowngrade: () => void;
}

export const SubscribeDialog: React.FC<SubscribeDialogProps> = ({
  open,
  reason,
  initialCycle,
  initialMode,
  subscription,
  tierCounts,
  onClose,
  onSubscribe,
  onActivateKey,
  onDowngrade,
}) => {
  const [mode, setMode] = useState<SubscribeDialogMode>(initialMode ?? 'subscribe');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(
    initialCycle ?? subscription.billingCycle,
  );
  const [email, setEmail] = useState(subscription.subscriberEmail || '');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [licenseKey, setLicenseKey] = useState('');
  const [keyError, setKeyError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setMode(initialMode ?? 'subscribe');
      setBillingCycle(initialCycle ?? subscription.billingCycle);
      setEmailError(null);
      setKeyError(null);
    }
  }, [open, initialCycle, initialMode, subscription.billingCycle]);

  const isPro = subscription.role === 'pro';
  const priceText = billingCycle === 'yearly' ? '$79' : '$9';
  const cadenceText = billingCycle === 'yearly' ? '/ year' : '/ month';

  const handleActivateSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError(null);
    onSubscribe(billingCycle, trimmed);
    onClose();
  };

  const handleActivateLicense = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setKeyError('Please enter a valid email address.');
      return;
    }
    const result = activateProWithKey(licenseKey, trimmedEmail);
    if (!result.ok) {
      setKeyError(result.error);
      return;
    }
    setKeyError(null);
    onActivateKey(result.subscription, result.key);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={
        isPro
          ? 'PRO Subscription Active'
          : mode === 'key'
          ? 'Activate License Key'
          : 'Upgrade to Master Icon PRO'
      }
      description={
        reason ||
        (isPro
          ? 'Your account holds the PRO Subscriber role with full access to every icon, geometry, and export format.'
          : mode === 'key'
          ? 'Already purchased a license key? Enter your key below to unlock PRO access.'
          : 'Unlock every PRO icon, geometry preset, and production code export on subscribe.')
      }
      maxWidthClass="max-w-xl"
    >
      {isPro ? (
        <div className="space-y-5">
          <div className="rounded-[20px] bg-amber-500/12 p-4 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[15px] font-semibold text-[var(--fg)]">
                <Crown size={16} className="text-amber-500 shrink-0" aria-hidden="true" />
                <span>Role: PRO Subscriber</span>
              </div>
              <p className="text-[13px] font-normal text-[var(--fg-secondary)]">
                Subscriber:{' '}
                <span className="font-mono text-[var(--fg)]">
                  {subscription.subscriberEmail || 'pro-member@mastericons.dev'}
                </span>
              </p>
              <p className="text-[13px] font-normal text-[var(--fg-secondary)] tabular-nums">
                Billing cycle:{' '}
                <span className="capitalize font-medium text-[var(--fg)]">
                  {subscription.billingCycle}
                </span>
                {subscription.subscribedAt && (
                  <> · Active since {new Date(subscription.subscribedAt).toLocaleDateString()}</>
                )}
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
              {tierCounts.all}/{tierCounts.all} UNLOCKED
            </span>
          </div>

          <div className="space-y-2 pt-1">
            <h3 className="text-sm font-semibold text-[var(--fg)]">Active PRO entitlements</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] font-normal text-[var(--fg-secondary)]">
              <li className="flex items-center gap-2">
                <Check size={15} className="text-[var(--success)] shrink-0" aria-hidden="true" />
                <span>All {tierCounts.all} Free + PRO icons</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={15} className="text-[var(--success)] shrink-0" aria-hidden="true" />
                <span>Rounded, Standard & Sharp geometry</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={15} className="text-[var(--success)] shrink-0" aria-hidden="true" />
                <span>Bulk, Duotone, Twotone, Solid & Color</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={15} className="text-[var(--success)] shrink-0" aria-hidden="true" />
                <span>SVG, HTML, React TSX & Commercial license</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onDowngrade();
                onClose();
              }}
            >
              Switch to Free role
            </Button>
            <Button variant="primary" size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Mode Switcher: Subscribe vs I have key */}
          <div className="flex items-center justify-between gap-3 pb-1">
            <SegmentedControl<SubscribeDialogMode>
              ariaLabel="Activation method"
              size="sm"
              value={mode}
              onChange={(nextMode) => {
                setMode(nextMode);
                setEmailError(null);
                setKeyError(null);
              }}
              options={[
                { value: 'subscribe', label: 'Subscribe PRO' },
                { value: 'key', label: 'I have a key' },
              ]}
            />
            <span className="text-xs font-mono font-normal text-[var(--fg-secondary)] tabular-nums">
              {tierCounts.all} icons
            </span>
          </div>

          {mode === 'key' ? (
            <form onSubmit={handleActivateLicense} className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="license-key-input" className="block text-[13px] font-medium text-[var(--fg)]">
                    License key
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setLicenseKey(DEMO_LICENSE_KEY);
                      if (keyError) setKeyError(null);
                    }}
                    className="text-xs font-mono font-normal text-[var(--fg-secondary)] hover:text-[var(--fg)] underline cursor-pointer"
                  >
                    Fill demo key ({DEMO_LICENSE_KEY})
                  </button>
                </div>
                <input
                  id="license-key-input"
                  type="text"
                  autoFocus
                  value={licenseKey}
                  onChange={(e) => {
                    setLicenseKey(e.target.value);
                    if (keyError) setKeyError(null);
                  }}
                  placeholder="MIL-PRO-2026-DEMO"
                  className="h-10 w-full rounded-full bg-[var(--surface-secondary)] px-4 text-[15px] font-mono uppercase text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="key-subscriber-email" className="block text-[13px] font-medium text-[var(--fg)]">
                  Account email (optional)
                </label>
                <input
                  id="key-subscriber-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (keyError) setKeyError(null);
                  }}
                  placeholder="you@studio.dev"
                  className="h-10 w-full rounded-full bg-[var(--surface-secondary)] px-4 text-[15px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                />
                {keyError && <p className="text-[13px] font-normal text-[var(--danger)]">{keyError}</p>}
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  <KeyRound size={14} aria-hidden="true" />
                  <span>Activate PRO Key</span>
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleActivateSubscribe} className="space-y-5">
              {/* Billing Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-3xl font-semibold tracking-tight text-[var(--fg)]">
                      {priceText}
                    </span>
                    <span className="text-[13px] font-normal text-[var(--fg-secondary)]">{cadenceText}</span>
                    {billingCycle === 'yearly' && (
                      <span className="ml-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                        Save 27%
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] font-normal text-[var(--fg-secondary)]">
                    Instant role upgrade · Cancel or switch back to Free anytime
                  </p>
                </div>

                <SegmentedControl<BillingCycle>
                  ariaLabel="Billing cycle"
                  size="sm"
                  value={billingCycle}
                  onChange={setBillingCycle}
                  options={[
                    { value: 'monthly', label: 'Monthly' },
                    { value: 'yearly', label: 'Yearly' },
                  ]}
                />
              </div>

              {/* Free vs PRO Comparison Matrix */}
              <div className="overflow-hidden rounded-[20px] bg-[var(--surface)]">
                <table className="w-full text-left text-[13px] border-collapse">
                  <thead>
                    <tr className="bg-[var(--surface-secondary)]/70">
                      <th className="py-2.5 px-3.5 font-semibold text-[var(--fg-secondary)]">Capability</th>
                      <th className="py-2.5 px-3.5 font-semibold text-[var(--fg-secondary)]">Free Role</th>
                      <th className="py-2.5 px-3.5 font-semibold text-amber-600 dark:text-amber-400">
                        PRO Subscriber
                      </th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    <tr>
                      <td className="py-2.5 px-3.5 font-medium text-[var(--fg)]">Icon catalog</td>
                      <td className="py-2.5 px-3.5 font-normal text-[var(--fg-secondary)]">{tierCounts.free} icons</td>
                      <td className="py-2.5 px-3.5 font-medium text-[var(--fg)]">All {tierCounts.all} icons</td>
                    </tr>
                    <tr className="bg-[var(--surface-secondary)]/35">
                      <td className="py-2.5 px-3.5 font-medium text-[var(--fg)]">Corner geometry</td>
                      <td className="py-2.5 px-3.5 font-normal text-[var(--fg-secondary)]">Rounded only</td>
                      <td className="py-2.5 px-3.5 font-medium text-[var(--fg)]">
                        Rounded, Standard & Sharp
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 font-medium text-[var(--fg)]">Icon styles</td>
                      <td className="py-2.5 px-3.5 font-normal text-[var(--fg-secondary)]">Stroke & Light</td>
                      <td className="py-2.5 px-3.5 font-medium text-[var(--fg)]">
                        All 7 styles (Bulk, Duotone…)
                      </td>
                    </tr>
                    <tr className="bg-[var(--surface-secondary)]/35">
                      <td className="py-2.5 px-3.5 font-medium text-[var(--fg)]">Code export</td>
                      <td className="py-2.5 px-3.5 font-normal text-[var(--fg-secondary)]">Free icons only</td>
                      <td className="py-2.5 px-3.5 font-medium text-[var(--fg)]">
                        Unlimited SVG, HTML & React
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Subscriber Email */}
              <div className="space-y-1.5">
                <label htmlFor="subscriber-email" className="block text-[13px] font-medium text-[var(--fg)]">
                  Work email for license & receipt (optional)
                </label>
                <input
                  id="subscriber-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="you@studio.dev"
                  className="h-10 w-full rounded-full bg-[var(--surface-secondary)] px-4 text-[15px] text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                />
                {emailError && <p className="text-[13px] font-normal text-[var(--danger)]">{emailError}</p>}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-1">
                <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                  Stay on Free
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  <Crown size={14} aria-hidden="true" />
                  <span>Subscribe to PRO ({priceText})</span>
                </Button>
              </div>
            </form>
          )}
        </div>
      )}
    </Dialog>
  );
};
