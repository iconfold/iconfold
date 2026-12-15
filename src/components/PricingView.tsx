import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Crown, Minus } from 'lucide-react';
import { ICONS } from '../data/icons';
import {
  AppRoute,
  BillingCycle,
  CornerFamily,
  IconDefinition,
  IconStyle,
  SubscriptionState,
} from '../types/icon';
import { INTEGRATION_FORMATS } from '../utils/codeGenerator';
import { getPlanPriceDisplay, PRICING_PLANS } from '../utils/subscription';
import { IconGlyph } from './IconGlyph';
import { Button } from './ui/Button';
import { SegmentedControl } from './ui/SegmentedControl';

interface PricingViewProps {
  subscription: SubscriptionState;
  tierCounts: { all: number; free: number; pro: number };
  onNavigate: (route: AppRoute) => void;
  onOpenSubscribe: (reason?: string, cycle?: BillingCycle) => void;
  onDowngrade: () => void;
}

const PREVIEW_ICON_NAMES = [
  'sparkles',
  'shield-check',
  'terminal',
  'layers',
  'folder-open',
  'cpu',
] as const;

const PRO_STYLE_DEMOS: {
  id: string;
  label: string;
  corner: CornerFamily;
  style: IconStyle;
}[] = [
  { id: 'duotone', label: 'Rounded · Duotone', corner: 'rounded', style: 'duotone' },
  { id: 'bulk', label: 'Standard · Bulk', corner: 'standard', style: 'bulk' },
  { id: 'sharp-solid', label: 'Sharp · Solid', corner: 'sharp', style: 'solid' },
  { id: 'color', label: 'Rounded · Color', corner: 'rounded', style: 'color' },
];

const FAQS = [
  {
    q: 'What is included in the Free plan?',
    a: 'You get instant access to all Free icons in Rounded Stroke and Light weights, Draw-to-Search, and copyable code snippets across all 11 supported frameworks under the MIT license.',
  },
  {
    q: 'What unlocks when upgrading to PRO?',
    a: 'PRO unlocks the entire catalog including all PRO icons, Standard and Sharp corner families, plus Solid, Duotone, Twotone, Bulk, and Color styles with commercial multi-project rights.',
  },
  {
    q: 'Can I switch billing cycles or return to Free later?',
    a: 'Yes. You can switch between Monthly and Yearly billing or revert to the Free tier anytime without losing your saved customization preferences.',
  },
  {
    q: 'Which frameworks are supported in code exports?',
    a: 'Every plan exports clean output for Web SVG/HTML, React, Preact, React Native, Vue, Svelte, Astro, Hono JSX, Flutter, Angular, and Static SVG assets.',
  },
];

