import React, { useMemo, useState } from 'react';
import { ICONS } from '../../data/icons';
import {
  CornerFamily,
  IconCustomization,
  IconDefinition,
  IconStyle,
  IntegrationFormat,
} from '../../types/icon';
import {
  generateIntegrationCode,
  getCornerSvgAttrs,
  getEffectiveStrokeWidth,
  INTEGRATION_FORMATS,
} from '../../utils/codeGenerator';
import { isStyleFree } from '../../utils/subscription';
import { COLOR_SWATCHES } from '../CustomizePanel';
import { IconGlyph } from '../IconGlyph';
import { CodeBlock } from '../ui/CodeBlock';
import { DocCallout } from './DocCallout';
import {
  COLOR_USAGE_CSS,
  CORNER_SPECS,
  DIMENSION_CONTEXTS,
  DIMENSION_SIZES,
  DocPageId,
  STROKE_WEIGHTS,
  STYLE_SPECS,
} from './docsData';

interface CustomizationDocsPagesProps {
  activePage: Extract<
    DocPageId,
    'custom-styles' | 'custom-corners' | 'custom-dimensions' | 'custom-colors'
  >;
  sampleIcon: IconDefinition;
  customization: IconCustomization;
  integrationFormat: IntegrationFormat;
  onNotify: (message: string, detail?: string) => void;
}

