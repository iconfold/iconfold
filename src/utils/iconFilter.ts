import { IconCategory, IconDefinition, SortOrder, TierFilter } from '../types/icon';

export interface FilterCriteria {
  query: string;
  category: IconCategory | 'All';
  sortBy: SortOrder;
  tier?: TierFilter;
  selectedTags?: string[];
}

export interface PaginationResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
}

function compareSemverDesc(a: string, b: string): number {
  const pa = a.split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

export function filterAndSortIcons(icons: IconDefinition[], criteria: FilterCriteria): IconDefinition[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();
  const activeTags = (criteria.selectedTags ?? []).map((t) => t.toLowerCase());
  const tierFilter = criteria.tier ?? 'all';

  const filtered = icons.filter((icon) => {
    if (tierFilter !== 'all' && icon.tier !== tierFilter) {
      return false;
    }

    if (criteria.category !== 'All' && icon.category !== criteria.category) {
      return false;
    }

    if (activeTags.length > 0) {
      const iconTagsLower = icon.tags.map((t) => t.toLowerCase());
      const hasAnyTag = activeTags.every(
        (tag) => iconTagsLower.includes(tag) || icon.name.toLowerCase().includes(tag),
      );
      if (!hasAnyTag) return false;
    }

    if (!normalizedQuery) return true;

    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    return terms.every(
      (term) =>
        icon.name.toLowerCase().includes(term) ||
        icon.displayName.toLowerCase().includes(term) ||
        icon.category.toLowerCase().includes(term) ||
        icon.tags.some((tag) => tag.toLowerCase().includes(term)),
    );
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (criteria.sortBy) {
      case 'z-a':
        return b.displayName.localeCompare(a.displayName);
      case 'category': {
        const catDiff = a.category.localeCompare(b.category);
        return catDiff !== 0 ? catDiff : a.displayName.localeCompare(b.displayName);
      }
      case 'newest': {
        const verDiff = compareSemverDesc(a.addedIn, b.addedIn);
        return verDiff !== 0 ? verDiff : a.displayName.localeCompare(b.displayName);
      }
      case 'a-z':
      default:
        return a.displayName.localeCompare(b.displayName);
    }
  });

  return sorted;
}

export function paginateIcons<T>(items: T[], page: number, pageSize: number): PaginationResult<T> {
  const safeSize = Math.max(1, Math.floor(pageSize));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const currentPage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * safeSize;
  const endIndex = Math.min(startIndex + safeSize, totalItems);

  return {
    items: items.slice(startIndex, endIndex),
    totalItems,
    totalPages,
    currentPage,
    startIndex,
    endIndex,
  };
}

export function getCategoryCounts(icons: IconDefinition[]): Record<IconCategory | 'All', number> {
  const counts: Record<string, number> = { All: icons.length };
  for (const icon of icons) {
    counts[icon.category] = (counts[icon.category] ?? 0) + 1;
  }
  return counts as Record<IconCategory | 'All', number>;
}

export function getTierCounts(icons: IconDefinition[]): { all: number; free: number; pro: number } {
  let free = 0;
  let pro = 0;
  for (const icon of icons) {
    if (icon.tier === 'pro') pro += 1;
    else free += 1;
  }
  return { all: icons.length, free, pro };
}

export function getRelatedIcons(
  icon: IconDefinition,
  allIcons: IconDefinition[],
  limit = 6,
): IconDefinition[] {
  const byName = new Map(allIcons.map((item) => [item.name, item]));
  const result: IconDefinition[] = [];
  const seen = new Set<string>([icon.name]);

  for (const relName of icon.related) {
    const found = byName.get(relName);
    if (found && !seen.has(found.name)) {
      result.push(found);
      seen.add(found.name);
      if (result.length >= limit) return result;
    }
  }

  for (const candidate of allIcons) {
    if (candidate.category === icon.category && !seen.has(candidate.name)) {
      result.push(candidate);
      seen.add(candidate.name);
      if (result.length >= limit) return result;
    }
  }

  return result;
}
