import React, { useMemo, useState } from 'react';
import { ICONS } from '../../data/icons';
import { IconCustomization, IconDefinition } from '../../types/icon';
import { IconGlyph } from '../IconGlyph';
import { CodeBlock } from '../ui/CodeBlock';
import { SegmentedControl } from '../ui/SegmentedControl';
import { DocCallout } from './DocCallout';
import {
  A11Y_HTML_EXAMPLE,
  CUSTOMIZATION_SCHEMA,
  DocPageId,
  GRID_METRICS,
  PROPS_FRAMEWORK_MATRIX,
  TOKEN_CSS,
  TOKEN_ROWS,
} from './docsData';

interface FoundationsDocsPagesProps {
  activePage: Extract<
    DocPageId,
    | 'foundations-grid'
    | 'foundations-accessibility'
    | 'foundations-tokens'
    | 'foundations-api'
  >;
  sampleIcon: IconDefinition;
  customization: IconCustomization;
  onNotify: (message: string, detail?: string) => void;
}

export const FoundationsDocsPages: React.FC<FoundationsDocsPagesProps> = ({
  activePage,
  sampleIcon,
  customization,
  onNotify,
}) => {
  const [gridViewMode, setGridViewMode] = useState<'outline' | 'solid'>('outline');
  const [showKeylines, setShowKeylines] = useState<'on' | 'off'>('on');

  const folderIcon = useMemo(
    () => ICONS.find((i) => i.name === 'folder') ?? sampleIcon,
    [sampleIcon],
  );
  const bellIcon = useMemo(
    () => ICONS.find((i) => i.name === 'bell') ?? sampleIcon,
    [sampleIcon],
  );

  if (activePage === 'foundations-grid') {
    const gridIcons = [sampleIcon, folderIcon, bellIcon];

    return (
      <div className="space-y-8">
        <section id="doc-sub-grid-spec" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
              24×24 optical viewBox
            </h2>
            <div className="flex items-center gap-2">
              <SegmentedControl<'on' | 'off'>
                ariaLabel="Keylines overlay"
                size="sm"
                value={showKeylines}
                onChange={setShowKeylines}
                options={[
                  { value: 'on', label: 'Keylines on' },
                  { value: 'off', label: 'Keylines off' },
                ]}
              />
              <SegmentedControl<'outline' | 'solid'>
                ariaLabel="Geometry preview mode"
                size="sm"
                value={gridViewMode}
                onChange={setGridViewMode}
                options={[
                  { value: 'outline', label: 'Outline' },
                  { value: 'solid', label: 'Solid' },
                ]}
              />
            </div>
          </div>

          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Every glyph shares a consistent <code className="font-mono text-[13px]">24 × 24</code> coordinate system with a <code className="font-mono text-[13px]">2px</code> outer trim margin so icons align pixel-for-pixel inside toolbars, inputs, and dense data tables.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {gridIcons.map((glyph) => (
              <div
                key={glyph.name}
                className="flex flex-col items-center gap-2.5 rounded-[22px] bg-[var(--surface)] p-4"
              >
                <div className="relative flex h-36 w-36 items-center justify-center rounded-[18px] bg-[var(--bg)] preview-grid-bg overflow-hidden">
                  {showKeylines === 'on' && (
                    <svg
                      viewBox="0 0 24 24"
                      width="144"
                      height="144"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 text-zinc-500/35 dark:text-zinc-400/35"
                    >
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.18"
                        strokeDasharray="0.6 0.6"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.16"
                      />
                      <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="1.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.16"
                      />
                      <line
                        x1="12"
                        y1="0"
                        x2="12"
                        y2="24"
                        stroke="currentColor"
                        strokeWidth="0.14"
                      />
                      <line
                        x1="0"
                        y1="12"
                        x2="24"
                        y2="12"
                        stroke="currentColor"
                        strokeWidth="0.14"
                      />
                    </svg>
                  )}
                  <div className="relative z-10 text-[var(--fg)]">
                    <IconGlyph
                      icon={glyph}
                      styleType={gridViewMode === 'solid' ? 'solid' : 'stroke'}
                      corner={customization.corner}
                      size={144}
                      strokeWidth={1.75}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[13px]">
                  <span className="font-medium text-[var(--fg)]">{glyph.displayName}</span>
                  <span className="text-[var(--fg-muted)]">·</span>
                  <span className="font-mono text-xs font-normal text-[var(--fg-muted)]">24×24</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="doc-sub-live-area"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Live area & keylines
          </h2>
          <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                  <th className="px-4 py-3 font-semibold">Property</th>
                  <th className="px-4 py-3 font-semibold">Specification</th>
                  <th className="px-4 py-3 font-semibold">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {GRID_METRICS.map((row) => (
                  <tr key={row.property} className="even:bg-[var(--surface-secondary)]/35">
                    <td className="px-4 py-3 font-medium text-[var(--fg)]">{row.property}</td>
                    <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">
                      {row.value}
                    </td>
                    <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="doc-sub-pixel-snapping"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Outline vs solid pairing
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Rather than naively applying <code className="font-mono text-[13px]">fill</code> to open stroke paths, every icon ships dual authored <code className="font-mono text-[13px]">outline</code> and <code className="font-mono text-[13px]">solid</code> SVG node arrays. This keeps interior cutouts crisp in Solid, Bulk, and Duotone styles without path self-intersection artifacts.
          </p>
        </section>
      </div>
    );
  }

  if (activePage === 'foundations-accessibility') {
    return (
      <div className="space-y-8">
        <section id="doc-sub-a11y-decorative" className="scroll-mt-24 space-y-4">
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Decorative vs informative
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Icons that sit alongside visible text labels are purely decorative and must carry <code className="font-mono text-[13px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">aria-hidden="true"</code> so screen readers do not announce redundant descriptions. Standalone status icons without adjacent text should expose <code className="font-mono text-[13px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">role="img"</code> and an <code className="font-mono text-[13px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--fg)]">aria-label</code>.
          </p>
          <CodeBlock
            code={A11Y_HTML_EXAMPLE}
            language="html"
            filename="icons-a11y.html"
            onCopySuccess={() => onNotify('Copied accessibility markup', 'icons-a11y.html')}
          />
        </section>

        <section
          id="doc-sub-a11y-interactive"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Icon-only controls
          </h2>
          <DocCallout variant="warning" title="Always label the parent button or link">
            Never place <code className="font-mono text-xs">aria-label</code> only on the inner <code className="font-mono text-xs">&lt;svg&gt;</code> while leaving the parent <code className="font-mono text-xs">&lt;button&gt;</code> unlabeled. Keep <code className="font-mono text-xs">aria-label</code> on the interactive control itself and leave the glyph <code className="font-mono text-xs">aria-hidden="true"</code>.
          </DocCallout>
        </section>

        <section
          id="doc-sub-a11y-contrast"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Contrast & touch targets
          </h2>
          <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                  <th className="px-4 py-3 font-semibold">Requirement</th>
                  <th className="px-4 py-3 font-semibold">Minimum Standard</th>
                  <th className="px-4 py-3 font-semibold">Guidance</th>
                </tr>
              </thead>
              <tbody>
                <tr className="even:bg-[var(--surface-secondary)]/35">
                  <td className="px-4 py-3 font-medium text-[var(--fg)]">UI graphical contrast</td>
                  <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">
                    ≥ 3.0 : 1
                  </td>
                  <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">
                    Required by WCAG 2.1 SC 1.4.11 against adjacent button/card backgrounds.
                  </td>
                </tr>
                <tr className="even:bg-[var(--surface-secondary)]/35">
                  <td className="px-4 py-3 font-medium text-[var(--fg)]">Desktop hit target</td>
                  <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">
                    ≥ 40 × 40 px
                  </td>
                  <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">
                    Pad 18–24px glyphs inside spacious clickable buttons.
                  </td>
                </tr>
                <tr className="even:bg-[var(--surface-secondary)]/35">
                  <td className="px-4 py-3 font-medium text-[var(--fg)]">Touch / mobile target</td>
                  <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">
                    ≥ 44 × 44 px
                  </td>
                  <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">
                    Ensures reliable thumb tapping on touchscreens.
                  </td>
                </tr>
                <tr className="even:bg-[var(--surface-secondary)]/35">
                  <td className="px-4 py-3 font-medium text-[var(--fg)]">Focus ring visibility</td>
                  <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)]">
                    focus-visible:ring-2
                  </td>
                  <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">
                    Preserve high-contrast keyboard focus outlines on every icon button.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  if (activePage === 'foundations-tokens') {
    return (
      <div className="space-y-8">
        <section id="doc-sub-token-palette" className="scroll-mt-24 space-y-4">
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Light & dark surface tokens
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Master Icon Library uses a restrained monochrome neutral system with matched light and dark CSS custom properties so icons stay crisp on every elevation layer.
          </p>
          <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                  <th className="px-4 py-3 font-semibold">Token</th>
                  <th className="px-4 py-3 font-semibold">Light</th>
                  <th className="px-4 py-3 font-semibold">Dark</th>
                  <th className="px-4 py-3 font-semibold">Role</th>
                </tr>
              </thead>
              <tbody>
                {TOKEN_ROWS.map((row) => (
                  <tr key={row.name} className="even:bg-[var(--surface-secondary)]/35">
                    <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)] tabular-nums">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 rounded-full shadow-xs shrink-0"
                          style={{ backgroundColor: row.light }}
                        />
                        <span>{row.light}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)] tabular-nums">
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 rounded-full shadow-xs shrink-0"
                          style={{ backgroundColor: row.dark }}
                        />
                        <span>{row.dark}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="doc-sub-token-tailwind"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Tailwind v4 dark mode
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            In Tailwind CSS v4, declare <code className="font-mono text-[13px]">@custom-variant dark (&amp;:where(.dark, .dark *));</code> right below <code className="font-mono text-[13px]">@import "tailwindcss";</code> so toggling <code className="font-mono text-[13px]">.dark</code> on <code className="font-mono text-[13px]">&lt;html&gt;</code> switches all tokens and <code className="font-mono text-[13px]">dark:*</code> utilities cleanly.
          </p>
          <CodeBlock
            code={TOKEN_CSS}
            language="css"
            filename="src/index.css"
            onCopySuccess={() => onNotify('Copied CSS tokens', 'src/index.css')}
          />
        </section>

        <section
          id="doc-sub-token-mapping"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Binding tokens to icons
          </h2>
          <DocCallout variant="tip" title="Zero manual dark-mode overrides per icon">
            Because generated web components default to <code className="font-mono text-xs">color="currentColor"</code>, applying <code className="font-mono text-xs">text-[var(--fg)]</code> or <code className="font-mono text-xs">text-[var(--fg-secondary)]</code> on a parent wrapper automatically updates both stroke and duotone backdrop opacity across light and dark modes.
          </DocCallout>
        </section>
      </div>
    );
  }

  // foundations-api
  return (
    <div className="space-y-8">
      <section id="doc-sub-api-props" className="scroll-mt-24 space-y-4">
        <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
          Unified component props
        </h2>
        <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                <th className="px-4 py-3 font-semibold">Prop</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Default</th>
                <th className="px-4 py-3 font-semibold">Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr className="even:bg-[var(--surface-secondary)]/35">
                <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">size</td>
                <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">number | string</td>
                <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">24</td>
                <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">
                  Sets SVG width and height (<code className="font-mono text-xs">double</code> in Flutter).
                </td>
              </tr>
              <tr className="even:bg-[var(--surface-secondary)]/35">
                <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">strokeWidth</td>
                <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">number</td>
                <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">1.75</td>
                <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">
                  Bound to outline layers (omitted for <code className="font-mono text-xs">solid</code>; scaled 0.65× for <code className="font-mono text-xs">light</code>).
                </td>
              </tr>
              <tr className="even:bg-[var(--surface-secondary)]/35">
                <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">color</td>
                <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">string</td>
                <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)]">currentColor</td>
                <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">
                  Bound to <code className="font-mono text-xs">stroke</code> and <code className="font-mono text-xs">fill</code> layers (<code className="font-mono text-xs">Color?</code> in Flutter).
                </td>
              </tr>
              <tr className="even:bg-[var(--surface-secondary)]/35">
                <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--fg)]">...props</td>
                <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">SVGProps</td>
                <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)]">—</td>
                <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">
                  Spread onto root <code className="font-mono text-xs">&lt;svg&gt;</code> in React, React Native, and Svelte.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section
        id="doc-sub-api-matrix"
        className="scroll-mt-24 space-y-4 pt-2"
      >
        <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
          Cross-framework mapping
        </h2>
        <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                <th className="px-4 py-3 font-semibold">Format</th>
                <th className="px-4 py-3 font-semibold">Size</th>
                <th className="px-4 py-3 font-semibold">Stroke Width</th>
                <th className="px-4 py-3 font-semibold">Color</th>
              </tr>
            </thead>
            <tbody>
              {PROPS_FRAMEWORK_MATRIX.map((row) => (
                <tr key={row.format} className="even:bg-[var(--surface-secondary)]/35">
                  <td className="px-4 py-3 font-medium text-[var(--fg)]">{row.format}</td>
                  <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">
                    {row.sizeProp}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">
                    {row.strokeProp}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">
                    {row.colorProp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        id="doc-sub-api-schema"
        className="scroll-mt-24 space-y-4 pt-2"
      >
        <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
          TypeScript schema
        </h2>
        <CodeBlock
          code={CUSTOMIZATION_SCHEMA}
          language="ts"
          filename="types/icon.ts"
          onCopySuccess={() => onNotify('Copied TypeScript schema', 'types/icon.ts')}
        />
      </section>
    </div>
  );
};
