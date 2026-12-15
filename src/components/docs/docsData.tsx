import React from 'react';
import {
  BookOpen,
  Box,
  Code2,
  Cpu,
  Globe,
  Grid,
  Layers,
  Palette,
  Rocket,
  Ruler,
  Shapes,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  Terminal,
} from 'lucide-react';
import { CornerFamily, IconCustomization, IconStyle, IntegrationFormat } from '../../types/icon';
import { INTEGRATION_FORMATS } from '../../utils/codeGenerator';

export type DocPageId =
  | 'introduction'
  | 'quickstart'
  | 'format-web'
  | 'format-react'
  | 'format-preact'
  | 'format-react-native'
  | 'format-vue'
  | 'format-svelte'
  | 'format-astro'
  | 'format-hono'
  | 'format-flutter'
  | 'format-angular'
  | 'format-static'
  | 'integration-cli'
  | 'integration-mcp'
  | 'custom-styles'
  | 'custom-corners'
  | 'custom-dimensions'
  | 'custom-colors'
  | 'foundations-grid'
  | 'foundations-accessibility'
  | 'foundations-tokens'
  | 'foundations-api';

export type DocGroup =
  | 'Get Started'
  | 'Format'
  | 'Integration'
  | 'Customization'
  | 'Foundations';

export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';

export interface DocSubsection {
  id: string;
  label: string;
}

export interface DocPageMeta {
  id: DocPageId;
  title: string;
  group: DocGroup;
  description: string;
  icon: React.ReactNode;
  subsections: DocSubsection[];
  keywords: string[];
  formatTarget?: IntegrationFormat;
}

export const DOC_GROUPS: DocGroup[] = [
  'Get Started',
  'Format',
  'Integration',
  'Customization',
  'Foundations',
];

