export type CornerFamily = 'rounded' | 'standard' | 'sharp';

export type IconStyle = 'stroke' | 'light' | 'solid' | 'duotone' | 'twotone' | 'bulk' | 'color';

export type GridColumns = 6 | 8 | 10 | 12;

export type IconTier = 'free' | 'pro';

export type TierFilter = 'all' | 'free' | 'pro';

export type UserRole = 'free' | 'pro';

export type BillingCycle = 'monthly' | 'yearly';

export interface SubscriptionState {
  role: UserRole;
  billingCycle: BillingCycle;
  subscriberEmail: string;
  subscribedAt: string | null;
}

export type SortOrder = 'a-z' | 'z-a' | 'category' | 'newest';

export type AppRoute = 'explorer' | 'preview' | 'pricing' | 'docs' | 'blog';

export type IntegrationFormat =
  | 'web'
  | 'react'
  | 'preact'
  | 'react-native'
  | 'vue'
  | 'svelte'
  | 'astro'
  | 'hono'
  | 'flutter'
  | 'angular'
  | 'static';

export type IconCategory =
  | 'Arrows'
  | 'Interface'
  | 'Files'
  | 'Communication'
  | 'Developer'
  | 'Media'
  | 'Security'
  | 'Commerce'
  | 'Layout'
  | 'Weather';

export interface SvgNode {
  tag: 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon';
  attrs: Record<string, string | number>;
}

export interface IconDefinition {
  name: string;
  displayName: string;
  category: IconCategory;
  tier: IconTier;
  tags: string[];
  addedIn: string;
  outline: SvgNode[];
  solid: SvgNode[];
  related: string[];
}

export interface IconCustomization {
  corner: CornerFamily;
  style: IconStyle;
  size: number;
  strokeWidth: number;
  color: string;
  presetLocked: boolean;
}