export const PricingView: React.FC<PricingViewProps> = ({
  subscription,
  tierCounts,
  onNavigate,
  onOpenSubscribe,
  onDowngrade,
}) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(subscription.billingCycle);
  const [proDemoId, setProDemoId] = useState<string>(PRO_STYLE_DEMOS[0].id);

  const isPro = subscription.role === 'pro';
  const freeDisplay = getPlanPriceDisplay('free', billingCycle);
  const proDisplay = getPlanPriceDisplay('pro', billingCycle);
  const teamDisplay = getPlanPriceDisplay('team', billingCycle);

  const previewIcons = useMemo(() => {
    const byName = new Map(ICONS.map((icon) => [icon.name, icon]));
    return PREVIEW_ICON_NAMES.map((name) => byName.get(name)).filter(
      (icon): icon is IconDefinition => Boolean(icon),
    );
  }, []);

  const activeProDemo =
    PRO_STYLE_DEMOS.find((item) => item.id === proDemoId) ?? PRO_STYLE_DEMOS[0];

  const comparisonRows = useMemo(
    () => [
      {
        label: 'Icon catalog',
        free: `${tierCounts.free} Free icons`,
        pro: `All ${tierCounts.all} icons`,
        team: `All ${tierCounts.all} icons`,
      },
      {
        label: 'Corner geometry',
        free: 'Rounded only',
        pro: 'Rounded, Standard & Sharp',
        team: 'Rounded, Standard & Sharp',
      },
      {
        label: 'Visual styles',
        free: 'Stroke & Light (2)',
        pro: 'All 7 styles',
        team: 'All 7 styles',
      },
      {
        label: 'Framework exports',
        free: `${INTEGRATION_FORMATS.length} formats (Free icons)`,
        pro: `${INTEGRATION_FORMATS.length} formats (Unlimited)`,
        team: `${INTEGRATION_FORMATS.length} formats (Unlimited)`,
      },
      {
        label: 'Draw-to-Search grid',
        free: true,
        pro: true,
        team: true,
      },
      {
        label: 'Commercial license & seats',
        free: 'MIT · 1 user',
        pro: 'Commercial · 1 seat',
        team: 'Commercial · Up to 10 seats',
      },
      {
        label: 'Shared workspace presets',
        free: false,
        pro: false,
        team: true,
      },
    ],
    [tierCounts.all, tierCounts.free],
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 py-10 md:py-14 space-y-16">
      {/* 1. Pricing Header & Billing Toggle */}
      <section aria-labelledby="pricing-heading" className="mx-auto max-w-[740px] text-center space-y-5">
        <div className="text-[13px] font-medium tracking-wide text-[var(--fg-secondary)]">
          Pricing · {tierCounts.all} icons · {INTEGRATION_FORMATS.length} framework exports
        </div>

        <h1
          id="pricing-heading"
          className="text-4xl sm:text-[44px] lg:text-[48px] font-semibold tracking-[-0.025em] leading-[1.1] text-[var(--fg)] text-balance"
        >
          Simple, transparent pricing for every interface
        </h1>

        <p className="font-sans text-[15px] sm:text-base font-normal text-[var(--fg-secondary)] max-w-[56ch] mx-auto leading-relaxed">
          Start free with {tierCounts.free} Rounded Stroke icons or unlock all {tierCounts.all}{' '}
          icons, 3 corner geometries, and 7 visual styles across your workflow.
        </p>

        {/* Billing Cycle Switcher */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <SegmentedControl<BillingCycle>
            ariaLabel="Billing cycle"
            size="md"
            value={billingCycle}
            onChange={setBillingCycle}
            options={[
              { value: 'monthly', label: 'Monthly' },
              { value: 'yearly', label: 'Yearly' },
            ]}
          />
          <span className="text-[13px] font-medium text-[var(--fg-secondary)] tabular-nums">
            Save {proDisplay.savePercent}% on annual PRO billing
          </span>
        </div>

        {/* Active PRO Status Banner */}
        {isPro && (
          <div className="mx-auto max-w-[580px] rounded-[22px] bg-amber-500/12 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-2.5 min-w-0">
              <Crown size={17} className="text-amber-500 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[var(--fg)] truncate">
                  PRO Active ({subscription.billingCycle})
                </p>
                <p className="text-xs font-mono font-normal text-[var(--fg-secondary)] truncate">
                  {subscription.subscriberEmail || 'pro-member@mastericons.dev'} · {tierCounts.all}/{tierCounts.all} unlocked
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="outline" size="sm" onClick={onDowngrade}>
                Switch to Free
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* 2. Plan Cards */}
      <section aria-label="Subscription plans">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Free Tier */}
          <div className="rounded-[24px] bg-[var(--surface-secondary)]/65 dark:bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-semibold tracking-tight text-[var(--fg)]">
                  {PRICING_PLANS.free.name}
                </h2>
                {!isPro && (
                  <span className="text-xs font-medium text-[var(--fg-secondary)]">
                    Current role
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-4xl font-semibold tracking-tight text-[var(--fg)]">
                    {freeDisplay.amountText}
                  </span>
                  <span className="text-sm font-normal text-[var(--fg-secondary)]">{freeDisplay.cadenceText}</span>
                </div>
                <p className="text-sm font-normal text-[var(--fg-secondary)] leading-relaxed">
                  {PRICING_PLANS.free.tagline}
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 text-[13px] font-normal text-[var(--fg-secondary)]">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{tierCounts.free} Free icons included</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>Rounded corner · Stroke &amp; Light styles</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>Draw-to-Search &amp; live size/stroke sliders</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>Copy SVG, React, Preact, Astro, Hono &amp; more</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>{PRICING_PLANS.free.seatsLabel}</span>
                </li>
              </ul>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() => onNavigate('explorer')}
            >
              <span>Browse Free Icons</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Button>
          </div>

          {/* PRO Tier (Featured) */}
          <div className="rounded-[24px] bg-[var(--surface-elevated)] shadow-[0_14px_40px_rgba(24,24,27,0.08)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.45)] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Crown size={18} className="text-amber-500 shrink-0" aria-hidden="true" />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--fg)]">
                    {PRICING_PLANS.pro.name}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-[var(--fg)]">
                  {isPro ? 'Active plan' : 'Recommended'}
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 tabular-nums">
                  <span className="text-4xl font-semibold tracking-tight text-[var(--fg)]">
                    {proDisplay.amountText}
                  </span>
                  <span className="text-sm font-normal text-[var(--fg-secondary)]">{proDisplay.cadenceText}</span>
                  {billingCycle === 'yearly' && (
                    <span className="ml-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Save {proDisplay.savePercent}%
                    </span>
                  )}
                </div>
                {proDisplay.yearlyEquivalentMonthly ? (
                  <p className="text-xs font-mono font-normal text-[var(--fg-secondary)] tabular-nums">
                    {proDisplay.yearlyEquivalentMonthly}
                  </p>
                ) : (
                  <p className="text-xs font-mono font-normal text-[var(--fg-secondary)]">
                    Billed monthly · Cancel anytime
                  </p>
                )}
                <p className="text-sm font-normal text-[var(--fg-secondary)] leading-relaxed pt-1">
                  {PRICING_PLANS.pro.tagline}
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 text-[13px] font-normal text-[var(--fg)]">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    All {tierCounts.all} icons ({tierCounts.free} Free + {tierCounts.pro} PRO)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>Rounded, Standard &amp; Sharp corner families</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>All 7 styles: Stroke, Light, Solid, Duotone, Twotone, Bulk &amp; Color</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>Unlimited copy &amp; SVG/framework downloads</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>{PRICING_PLANS.pro.seatsLabel}</span>
                </li>
              </ul>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() =>
                onOpenSubscribe(
                  isPro
                    ? undefined
                    : `Upgrade to Master Icon PRO (${proDisplay.amountText}${proDisplay.cadenceText}) to unlock all ${tierCounts.all} icons and 7 styles.`,
                  billingCycle,
                )
              }
            >
              <Crown size={14} aria-hidden="true" />
              <span>{isPro ? 'Manage PRO Plan' : `Upgrade to PRO (${proDisplay.amountText})`}</span>
            </Button>
          </div>

          {/* Team Studio Tier */}
          <div className="rounded-[24px] bg-[var(--surface-secondary)]/65 dark:bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-semibold tracking-tight text-[var(--fg)]">
                  {PRICING_PLANS.team.name}
                </h2>
                <span className="text-xs font-medium text-[var(--fg-secondary)]">
                  Up to 10 seats
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 tabular-nums">
                  <span className="text-4xl font-semibold tracking-tight text-[var(--fg)]">
                    {teamDisplay.amountText}
                  </span>
                  <span className="text-sm font-normal text-[var(--fg-secondary)]">{teamDisplay.cadenceText}</span>
                  {billingCycle === 'yearly' && (
                    <span className="ml-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Save {teamDisplay.savePercent}%
                    </span>
                  )}
                </div>
                {teamDisplay.yearlyEquivalentMonthly ? (
                  <p className="text-xs font-mono font-normal text-[var(--fg-secondary)] tabular-nums">
                    {teamDisplay.yearlyEquivalentMonthly}
                  </p>
                ) : (
                  <p className="text-xs font-mono font-normal text-[var(--fg-secondary)]">
                    Shared seat license · Cancel anytime
                  </p>
                )}
                <p className="text-sm font-normal text-[var(--fg-secondary)] leading-relaxed pt-1">
                  {PRICING_PLANS.team.tagline}
                </p>
              </div>

              <ul className="space-y-2.5 pt-2 text-[13px] font-normal text-[var(--fg-secondary)]">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>Everything included in PRO</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>License coverage for up to 10 team members</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>Shared CLI registry &amp; MCP configuration presets</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>Organization-wide commercial distribution rights</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--fg)] shrink-0" aria-hidden="true" />
                  <span>{PRICING_PLANS.team.seatsLabel}</span>
                </li>
              </ul>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() =>
                onOpenSubscribe(
                  `Activate Team access (${teamDisplay.amountText}${teamDisplay.cadenceText}, up to 10 seats) to unlock all ${tierCounts.all} icons across your studio.`,
                  billingCycle,
                )
              }
            >
              <span>Get Team License ({teamDisplay.amountText})</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 3. Live Visual Difference Preview (Free vs PRO using user's icons) */}
      <section aria-labelledby="visual-compare-heading">
        <div className="rounded-[24px] bg-[var(--surface-secondary)]/55 dark:bg-[var(--surface)] p-6 sm:p-7 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2
                id="visual-compare-heading"
                className="text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-[var(--fg)]"
              >
                See what PRO styles unlock on your icons
              </h2>
              <p className="font-sans text-sm sm:text-[15px] font-normal text-[var(--fg-secondary)] mt-0.5">
                Compare the Free Rounded Stroke baseline against PRO corner families and fills.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PRO_STYLE_DEMOS.map((demo) => {
                const active = demo.id === activeProDemo.id;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => setProDemoId(demo.id)}
                    className={`px-3.5 py-1.5 text-[13px] rounded-full cursor-pointer transition-colors ${
                      active
                        ? 'nav-active-gradient font-semibold text-[var(--fg)]'
                        : 'bg-[var(--surface-secondary)] font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--border)]/70'
                    }`}
                  >
                    {demo.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Free Baseline */}
            <div className="rounded-[20px] bg-[var(--surface-elevated)] p-4 space-y-3">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[var(--fg)]">Free Baseline</span>
                <span className="font-mono text-xs font-normal text-[var(--fg-secondary)]">Rounded · Stroke</span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {previewIcons.map((icon) => (
                  <div
                    key={`free-${icon.name}`}
                    className="flex h-12 items-center justify-center rounded-[14px] bg-[var(--surface-secondary)]/70 text-[var(--fg)]"
                    title={`${icon.displayName} (Rounded · Stroke)`}
                  >
                    <IconGlyph icon={icon} styleType="stroke" corner="rounded" size={20} />
                  </div>
                ))}
              </div>
            </div>

            {/* PRO Preview */}
            <div className="rounded-[20px] bg-[var(--surface-elevated)] p-4 space-y-3">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[var(--fg)] flex items-center gap-1.5">
                  <Crown size={13} className="text-amber-500" aria-hidden="true" />
                  <span>PRO Unlocked</span>
                </span>
                <span className="font-mono text-xs font-normal text-[var(--fg-secondary)]">{activeProDemo.label}</span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {previewIcons.map((icon) => (
                  <div
                    key={`pro-${icon.name}`}
                    className="flex h-12 items-center justify-center rounded-[14px] bg-[var(--surface-secondary)]/70 text-[var(--fg)]"
                    title={`${icon.displayName} (${activeProDemo.label})`}
                  >
                    <IconGlyph
                      icon={icon}
                      styleType={activeProDemo.style}
                      corner={activeProDemo.corner}
                      size={20}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full Feature Comparison Matrix */}
      <section aria-labelledby="compare-heading" className="space-y-5">
        <div>
          <h2 id="compare-heading" className="text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Compare plan capabilities
          </h2>
          <p className="font-sans text-sm sm:text-[15px] font-normal text-[var(--fg-secondary)] mt-1">
            Detailed breakdown of icon catalog, styling controls, and licensing across plans.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[24px] bg-[var(--surface)]">
          <table className="w-full min-w-[600px] text-left text-[13px] border-collapse">
            <thead>
              <tr className="bg-[var(--surface-secondary)]/70">
                <th className="py-3.5 px-5 font-semibold text-[var(--fg-secondary)]">Capability</th>
                <th className="py-3.5 px-5 font-semibold text-[var(--fg)]">Free</th>
                <th className="py-3.5 px-5 font-semibold text-[var(--fg)]">PRO</th>
                <th className="py-3.5 px-5 font-semibold text-[var(--fg)]">Team</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {comparisonRows.map((row) => (
                <tr key={row.label} className="even:bg-[var(--surface-secondary)]/35 hover:bg-[var(--surface-secondary)]/60 transition-colors">
                  <td className="py-3.5 px-5 font-medium text-[var(--fg)]">{row.label}</td>
                  {[row.free, row.pro, row.team].map((cell, idx) => (
                    <td key={idx} className="py-3.5 px-5 font-normal text-[var(--fg-secondary)]">
                      {typeof cell === 'boolean' ? (
                        cell ? (
                          <Check size={15} className="text-[var(--fg)]" aria-label="Included" />
                        ) : (
                          <Minus size={15} className="text-[var(--fg-muted)]" aria-label="Not included" />
                        )
                      ) : (
                        <span className={idx === 1 ? 'font-medium text-[var(--fg)]' : ''}>
                          {cell}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Concise FAQ Grid */}
      <section aria-labelledby="faq-heading" className="space-y-5 pb-4">
        <div>
          <h2 id="faq-heading" className="text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Frequently asked questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-[22px] bg-[var(--surface-secondary)]/60 dark:bg-[var(--surface)] p-5 space-y-2"
            >
              <h3 className="text-[15px] font-semibold text-[var(--fg)]">{item.q}</h3>
              <p className="text-sm font-normal leading-relaxed text-[var(--fg-secondary)]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