export const DOC_PAGES: DocPageMeta[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    group: 'Get Started',
    description:
      'Architecture, 24×24 optical grid principles, Free vs PRO access tiers, and how Formats, Integrations, Customization, and Foundations fit together.',
    icon: <BookOpen size={14} aria-hidden="true" />,
    subsections: [
      { id: 'overview', label: 'Core architecture' },
      { id: 'tiers', label: 'Free & PRO tiers' },
      { id: 'explore-next', label: 'Explore sections' },
    ],
    keywords: ['intro', 'grid', 'viewbox', 'free', 'pro', 'overview'],
  },
  {
    id: 'quickstart',
    title: 'Quickstart',
    group: 'Get Started',
    description:
      'Choose your target format, install the package or copy standalone components, and start shipping icons in under 60 seconds.',
    icon: <Rocket size={14} aria-hidden="true" />,
    subsections: [
      { id: 'choose-platform', label: 'Target format' },
      { id: 'step-by-step', label: '3-step setup' },
      { id: 'tree-shaking', label: 'Tree-shaking & bundle size' },
    ],
    keywords: ['install', 'npm', 'pnpm', 'yarn', 'bun', 'flutter', 'setup'],
  },
  {
    id: 'format-web',
    title: 'Web',
    group: 'Format',
    description:
      'Inline SVGs, annotated HTML snippets, CSS currentColor inheritance, and encoded SVG Data URIs for browsers.',
    icon: <Globe size={14} aria-hidden="true" />,
    formatTarget: 'web',
    subsections: [
      { id: 'web-install', label: 'Package & usage' },
      { id: 'web-output', label: 'SVG vs HTML snippet' },
      { id: 'web-data-uri', label: 'CSS mask & Data URI' },
    ],
    keywords: ['web', 'svg', 'html', 'data uri', 'css', 'currentColor'],
  },
  {
    id: 'format-react',
    title: 'React',
    group: 'Format',
    description:
      'Typed TSX and JSX React components extending SVGProps<SVGSVGElement> with reactive size, strokeWidth, and color props.',
    icon: <Code2 size={14} aria-hidden="true" />,
    formatTarget: 'react',
    subsections: [
      { id: 'react-install', label: 'Installation' },
      { id: 'react-component', label: 'TSX / JSX component' },
      { id: 'react-props', label: 'React props & forwarding' },
    ],
    keywords: ['react', 'tsx', 'jsx', 'svgprops', 'vite', 'next'],
  },
  {
    id: 'format-preact',
    title: 'Preact',
    group: 'Format',
    description:
      'Lightweight Preact JSX icon components typed with JSX.SVGAttributes<SVGSVGElement> for minimal 3kB runtimes.',
    icon: <Code2 size={14} aria-hidden="true" />,
    formatTarget: 'preact',
    subsections: [
      { id: 'preact-install', label: 'Installation' },
      { id: 'preact-component', label: 'Preact JSX component' },
      { id: 'preact-props', label: 'SVGAttributes & signals' },
    ],
    keywords: ['preact', 'jsx', 'tsx', 'svgattributes', 'fresh', 'compat'],
  },
  {
    id: 'format-react-native',
    title: 'React native',
    group: 'Format',
    description:
      'Native iOS, Android, and Expo vector components powered by react-native-svg with Path, Circle, and Rect primitives.',
    icon: <Box size={14} aria-hidden="true" />,
    formatTarget: 'react-native',
    subsections: [
      { id: 'rn-install', label: 'Native dependencies' },
      { id: 'rn-component', label: 'Native component code' },
      { id: 'rn-notes', label: 'Color & Expo notes' },
    ],
    keywords: ['react native', 'expo', 'ios', 'android', 'react-native-svg'],
  },
  {
    id: 'format-vue',
    title: 'Vue',
    group: 'Format',
    description:
      'Vue 3 Single File Components using <script setup lang="ts"> and reactive :stroke, :fill, and :stroke-width bindings.',
    icon: <Layers size={14} aria-hidden="true" />,
    formatTarget: 'vue',
    subsections: [
      { id: 'vue-install', label: 'Installation' },
      { id: 'vue-sfc', label: 'Vue 3 SFC example' },
      { id: 'vue-bindings', label: 'Template bindings' },
    ],
    keywords: ['vue', 'vue3', 'sfc', 'nuxt', 'defineProps'],
  },
  {
    id: 'format-svelte',
    title: 'Svelte',
    group: 'Format',
    description:
      'Zero-boilerplate Svelte components with typed export let props and $$restProps attribute spreading.',
    icon: <Sparkles size={14} aria-hidden="true" />,
    formatTarget: 'svelte',
    subsections: [
      { id: 'svelte-install', label: 'Installation' },
      { id: 'svelte-component', label: 'Svelte component example' },
      { id: 'svelte-props', label: 'Rest props & SvelteKit' },
    ],
    keywords: ['svelte', 'sveltekit', 'restprops'],
  },
  {
    id: 'format-astro',
    title: 'Astro',
    group: 'Format',
    description:
      'Zero-JS .astro server components with typed Astro.props destructuring and attribute forwarding.',
    icon: <Rocket size={14} aria-hidden="true" />,
    formatTarget: 'astro',
    subsections: [
      { id: 'astro-install', label: 'Installation' },
      { id: 'astro-component', label: 'Astro component example' },
      { id: 'astro-props', label: 'Zero-JS island hydration' },
    ],
    keywords: ['astro', 'ssg', 'islands', 'frontmatter', 'zero-js'],
  },
  {
    id: 'format-hono',
    title: 'Hono',
    group: 'Format',
    description:
      'Edge-ready hono/jsx SVG components typed with JSX.IntrinsicElements for Cloudflare Workers, Deno, and Bun.',
    icon: <Terminal size={14} aria-hidden="true" />,
    formatTarget: 'hono',
    subsections: [
      { id: 'hono-install', label: 'Installation' },
      { id: 'hono-component', label: 'Hono JSX component' },
      { id: 'hono-edge', label: 'Edge SSR & HTMX' },
    ],
    keywords: ['hono', 'hono/jsx', 'edge', 'cloudflare', 'bun', 'ssr'],
  },
  {
    id: 'format-flutter',
    title: 'Flutter',
    group: 'Format',
    description:
      'Immutable Dart StatelessWidget wrappers backed by flutter_svg and BlendMode.srcIn ColorFilter tinting.',
    icon: <Box size={14} aria-hidden="true" />,
    formatTarget: 'flutter',
    subsections: [
      { id: 'flutter-install', label: 'Pubspec setup' },
      { id: 'flutter-widget', label: 'StatelessWidget example' },
      { id: 'flutter-theming', label: 'Theme & ColorFilter' },
    ],
    keywords: ['flutter', 'dart', 'flutter_svg', 'colorfilter', 'widget'],
  },
  {
    id: 'format-angular',
    title: 'Angular',
    group: 'Format',
    description:
      'Standalone Angular @Component classes with typed @Input() properties and [attr.*] SVG attribute bindings.',
    icon: <Code2 size={14} aria-hidden="true" />,
    formatTarget: 'angular',
    subsections: [
      { id: 'angular-install', label: 'Installation' },
      { id: 'angular-component', label: 'Standalone component' },
      { id: 'angular-inputs', label: '@Input() bindings' },
    ],
    keywords: ['angular', 'standalone', 'input', 'attr'],
  },
  {
    id: 'format-static',
    title: 'Static',
    group: 'Format',
    description:
      'Standalone XML-prefixed .svg files ready for static public/ folders, CDNs, email templates, and <img> tags.',
    icon: <Globe size={14} aria-hidden="true" />,
    formatTarget: 'static',
    subsections: [
      { id: 'static-install', label: 'Static bundle & CLI' },
      { id: 'static-svg', label: 'Standalone .svg asset' },
      { id: 'static-usage', label: 'Img, CSS & CDN hosting' },
    ],
    keywords: ['static', 'svg', 'xml', 'cdn', 'public', 'img', 'assets'],
  },
  {
    id: 'integration-cli',
    title: 'CLI',
    group: 'Integration',
    description:
      'Scaffold master-icon.json, generate framework-native icon components into your repository, and keep styles consistent from your terminal.',
    icon: <SquareTerminal size={14} aria-hidden="true" />,
    subsections: [
      { id: 'cli-init', label: 'Initialize workspace' },
      { id: 'cli-add', label: 'Add & sync icons' },
      { id: 'cli-flags', label: 'Commands & flags' },
    ],
    keywords: ['cli', 'npx', 'terminal', 'init', 'add', 'sync', 'scaffold'],
  },
  {
    id: 'integration-mcp',
    title: 'MCP',
    group: 'Integration',
    description:
      'Connect AI coding assistants (Cursor, Claude Desktop, Windsurf, VS Code) to the Master Icon Library Model Context Protocol server.',
    icon: <Cpu size={14} aria-hidden="true" />,
    subsections: [
      { id: 'mcp-setup', label: 'Client configuration' },
      { id: 'mcp-tools', label: 'Available MCP tools' },
      { id: 'mcp-usage', label: 'Example tool workflow' },
    ],
    keywords: ['mcp', 'model context protocol', 'cursor', 'claude', 'vscode', 'ai'],
  },
  {
    id: 'custom-styles',
    title: 'Styles',
    group: 'Customization',
    description:
      'Detailed visual matrix, layer opacity architecture, stroke scaling rules, and live code output across all 7 icon styles.',
    icon: <Sparkles size={14} aria-hidden="true" />,
    subsections: [
      { id: 'style-overview', label: '7 icon styles' },
      { id: 'layer-architecture', label: 'Layer & opacity specs' },
      { id: 'style-live-code', label: 'Generated style code' },
    ],
    keywords: ['style', 'stroke', 'light', 'solid', 'bulk', 'duotone', 'twotone', 'color', 'opacity'],
  },
  {
    id: 'custom-corners',
    title: 'Corners',
    group: 'Customization',
    description:
      'How Rounded, Standard, and Sharp corner families control SVG stroke-linecap, stroke-linejoin, and <rect> corner radius geometry.',
    icon: <Shapes size={14} aria-hidden="true" />,
    subsections: [
      { id: 'corner-families', label: '3 corner families' },
      { id: 'svg-cap-join', label: 'Cap, join & rect radius' },
      { id: 'corner-live-code', label: 'Geometry code output' },
    ],
    keywords: ['corner', 'rounded', 'standard', 'sharp', 'linecap', 'linejoin', 'rx'],
  },
  {
    id: 'custom-dimensions',
    title: 'Dimensions & Stroke',
    group: 'Customization',
    description:
      'Pixel sizing scale (16–48px), stroke weight granularity (0.75–3px), Light thinning math, and recommended UI context pairings.',
    icon: <Ruler size={14} aria-hidden="true" />,
    subsections: [
      { id: 'size-scale', label: 'Size scale (16–48px)' },
      { id: 'stroke-weights', label: 'Stroke weight (0.75–3px)' },
      { id: 'optical-pairing', label: 'UI context pairing' },
    ],
    keywords: ['size', 'dimensions', 'stroke', 'strokeWidth', '16px', '24px', '48px', 'weight'],
  },
  {
    id: 'custom-colors',
    title: 'Colors',
    group: 'Customization',
    description:
      'Built-in color swatches, currentColor CSS cascade inheritance, Color style indigo tinting, and native mobile color fallbacks.',
    icon: <Palette size={14} aria-hidden="true" />,
    subsections: [
      { id: 'color-swatches', label: 'Swatches & hex presets' },
      { id: 'currentcolor-cascade', label: 'currentColor vs explicit hex' },
      { id: 'platform-color-notes', label: 'Color style & native fallbacks' },
    ],
    keywords: ['color', 'swatch', 'currentColor', 'hex', 'indigo', 'tint', 'theme'],
  },
  {
    id: 'foundations-grid',
    title: 'Optical Grid',
    group: 'Foundations',
    description:
      '24×24 pixel viewBox, 2px live-area inset, geometric keylines, and dual outline/solid silhouette authoring principles.',
    icon: <Grid size={14} aria-hidden="true" />,
    subsections: [
      { id: 'grid-spec', label: '24×24 optical viewBox' },
      { id: 'live-area', label: 'Live area & keylines' },
      { id: 'pixel-snapping', label: 'Outline vs solid pairing' },
    ],
    keywords: ['grid', 'viewbox', '24x24', 'keyline', 'live area', 'optical', 'geometry'],
  },
  {
    id: 'foundations-accessibility',
    title: 'Accessibility',
    group: 'Foundations',
    description:
      'WCAG 2.1 contrast thresholds, screen reader semantics for decorative vs icon-only controls, and minimum touch target guidelines.',
    icon: <ShieldCheck size={14} aria-hidden="true" />,
    subsections: [
      { id: 'a11y-decorative', label: 'Decorative vs informative' },
      { id: 'a11y-interactive', label: 'Icon-only controls' },
      { id: 'a11y-contrast', label: 'Contrast & touch targets' },
    ],
    keywords: ['a11y', 'accessibility', 'aria-hidden', 'aria-label', 'role', 'wcag', 'contrast'],
  },
  {
    id: 'foundations-tokens',
    title: 'Design Tokens',
    group: 'Foundations',
    description:
      'Monochrome light & dark CSS custom properties, Tailwind v4 @custom-variant dark configuration, and semantic token mapping.',
    icon: <Layers size={14} aria-hidden="true" />,
    subsections: [
      { id: 'token-palette', label: 'Light & dark surface tokens' },
      { id: 'token-tailwind', label: 'Tailwind v4 dark mode' },
      { id: 'token-mapping', label: 'Binding tokens to icons' },
    ],
    keywords: ['tokens', 'css', 'variables', 'dark mode', 'tailwind', 'theme', 'surface'],
  },
  {
    id: 'foundations-api',
    title: 'Props & API Reference',
    group: 'Foundations',
    description:
      'Unified component prop contract, cross-framework binding syntax across all 11 formats, and core TypeScript data schemas.',
    icon: <Terminal size={14} aria-hidden="true" />,
    subsections: [
      { id: 'api-props', label: 'Unified component props' },
      { id: 'api-matrix', label: 'Cross-framework mapping' },
      { id: 'api-schema', label: 'TypeScript schema' },
    ],
    keywords: ['api', 'props', 'typescript', 'schema', 'size', 'strokeWidth', 'color'],
  },
];

