import { IconCategory, IconDefinition } from '../types/icon';

export interface MegaMenuCategoryItem {
  id: IconCategory;
  label: string;
  description: string;
  count: number;
  featuredIconName: string;
}

const POPULAR_CATEGORY_ORDER: IconCategory[] = [
  'Interface',
  'Arrows',
  'Developer',
  'Files',
  'Communication',
  'Security',
  'Media',
  'Layout',
  'Commerce',
  'Weather',
];

const CATEGORY_FEATURED_ICON: Record<IconCategory, string> = {
  Interface: 'search',
  Arrows: 'arrow-up-right',
  Developer: 'terminal',
  Files: 'folder-open',
  Communication: 'mail',
  Security: 'shield-check',
  Media: 'play',
  Layout: 'layout-grid',
  Commerce: 'credit-card',
  Weather: 'sparkles',
};

export function getMegaMenuCategories(
  icons: IconDefinition[],
  categories: { id: IconCategory; label: string; description: string }[],
  limit = 10,
): {
  items: MegaMenuCategoryItem[];
  leftColumn: MegaMenuCategoryItem[];
  rightColumn: MegaMenuCategoryItem[];
} {
  const counts = new Map<IconCategory, number>();
  for (const icon of icons) {
    counts.set(icon.category, (counts.get(icon.category) ?? 0) + 1);
  }

  const byId = new Map(categories.map((cat) => [cat.id, cat]));
  const orderedIds = [
    ...POPULAR_CATEGORY_ORDER.filter((id) => byId.has(id)),
    ...categories.map((c) => c.id).filter((id) => !POPULAR_CATEGORY_ORDER.includes(id)),
  ].slice(0, Math.max(2, limit));

  const items: MegaMenuCategoryItem[] = orderedIds.map((id) => {
    const meta = byId.get(id)!;
    return {
      id: meta.id,
      label: meta.label,
      description: meta.description,
      count: counts.get(meta.id) ?? 0,
      featuredIconName: CATEGORY_FEATURED_ICON[meta.id] ?? 'layers',
    };
  });

  const midpoint = Math.ceil(items.length / 2);
  return {
    items,
    leftColumn: items.slice(0, midpoint),
    rightColumn: items.slice(midpoint),
  };
}
