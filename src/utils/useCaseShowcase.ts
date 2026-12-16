export type UseCaseMedium = 'all' | 'apparel' | 'print' | 'packaging' | 'product';

export type FabricSwatchId = 'chalk' | 'obsidian' | 'sage' | 'cobalt';

export interface FabricSwatch {
  id: FabricSwatchId;
  label: string;
  fabricHex: string;
  seamHex: string;
  inkHex: string;
  mutedInkHex: string;
  chipHex: string;
}

export const USE_CASE_MEDIUMS: { id: UseCaseMedium; label: string }[] = [
  { id: 'all', label: 'All Mediums' },
  { id: 'apparel', label: 'Apparel & Merch' },
  { id: 'print', label: 'Print Design' },
  { id: 'packaging', label: 'Packaging & Signage' },
  { id: 'product', label: 'Product UI' },
];

export const FABRIC_SWATCHES: FabricSwatch[] = [
  {
    id: 'chalk',
    label: 'Bone Chalk',
    fabricHex: '#EFECE6',
    seamHex: '#DFDBD2',
    inkHex: '#18181B',
    mutedInkHex: '#52525B',
    chipHex: '#EFECE6',
  },
  {
    id: 'obsidian',
    label: 'Obsidian',
    fabricHex: '#1B1B1F',
    seamHex: '#2C2C34',
    inkHex: '#FAFAFA',
    mutedInkHex: '#A1A1AA',
    chipHex: '#1B1B1F',
  },
  {
    id: 'sage',
    label: 'Moss Sage',
    fabricHex: '#35453E',
    seamHex: '#465B52',
    inkHex: '#F7F6F2',
    mutedInkHex: '#D1DDD6',
    chipHex: '#35453E',
  },
  {
    id: 'cobalt',
    label: 'Cobalt Ink',
    fabricHex: '#1E3A6D',
    seamHex: '#2A4E8E',
    inkHex: '#F8FAFC',
    mutedInkHex: '#CBD5E1',
    chipHex: '#1E3A6D',
  },
];

export function getFabricSwatch(id: FabricSwatchId): FabricSwatch {
  return FABRIC_SWATCHES.find((swatch) => swatch.id === id) ?? FABRIC_SWATCHES[0];
}

export function isMediumVisible(selected: UseCaseMedium, section: Exclude<UseCaseMedium, 'all'>): boolean {
  return selected === 'all' || selected === section;
}

export function resolveMediumInkColor(configuredColor: string, surfaceInkHex: string): string {
  if (!configuredColor || configuredColor === 'currentColor') {
    return surfaceInkHex;
  }
  return configuredColor;
}