export interface StyleSpec {
  id: IconStyle;
  label: string;
  tier: 'Free' | 'PRO';
  fillSpec: string;
  strokeSpec: string;
  opacitySpec: string;
  summary: string;
}

export const STYLE_SPECS: StyleSpec[] = [
  {
    id: 'stroke',
    label: 'Stroke',
    tier: 'Free',
    fillSpec: 'none',
    strokeSpec: '1.0× strokeWidth',
    opacitySpec: '100%',
    summary: 'Clean uniform outline paths tuned for crisp everyday UI readability.',
  },
  {
    id: 'light',
    label: 'Light',
    tier: 'Free',
    fillSpec: 'none',
    strokeSpec: '0.65× strokeWidth (min 0.75px)',
    opacitySpec: '100%',
    summary: 'Delicate thinned stroke ideal for airy editorial layouts and large display icons.',
  },
  {
    id: 'solid',
    label: 'Solid',
    tier: 'PRO',
    fillSpec: 'resolvedColor (even-odd / nonzero)',
    strokeSpec: 'none (omitted)',
    opacitySpec: '100%',
    summary: 'Filled compound silhouettes engineered for active tabs, badges, and high-emphasis states.',
  },
  {
    id: 'bulk',
    label: 'Bulk',
    tier: 'PRO',
    fillSpec: '30% base mass + 100% foreground',
    strokeSpec: 'none (or 1.1× outline fallback)',
    opacitySpec: '0.30 / 1.00',
    summary: 'Soft translucent backdrop shape layered beneath crisp solid foreground accents.',
  },
  {
    id: 'duotone',
    label: 'Duotone',
    tier: 'PRO',
    fillSpec: 'solid fill @ 16% opacity',
    strokeSpec: '1.0× strokeWidth',
    opacitySpec: '0.16 / 1.00',
    summary: 'Subtle tinted silhouette fill paired with a full-opacity outline stroke.',
  },
  {
    id: 'twotone',
    label: 'Twotone',
    tier: 'PRO',
    fillSpec: 'solid fill @ 12% opacity',
    strokeSpec: 'primary 100% + secondary 45%',
    opacitySpec: '0.12 / 1.00 / 0.45',
    summary: 'Split primary and secondary outline hierarchy with gentle inner tonal depth.',
  },
  {
    id: 'color',
    label: 'Color',
    tier: 'PRO',
    fillSpec: 'accent tint (#615FFF default) @ 20%',
    strokeSpec: '1.0× strokeWidth in accent',
    opacitySpec: '0.20 / 1.00',
    summary: 'Expressive accent-tinted dual-layer fill & stroke treatment for spotlight cards.',
  },
];

