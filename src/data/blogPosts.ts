import blogOpticalGridImg from '../assets/images/blog_optical_grid_1797443520404.jpg';
import blogMultiFrameworkImg from '../assets/images/blog_multi_framework_1797443520773.jpg';
import blogStrokeSystemsImg from '../assets/images/blog_stroke_systems_1797443519266.jpg';
import { DocPageId } from '../components/docs/docsData';

export type BlogCategory = 'Design Systems' | 'Engineering' | 'Guides';

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  codeExample?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  coverImage: string;
  coverAlt: string;
  figureCaption: string;
  pullQuote: string;
  fallbackTone: 'warm' | 'cool' | 'stone';
  relatedDocPage: DocPageId;
  relatedDocLabel: string;
  sections: BlogArticleSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'optical-grid-precision',
    title: 'Designing on a 24×24 Optical Grid Without Losing Sharpness',
    shortTitle: 'Optical Grid Precision',
    excerpt:
      'Why mathematical centering breaks circular and triangular glyphs, and how optical keylines keep dense interface toolbars balanced at 16px and 24px.',
    category: 'Design Systems',
    publishedAt: 'Dec 12, 2026',
    readTime: '5 min read',
    author: {
      name: 'Raka Pratama',
      role: 'Lead Icon Architect',
    },
    coverImage: blogOpticalGridImg,
    coverAlt: 'Minimalist Swiss drafting illustration showing icons calibrated on a 24x24 optical grid',
    figureCaption: 'Fig. 1 — Keyline overlay normalizing surface mass across squares, circles, and angled paths.',
    pullQuote:
      'True visual alignment lives in perceived surface area rather than raw bounding-box coordinates.',
    fallbackTone: 'warm',
    relatedDocPage: 'foundations-grid',
    relatedDocLabel: 'Explore Grid Foundations',
    sections: [
      {
        heading: 'Bounding boxes lie to human eyes',
        paragraphs: [
          'Place a crisp 20px square next to a 20px circle and a 20px play triangle inside an identical alignment row. Even when software reports the same pixel bounds, the square dominates visual weight while the triangle feels lighter and pushed slightly to the left.',
          'Every icon in manusiamonyet starts inside a strict 24×24 viewBox with a 2px live optical padding zone. Instead of stretching every symbol edge-to-edge, circular shapes extend cleanly to 20px diameter while compact squares rest at 18px so adjacent toolbar controls read as a single disciplined family.',
        ],
      },
      {
        heading: 'Pixel-snapped horizontals and verticals',
        paragraphs: [
          'Sub-pixel antialiasing softens horizontal and vertical strokes at standard 16px and 20px UI scales. Keeping primary stems centered on whole or clean half-pixel coordinates preserves crisp contrast across both high-DPI Retina panels and standard 1x external monitors.',
        ],
        codeExample: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n  <rect x="4" y="4" width="16" height="16" rx="4" />\n  <circle cx="12" cy="12" r="4" />\n</svg>`,
      },
    ],
  },
  {
    id: 'one-ast-eleven-frameworks',
    title: 'Compiling One Vector AST into Eleven Framework Runtimes',
    shortTitle: 'One AST, Eleven Formats',
    excerpt:
      'How a single normalized primitive tree outputs tree-shakable React, Vue, Svelte, Astro, Flutter, and Web components with zero manual maintenance.',
    category: 'Engineering',
    publishedAt: 'Dec 08, 2026',
    readTime: '6 min read',
    author: {
      name: 'Nadia Kusuma',
      role: 'Tooling Engineer',
    },
    coverImage: blogMultiFrameworkImg,
    coverAlt: 'Minimalist isometric illustration of translucent icon tiles above modular framework slabs',
    figureCaption: 'Fig. 2 — Structured SVG primitive nodes serialized per target runtime syntax and conventions.',
    pullQuote:
      'Shipping eleven framework adapters only scales when syntax transformation happens deterministically from one semantic AST.',
    fallbackTone: 'cool',
    relatedDocPage: 'format-react',
    relatedDocLabel: 'Browse Format Docs',
    sections: [
      {
        heading: 'Structured primitive nodes over raw markup strings',
        paragraphs: [
          'Storing icons as raw HTML strings forces fragile regular-expression replacements whenever a developer switches from React camelCase attributes like strokeWidth to standard HTML kebab-case attributes like stroke-width or Flutter Canvas calls.',
          'By keeping every glyph in manusiamonyet as typed path, circle, rect, and polyline nodes, format emitters apply exact runtime conventions — forwarding SVGProps in React and Preact, reactive attributes in Vue and Svelte, or CustomPainter primitives in Flutter.',
        ],
        codeExample: `npx manusiamonyet add search home terminal --format react\n# Emits typed TSX components synced with your corner & stroke tokens`,
      },
      {
        heading: 'Connecting CLI generators and MCP agents',
        paragraphs: [
          'The same intermediate AST powers both our CLI scaffolding command and the Model Context Protocol server, letting coding agents query semantic tags, preview stroke geometry, and insert clean framework-native icon imports automatically.',
        ],
      },
    ],
  },
  {
    id: 'corner-families-and-stroke-balance',
    title: 'Calibrating Rounded, Standard, and Sharp Corner Families',
    shortTitle: 'Corner & Stroke Systems',
    excerpt:
      'Tuning line-cap geometry, join rules, and stroke thickness from 0.75px hairline glyphs to dense solid fills without breaking brand personality.',
    category: 'Guides',
    publishedAt: 'Dec 03, 2026',
    readTime: '4 min read',
    author: {
      name: 'Dimas Aditya',
      role: 'Visual Systems Designer',
    },
    coverImage: blogStrokeSystemsImg,
    coverAlt: 'Minimalist editorial vector design-system artwork showing bezier curves and stroke terminals',
    figureCaption: 'Fig. 3 — Transitioning stroke-linecap and stroke-linejoin geometry cleanly across corner families.',
    pullQuote:
      'Typography sets a product’s voice, while corner geometry quietly anchors its tactile temperature.',
    fallbackTone: 'stone',
    relatedDocPage: 'custom-corners',
    relatedDocLabel: 'Read Corner Guidelines',
    sections: [
      {
        heading: 'Matching corner radius to interface typography',
        paragraphs: [
          'Rounded UI typography with open counters pairs naturally with round caps and generous corner radii. Precision enterprise tooling and financial terminals often read cleaner with sharp mitered joins and disciplined 1.5px stroke weights.',
          'Because manusiamonyet separates stroke weight and corner treatment cleanly at render time, teams can test Rounded, Standard, and Sharp variations live against their real card radii and button heights before locking tokens in production.',
        ],
      },
      {
        heading: 'Preventing visual noise at fine stroke weights',
        paragraphs: [
          'When dropping down to 1px or 1.25px light weights on large hero surfaces, keep inner counter clearance at least twice the stroke width so parallel strokes never optically fuse on low-contrast backgrounds.',
        ],
      },
    ],
  },
];