export const CustomizationDocsPages: React.FC<CustomizationDocsPagesProps> = ({
  activePage,
  sampleIcon,
  customization,
  integrationFormat,
  onNotify,
}) => {
  const [previewStyle, setPreviewStyle] = useState<IconStyle>(customization.style);
  const [previewCorner, setPreviewCorner] = useState<CornerFamily>(customization.corner);
  const [previewSize, setPreviewSize] = useState<number>(customization.size);
  const [previewStroke, setPreviewStroke] = useState<number>(customization.strokeWidth);
  const [previewColor, setPreviewColor] = useState<string>(customization.color);

  const activeFormatMeta =
    INTEGRATION_FORMATS.find((f) => f.id === integrationFormat) ?? INTEGRATION_FORMATS[0];

  const folderIcon = useMemo(
    () => ICONS.find((i) => i.name === 'folder') ?? sampleIcon,
    [sampleIcon],
  );
  const rectIcon = useMemo(
    () => ICONS.find((i) => i.name === 'square') ?? folderIcon,
    [folderIcon],
  );

  const styleSnippet = useMemo(
    () =>
      generateIntegrationCode(
        sampleIcon,
        { ...customization, style: previewStyle },
        integrationFormat,
      ),
    [sampleIcon, customization, previewStyle, integrationFormat],
  );

  const cornerSnippet = useMemo(
    () =>
      generateIntegrationCode(
        folderIcon,
        { ...customization, corner: previewCorner, style: 'stroke' },
        integrationFormat,
      ),
    [folderIcon, customization, previewCorner, integrationFormat],
  );

  const colorSnippet = useMemo(
    () =>
      generateIntegrationCode(
        sampleIcon,
        { ...customization, color: previewColor },
        integrationFormat,
      ),
    [sampleIcon, customization, previewColor, integrationFormat],
  );

  if (activePage === 'custom-styles') {
    const activeStyleSpec =
      STYLE_SPECS.find((s) => s.id === previewStyle) ?? STYLE_SPECS[0];

    return (
      <div className="space-y-8">
        <section id="doc-sub-style-overview" className="scroll-mt-24 space-y-4">
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            7 icon styles
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Every icon silhouette renders across seven distinct vector layer treatments. Click any style card below to inspect its layer structure and live <span className="font-medium text-[var(--fg)]">{activeFormatMeta.label}</span> output.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {STYLE_SPECS.map((st) => {
              const selected = previewStyle === st.id;
              const free = isStyleFree('rounded', st.id);
              const effStroke = getEffectiveStrokeWidth(st.id, customization.strokeWidth);
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setPreviewStyle(st.id)}
                  aria-pressed={selected}
                  className={`flex items-start gap-3.5 rounded-[20px] p-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    selected
                      ? 'nav-active-gradient'
                      : 'bg-[var(--surface)] hover:bg-[var(--surface-secondary)]/70'
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-elevated)] text-[var(--fg)]">
                    <IconGlyph
                      icon={sampleIcon}
                      styleType={st.id}
                      corner={customization.corner}
                      size={22}
                      strokeWidth={customization.strokeWidth}
                      color={customization.color}
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[var(--fg)]">{st.label}</span>
                      {!free && (
                        <span
                          aria-label="PRO style"
                          title="PRO"
                          className="h-1.5 w-1.5 rounded-full bg-zinc-700 dark:bg-zinc-300"
                        />
                      )}
                      <span className="text-xs text-[var(--fg-muted)]">·</span>
                      <span className="font-mono text-xs font-normal text-[var(--fg-muted)] tabular-nums">
                        {st.id === 'solid' ? 'fill-only' : `${effStroke}px`}
                      </span>
                    </div>
                    <p className="text-[13px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                      {st.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section
          id="doc-sub-layer-architecture"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Layer & opacity specs
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Each style composes <code className="font-mono text-[13px]">outline</code> and <code className="font-mono text-[13px]">solid</code> SVG node sets with deterministic opacity ratios so icons retain legibility in both light and dark UI themes.
          </p>
          <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                  <th className="px-4 py-3 font-semibold">Style</th>
                  <th className="px-4 py-3 font-semibold">Fill Layer</th>
                  <th className="px-4 py-3 font-semibold">Stroke Layer</th>
                  <th className="px-4 py-3 font-semibold">Opacity</th>
                  <th className="px-4 py-3 font-semibold">Tier</th>
                </tr>
              </thead>
              <tbody>
                {STYLE_SPECS.map((st) => (
                  <tr key={st.id} className="even:bg-[var(--surface-secondary)]/35">
                    <td className="px-4 py-3 font-medium text-[var(--fg)]">{st.label}</td>
                    <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">
                      {st.fillSpec}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg-secondary)]">
                      {st.strokeSpec}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">
                      {st.opacitySpec}
                    </td>
                    <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">{st.tier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="doc-sub-style-live-code"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Generated style code
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Live generated <span className="font-medium text-[var(--fg)]">{activeStyleSpec.label}</span> output for <span className="font-medium text-[var(--fg)]">{activeFormatMeta.label}</span>:
          </p>
          <CodeBlock
            code={styleSnippet.code}
            language={styleSnippet.language}
            filename={styleSnippet.filename}
            onCopySuccess={() =>
              onNotify(`Copied ${activeStyleSpec.label} code`, styleSnippet.filename)
            }
            maxHeightClass="max-h-[300px]"
          />
        </section>
      </div>
    );
  }

  if (activePage === 'custom-corners') {
    const activeCornerMeta =
      CORNER_SPECS.find((c) => c.id === previewCorner) ?? CORNER_SPECS[0];

    return (
      <div className="space-y-8">
        <section id="doc-sub-corner-families" className="scroll-mt-24 space-y-4">
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            3 corner families
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Corner geometry shapes stroke terminals, path joins, and rectangular corner radii across the entire catalog. Select a family below to inspect live geometry.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {CORNER_SPECS.map((c) => {
              const selected = previewCorner === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setPreviewCorner(c.id)}
                  aria-pressed={selected}
                  className={`rounded-[20px] p-4 text-left space-y-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    selected
                      ? 'nav-active-gradient'
                      : 'bg-[var(--surface)] hover:bg-[var(--surface-secondary)]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--fg)]">
                      <span>{c.label}</span>
                      {c.tier === 'PRO' && (
                        <span
                          aria-label="PRO corner"
                          title="PRO"
                          className="h-1.5 w-1.5 rounded-full bg-zinc-700 dark:bg-zinc-300"
                        />
                      )}
                    </span>
                    <div className="flex items-center gap-1.5 text-[var(--fg)]">
                      <IconGlyph
                        icon={folderIcon}
                        styleType="stroke"
                        corner={c.id}
                        size={18}
                        strokeWidth={1.75}
                      />
                      <IconGlyph
                        icon={rectIcon}
                        styleType="stroke"
                        corner={c.id}
                        size={18}
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>
                  <p className="text-[13px] font-normal leading-relaxed text-[var(--fg-secondary)]">
                    {c.description}
                  </p>
                  <div className="font-mono text-xs font-normal text-[var(--fg-muted)] pt-1">
                    cap: {c.linecap} · join: {c.linejoin}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section
          id="doc-sub-svg-cap-join"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Cap, join & rect radius
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            In addition to SVG <code className="font-mono text-[13px]">stroke-linecap</code> and <code className="font-mono text-[13px]">stroke-linejoin</code>, the generator transforms <code className="font-mono text-[13px]">&lt;rect rx&gt;</code> primitives automatically to guarantee uniform angular crispness.
          </p>

          <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                  <th className="px-4 py-3 font-semibold">Corner</th>
                  <th className="px-4 py-3 font-semibold">stroke-linecap</th>
                  <th className="px-4 py-3 font-semibold">stroke-linejoin</th>
                  <th className="px-4 py-3 font-semibold">&lt;rect&gt; rx Rule</th>
                  <th className="px-4 py-3 font-semibold">Tier</th>
                </tr>
              </thead>
              <tbody>
                {CORNER_SPECS.map((c) => {
                  const attrs = getCornerSvgAttrs(c.id);
                  return (
                    <tr key={c.id} className="even:bg-[var(--surface-secondary)]/35">
                      <td className="px-4 py-3 font-medium text-[var(--fg)]">{c.label}</td>
                      <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)]">
                        {attrs.strokeLinecap}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)]">
                        {attrs.strokeLinejoin}
                      </td>
                      <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">{c.rectRule}</td>
                      <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">{c.tier}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="doc-sub-corner-live-code"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Geometry code output
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Generated <span className="font-medium text-[var(--fg)]">{activeCornerMeta.label}</span> attributes for <span className="font-medium text-[var(--fg)]">{activeFormatMeta.label}</span>:
          </p>
          <CodeBlock
            code={cornerSnippet.code}
            language={cornerSnippet.language}
            filename={cornerSnippet.filename}
            onCopySuccess={() =>
              onNotify(`Copied ${activeCornerMeta.label} corner snippet`, cornerSnippet.filename)
            }
            maxHeightClass="max-h-[280px]"
          />
        </section>
      </div>
    );
  }

  if (activePage === 'custom-dimensions') {
    const lightEffective = getEffectiveStrokeWidth('light', previewStroke);
    return (
      <div className="space-y-8">
        <section id="doc-sub-size-scale" className="scroll-mt-24 space-y-4">
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Size scale (16–48px)
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Icons scale cleanly between <code className="font-mono text-[13px]">16px</code> and <code className="font-mono text-[13px]">48px</code> in <code className="font-mono text-[13px]">2px</code> increments while preserving a fixed <code className="font-mono text-[13px]">0 0 24 24</code> viewBox. Click a size below to inspect real pixel proportion.
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {DIMENSION_SIZES.map((sz) => {
              const selected = previewSize === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setPreviewSize(sz)}
                  aria-pressed={selected}
                  className={`flex flex-col items-center justify-between gap-2 rounded-[20px] px-3 py-3.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    selected
                      ? 'nav-active-gradient'
                      : 'bg-[var(--surface)] hover:bg-[var(--surface-secondary)]/70'
                  }`}
                >
                  <div className="flex h-12 items-center justify-center text-[var(--fg)]">
                    <IconGlyph
                      icon={sampleIcon}
                      styleType="stroke"
                      corner={customization.corner}
                      size={sz}
                      strokeWidth={previewStroke}
                      color={customization.color}
                    />
                  </div>
                  <span className="font-mono text-xs font-medium text-[var(--fg-secondary)] tabular-nums">
                    {sz}px
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          id="doc-sub-stroke-weights"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            Stroke weight (0.75–3px)
          </h2>
          <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Adjust stroke thickness from <code className="font-mono text-[13px]">0.75px</code> hairline to <code className="font-mono text-[13px]">3px</code> bold in <code className="font-mono text-[13px]">0.25px</code> steps. Selecting <span className="font-medium text-[var(--fg)]">Light</span> automatically calculates <code className="font-mono text-[13px]">max(0.75, strokeWidth × 0.65)</code> ({lightEffective}px at {previewStroke}px).
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {STROKE_WEIGHTS.map((sw) => {
              const selected = previewStroke === sw;
              const effLight = getEffectiveStrokeWidth('light', sw);
              return (
                <button
                  key={sw}
                  type="button"
                  onClick={() => setPreviewStroke(sw)}
                  aria-pressed={selected}
                  className={`flex flex-col items-center gap-2 rounded-[20px] p-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    selected
                      ? 'nav-active-gradient'
                      : 'bg-[var(--surface)] hover:bg-[var(--surface-secondary)]/70'
                  }`}
                >
                  <div className="flex items-center gap-3 text-[var(--fg)]">
                    <IconGlyph
                      icon={sampleIcon}
                      styleType="stroke"
                      corner={customization.corner}
                      size={22}
                      strokeWidth={sw}
                    />
                    <IconGlyph
                      icon={sampleIcon}
                      styleType="light"
                      corner={customization.corner}
                      size={22}
                      strokeWidth={sw}
                    />
                  </div>
                  <div className="text-center">
                    <div className="font-mono text-xs font-semibold text-[var(--fg)] tabular-nums">
                      {sw}px
                    </div>
                    <div className="font-mono text-xs font-normal text-[var(--fg-muted)] tabular-nums">
                      light: {effLight}px
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <DocCallout variant="note" title="Stroke slider behavior in Solid style">
            When the active style is set to <span className="font-medium text-[var(--fg)]">Solid</span>, the stroke control locks and exported code omits <code className="font-mono text-xs">strokeWidth</code> because Solid silhouettes render strictly via filled geometry.
          </DocCallout>
        </section>

        <section
          id="doc-sub-optical-pairing"
          className="scroll-mt-24 space-y-4 pt-2"
        >
          <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
            UI context pairing
          </h2>
          <div className="overflow-x-auto rounded-[22px] bg-[var(--surface)]">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--surface-secondary)]/70 text-[var(--fg-secondary)]">
                  <th className="px-4 py-3 font-semibold">UI Context</th>
                  <th className="px-4 py-3 font-semibold">Recommended Size</th>
                  <th className="px-4 py-3 font-semibold">Stroke Width</th>
                  <th className="px-4 py-3 font-semibold">Optical Notes</th>
                </tr>
              </thead>
              <tbody>
                {DIMENSION_CONTEXTS.map((row) => (
                  <tr key={row.context} className="even:bg-[var(--surface-secondary)]/35">
                    <td className="px-4 py-3 font-medium text-[var(--fg)]">{row.context}</td>
                    <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">
                      {row.size}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-normal text-[var(--fg)] tabular-nums">
                      {row.stroke}
                    </td>
                    <td className="px-4 py-3 font-normal text-[var(--fg-secondary)]">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  // custom-colors
  return (
    <div className="space-y-8">
      <section id="doc-sub-color-swatches" className="scroll-mt-24 space-y-4">
        <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
          Swatches & hex presets
        </h2>
        <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
          Choose between inherited <code className="font-mono text-[13px]">currentColor</code>, six curated palette swatches, or any custom 6-digit hex value. Click a preset below to inspect how icons render across surfaces.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {COLOR_SWATCHES.map((preset) => {
            const selected = previewColor.toLowerCase() === preset.value.toLowerCase();
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => setPreviewColor(preset.value)}
                aria-pressed={selected}
                className={`flex items-center gap-3 rounded-[20px] p-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  selected
                    ? 'nav-active-gradient'
                    : 'bg-[var(--surface)] hover:bg-[var(--surface-secondary)]/70'
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--bg)]">
                  <IconGlyph
                    icon={sampleIcon}
                    styleType="duotone"
                    corner={customization.corner}
                    size={20}
                    strokeWidth={customization.strokeWidth}
                    color={preset.value}
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[var(--fg)]">{preset.label}</div>
                  <div className="font-mono text-xs font-normal text-[var(--fg-muted)] truncate">
                    {preset.hexDisplay}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section
        id="doc-sub-currentcolor-cascade"
        className="scroll-mt-24 space-y-4 pt-2"
      >
        <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
          currentColor vs explicit hex
        </h2>
        <p className="text-[15px] font-normal leading-relaxed text-[var(--fg-secondary)]">
          Keeping <code className="font-mono text-[13px]">color="currentColor"</code> lets icons automatically adapt to hover, disabled, and dark-mode text colors from their parent button or link without hardcoding theme hexes into SVG paths.
        </p>
        <CodeBlock
          code={COLOR_USAGE_CSS}
          language="css"
          filename="icon-colors.css"
          onCopySuccess={() => onNotify('Copied CSS color snippet', 'icon-colors.css')}
        />
      </section>

      <section
        id="doc-sub-platform-color-notes"
        className="scroll-mt-24 space-y-4 pt-2"
      >
        <h2 className="text-[22px] sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
          Color style & native fallbacks
        </h2>
        <div className="space-y-3">
          <DocCallout variant="tip" title="Default #615FFF accent in Color style">
            When you switch to the <span className="font-medium text-[var(--fg)]">Color</span> style while color is still <code className="font-mono text-xs">currentColor</code>, generated components resolve automatically to <code className="font-mono text-xs">#615FFF</code> (with a 20% tinted backdrop fill) so dual-tone emphasis stays vibrant.
          </DocCallout>
          <DocCallout variant="note" title="React Native & Flutter defaults">
            Native mobile views do not support CSS <code className="font-mono text-xs">currentColor</code> inheritance. React Native defaults to <code className="font-mono text-xs">#18181B</code> and Flutter accepts an optional <code className="font-mono text-xs">Color?</code> tinted via <code className="font-mono text-xs">ColorFilter.mode(color!, BlendMode.srcIn)</code>.
          </DocCallout>
        </div>

        <CodeBlock
          code={colorSnippet.code}
          language={colorSnippet.language}
          filename={colorSnippet.filename}
          onCopySuccess={() => onNotify('Copied color-bound component', colorSnippet.filename)}
          maxHeightClass="max-h-[260px]"
        />
      </section>
    </div>
  );
};