export interface CornerSpec {
  id: CornerFamily;
  label: string;
  tier: 'Free' | 'PRO';
  linecap: 'round' | 'butt' | 'square';
  linejoin: 'round' | 'miter';
  rectRule: string;
  description: string;
}

export const CORNER_SPECS: CornerSpec[] = [
  {
    id: 'rounded',
    label: 'Rounded',
    tier: 'Free',
    linecap: 'round',
    linejoin: 'round',
    rectRule: 'Preserves full rx corner radius',
    description: 'Soft optical caps and joins crafted for friendly product interfaces and consumer apps.',
  },
  {
    id: 'standard',
    label: 'Standard',
    tier: 'PRO',
    linecap: 'butt',
    linejoin: 'miter',
    rectRule: 'Clamps rx to <= 1px',
    description: 'Balanced geometric terminals with crisp 1px micro-chamfered box corners for dense UI.',
  },
  {
    id: 'sharp',
    label: 'Sharp',
    tier: 'PRO',
    linecap: 'square',
    linejoin: 'miter',
    rectRule: 'Strips rx completely (0px)',
    description: 'Architectural 90° square caps and hard miter joins for technical and Swiss-grid aesthetics.',
  },
];

export const DIMENSION_SIZES = [16, 20, 24, 32, 40, 48];
export const STROKE_WEIGHTS = [0.75, 1.25, 1.75, 2.25, 3];

