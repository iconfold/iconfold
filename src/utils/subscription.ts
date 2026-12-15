import { BillingCycle, CornerFamily, IconStyle, IconTier, SubscriptionState, UserRole } from '../types/icon';

export const SUBSCRIPTION_STORAGE_KEY = 'mil-subscription-v1';

export const DEFAULT_SUBSCRIPTION: SubscriptionState = {
  role: 'free',
  billingCycle: 'yearly',
  subscriberEmail: '',
  subscribedAt: null,
};

/**
 * Rounded Stroke (including Border/Light stroke variants) is free for everyone.
 * All other geometry/style combinations require an active Pro subscription.
 */
export function isStyleFree(corner: CornerFamily, style: IconStyle): boolean {
  return corner === 'rounded' && (style === 'stroke' || style === 'light');
}

export interface AccessCheckResult {
  allowed: boolean;
  reason: 'ok' | 'pro-icon' | 'pro-style';
}

export function canAccessIconExport(
  role: UserRole,
  iconTier: IconTier,
  corner: CornerFamily,
  style: IconStyle,
): AccessCheckResult {
  if (role === 'pro') {
    return { allowed: true, reason: 'ok' };
  }
  if (iconTier === 'pro') {
    return { allowed: false, reason: 'pro-icon' };
  }
  if (!isStyleFree(corner, style)) {
    return { allowed: false, reason: 'pro-style' };
  }
  return { allowed: true, reason: 'ok' };
}

export function createProSubscription(billingCycle: BillingCycle, subscriberEmail: string): SubscriptionState {
  return {
    role: 'pro',
    billingCycle,
    subscriberEmail: subscriberEmail.trim() || 'pro-member@mastericons.dev',
    subscribedAt: new Date().toISOString(),
  };
}

export function downgradeToFree(prev: SubscriptionState): SubscriptionState {
  return {
    ...prev,
    role: 'free',
    subscribedAt: null,
  };
}

export function loadSubscriptionState(): SubscriptionState {
  if (typeof window === 'undefined') return DEFAULT_SUBSCRIPTION;
  try {
    const raw = window.localStorage.getItem(SUBSCRIPTION_STORAGE_KEY);
    if (!raw) return DEFAULT_SUBSCRIPTION;
    const parsed = JSON.parse(raw) as Partial<SubscriptionState>;
    return {
      role: parsed.role === 'pro' ? 'pro' : 'free',
      billingCycle: parsed.billingCycle === 'monthly' ? 'monthly' : 'yearly',
      subscriberEmail: typeof parsed.subscriberEmail === 'string' ? parsed.subscriberEmail : '',
      subscribedAt: typeof parsed.subscribedAt === 'string' ? parsed.subscribedAt : null,
    };
  } catch {
    return DEFAULT_SUBSCRIPTION;
  }
}

export function saveSubscriptionState(state: SubscriptionState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export type PricingPlanId = 'free' | 'pro' | 'team';

export interface PricingPlanMeta {
  id: PricingPlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  seatsLabel: string;
}

export const PRICING_PLANS: Record<PricingPlanId, PricingPlanMeta> = {
  free: {
    id: 'free',
    name: 'Free',
    tagline: 'Essential icons in Rounded Stroke & Light for open-source and personal builds.',
    monthlyPrice: 0,
    yearlyPrice: 0,
    seatsLabel: '1 seat · MIT License',
  },
  pro: {
    id: 'pro',
    name: 'PRO',
    tagline: 'Complete catalog, all 3 corner geometries, all 7 styles, and commercial exports.',
    monthlyPrice: 9,
    yearlyPrice: 79,
    seatsLabel: '1 seat · Commercial License',
  },
  team: {
    id: 'team',
    name: 'Team',
    tagline: 'Multi-seat commercial licensing and shared design-system presets for studios.',
    monthlyPrice: 24,
    yearlyPrice: 219,
    seatsLabel: 'Up to 10 seats · Org License',
  },
};

export interface PlanPriceDisplay {
  amountText: string;
  cadenceText: string;
  savePercent: number;
  yearlyEquivalentMonthly: string | null;
}

export function getPlanPriceDisplay(
  planId: PricingPlanId,
  billingCycle: BillingCycle,
): PlanPriceDisplay {
  const plan = PRICING_PLANS[planId];
  if (plan.monthlyPrice === 0) {
    return {
      amountText: '$0',
      cadenceText: '/ forever',
      savePercent: 0,
      yearlyEquivalentMonthly: null,
    };
  }

  const annualFull = plan.monthlyPrice * 12;
  const savePercent = Math.round(((annualFull - plan.yearlyPrice) / annualFull) * 100);

  if (billingCycle === 'yearly') {
    const perMonth = (plan.yearlyPrice / 12).toFixed(2).replace(/\.00$/, '');
    return {
      amountText: `$${plan.yearlyPrice}`,
      cadenceText: '/ year',
      savePercent,
      yearlyEquivalentMonthly: `$${perMonth}/mo billed yearly`,
    };
  }

  return {
    amountText: `$${plan.monthlyPrice}`,
    cadenceText: '/ month',
    savePercent,
    yearlyEquivalentMonthly: null,
  };
}

export const DEMO_LICENSE_KEY = 'MIL-PRO-2026-DEMO';

export function validateLicenseKey(rawKey: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const normalized = rawKey.trim().toUpperCase();
  if (!normalized) {
    return { valid: false, normalized, error: 'Please enter your license key.' };
  }
  const pattern = /^(MIL|MASTER)-[A-Z0-9]{3,6}-[A-Z0-9]{4}(-[A-Z0-9]{4})?$/;
  if (!pattern.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Invalid key format. Use e.g. MIL-PRO-2026-DEMO.',
    };
  }
  return { valid: true, normalized };
}

export function activateProWithKey(
  rawKey: string,
  subscriberEmail = '',
): { ok: true; subscription: SubscriptionState; key: string } | { ok: false; error: string } {
  const check = validateLicenseKey(rawKey);
  if (!check.valid) {
    return { ok: false, error: check.error || 'Invalid license key.' };
  }
  return {
    ok: true,
    key: check.normalized,
    subscription: createProSubscription(
      'yearly',
      subscriberEmail.trim() || `key:${check.normalized.toLowerCase()}`,
    ),
  };
}