export const DIMENSION_CONTEXTS = [
  {
    context: 'Inline badge / table metadata',
    size: '16px',
    stroke: '1.5px',
    notes: 'Matches 12–13px compact text x-height.',
  },
  {
    context: 'Buttons, inputs & nav items',
    size: '18–20px',
    stroke: '1.75px',
    notes: 'Balanced weight next to 14px UI labels.',
  },
  {
    context: 'Default Explorer & toolbars',
    size: '24px',
    stroke: '1.75px',
    notes: 'Native 1:1 mapping to the 24×24 SVG viewBox.',
  },
  {
    context: 'Feature spotlights & empty states',
    size: '32–48px',
    stroke: '1.5px (or Light)',
    notes: 'Reduce stroke weight or switch to Light/Duotone at large scale.',
  },
];

export const GRID_METRICS = [
  { property: 'ViewBox', value: '0 0 24 24', detail: 'Integer coordinate canvas across every glyph and format.' },
  { property: 'Trim padding', value: '2px', detail: 'Outer breathing margin separating geometry from SVG edges.' },
  { property: 'Live area', value: '20 × 20 px', detail: 'Core drawing frame preserving visual weight parity across shapes.' },
  { property: 'Keyline shapes', value: '20px circle · 18px square · 16×20 / 20×16 rect', detail: 'Normalizes perceived optical area between round and orthogonal icons.' },
  { property: 'Default stroke', value: '1.75px', detail: 'Centered on coordinates for clean anti-aliased rendering at 1x/2x DPI.' },
];

export const TOKEN_ROWS = [
  { name: '--bg', light: '#ffffff', dark: '#09090b', role: 'Primary page canvas background' },
  { name: '--surface', light: '#fafafa', dark: '#18181b', role: 'Sidebar, code blocks & subtle panels' },
  { name: '--surface-elevated', light: '#ffffff', dark: '#202024', role: 'Modal dialogs, cards & dropdowns' },
  { name: '--surface-secondary', light: '#f4f4f5', dark: '#27272a', role: 'Segmented tracks & inline code pills' },
  { name: '--fg', light: '#18181b', dark: '#fafafa', role: 'Primary text & default icon color' },
  { name: '--fg-secondary', light: '#71717a', dark: '#a1a1aa', role: 'Muted body prose & inactive tabs' },
  { name: '--border', light: '#e4e4e7', dark: '#303036', role: '1px hairline structural dividers' },
  { name: '--accent', light: '#27272a', dark: '#e4e4e7', role: 'Active controls & primary buttons' },
];

export const PROPS_FRAMEWORK_MATRIX = [
  { format: 'React / Preact / RN', sizeProp: 'size={24}', strokeProp: 'strokeWidth={1.75}', colorProp: "color='currentColor'" },
  { format: 'Vue 3', sizeProp: ':size="24"', strokeProp: ':stroke-width="1.75"', colorProp: 'color="currentColor"' },
  { format: 'Svelte / Astro / Hono', sizeProp: 'size={24}', strokeProp: 'strokeWidth={1.75}', colorProp: 'color="currentColor"' },
  { format: 'Flutter', sizeProp: 'size: 24.0', strokeProp: 'Baked in SVG', colorProp: 'color: Colors.black' },
  { format: 'Angular', sizeProp: '[size]="24"', strokeProp: '[strokeWidth]="1.75"', colorProp: "color='currentColor'" },
  { format: 'Static', sizeProp: 'width="24"', strokeProp: 'stroke-width="1.75"', colorProp: 'stroke="currentColor"' },
];

export function getInstallCommand(format: IntegrationFormat, pkgManager: PackageManager): string {
  if (format === 'flutter') {
    return 'flutter pub add flutter_svg';
  }
  const meta = INTEGRATION_FORMATS.find((f) => f.id === format) ?? INTEGRATION_FORMATS[0];
  const pkg =
    format === 'react-native' ? '@master-icon/react-native react-native-svg' : meta.packageName;
  switch (pkgManager) {
    case 'pnpm':
      return `pnpm add ${pkg}`;
    case 'yarn':
      return `yarn add ${pkg}`;
    case 'bun':
      return `bun add ${pkg}`;
    case 'npm':
    default:
      return `npm install ${pkg}`;
  }
}

export function getCliAddCommand(
  pkgManager: PackageManager,
  customization: IconCustomization,
  format: IntegrationFormat,
): string {
  const runner =
    pkgManager === 'pnpm'
      ? 'pnpm dlx'
      : pkgManager === 'yarn'
        ? 'yarn dlx'
        : pkgManager === 'bun'
          ? 'bunx'
          : 'npx';
  return `${runner} @master-icon/cli add terminal arrow-right folder-open \\\n  --format ${format} \\\n  --corner ${customization.corner} \\\n  --style ${customization.style} \\\n  --size ${customization.size}`;
}

export function getCliInitCommand(pkgManager: PackageManager): string {
  const runner =
    pkgManager === 'pnpm'
      ? 'pnpm dlx'
      : pkgManager === 'yarn'
        ? 'yarn dlx'
        : pkgManager === 'bun'
          ? 'bunx'
          : 'npx';
  return `${runner} @master-icon/cli init`;
}

export const CLI_CONFIG_JSON = `{
  "$schema": "https://mastericons.dev/schema/cli.json",
  "format": "react",
  "typescript": true,
  "outDir": "src/components/icons",
  "defaults": {
    "corner": "rounded",
    "style": "stroke",
    "size": 24,
    "strokeWidth": 1.75,
    "color": "currentColor"
  }
}`;

export const MCP_CONFIG_JSON = `{
  "mcpServers": {
    "master-icon-library": {
      "command": "npx",
      "args": ["-y", "@master-icon/mcp"],
      "env": {
        "MASTER_ICON_DEFAULT_FORMAT": "react",
        "MASTER_ICON_DEFAULT_STYLE": "stroke"
      }
    }
  }
}`;

export const MCP_VSCODE_JSON = `{
  "servers": {
    "master-icon-library": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@master-icon/mcp"]
    }
  }
}`;

export const MCP_TOOL_CALL_EXAMPLE = `// Tool call: get_icon_code
{
  "name": "terminal",
  "format": "vue",
  "corner": "rounded",
  "style": "duotone",
  "size": 20,
  "strokeWidth": 1.75,
  "color": "currentColor"
}

// Returned payload:
{
  "filename": "TerminalIcon.vue",
  "language": "vue",
  "tier": "free",
  "code": "<script setup lang=\\"ts\\">...</script>"
}`;

export const COLOR_USAGE_CSS = `/* Inherit parent text color automatically via currentColor */
.nav-link {
  color: var(--fg-secondary);
}
.nav-link:hover,
.nav-link[aria-current="page"] {
  color: var(--fg);
}

/* Override explicitly with CSS variable or hex */
.badge-accent svg {
  color: #615FFF;
}`;

export const A11Y_HTML_EXAMPLE = `<!-- 1. Decorative icon paired with text label -->
<button type="button" class="btn-primary">
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
  <span>Search icons</span>
</button>

<!-- 2. Icon-only interactive button (label lives on button) -->
<button type="button" aria-label="Search icons">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
</button>

<!-- 3. Standalone informative status icon -->
<svg width="16" height="16" viewBox="0 0 24 24" role="img" aria-label="Verified status">
  <title>Verified status</title>
  <polyline points="20 6 9 17 4 12" />
</svg>`;

export const TOKEN_CSS = `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --bg: #ffffff;
  --surface: #fafafa;
  --surface-elevated: #ffffff;
  --surface-secondary: #f4f4f5;
  --fg: #18181b;
  --fg-secondary: #71717a;
  --border: #e4e4e7;
  --accent: #27272a;
}

.dark {
  --bg: #09090b;
  --surface: #18181b;
  --surface-elevated: #202024;
  --surface-secondary: #27272a;
  --fg: #fafafa;
  --fg-secondary: #a1a1aa;
  --border: #303036;
  --accent: #e4e4e7;
}`;

export const CUSTOMIZATION_SCHEMA = `export type CornerFamily = 'rounded' | 'standard' | 'sharp';

export type IconStyle =
  | 'stroke'
  | 'light'
  | 'solid'
  | 'bulk'
  | 'duotone'
  | 'twotone'
  | 'color';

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

export interface IconCustomization {
  corner: CornerFamily;
  style: IconStyle;
  size: number;        // 16..48 px
  strokeWidth: number; // 0.75..3 px
  color: string;       // 'currentColor' or hex string
  presetLocked?: boolean;
}`;
