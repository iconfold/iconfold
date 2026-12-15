import test from 'node:test';
import assert from 'node:assert/strict';
import { ICONS } from '../data/icons';
import {
  generateAngularComponent,
  generateAstroComponent,
  generateDataUri,
  generateFlutterWidget,
  generateHonoComponent,
  generateHtmlSnippet,
  generateIntegrationCode,
  generatePreactComponent,
  generateReactComponent,
  generateReactNativeComponent,
  generateStaticSvg,
  generateSvgMarkup,
  generateSvelteComponent,
  generateVueComponent,
  getEffectiveStrokeWidth,
  INTEGRATION_FORMATS,
  toPascalCase,
  toSnakeCase,
} from './codeGenerator';

const BASE_CUSTOMIZATION = {
  corner: 'rounded' as const,
  style: 'stroke' as const,
  size: 24,
  strokeWidth: 1.75,
  color: 'currentColor',
  presetLocked: false,
};

test('toPascalCase and toSnakeCase convert kebab names accurately', () => {
  assert.equal(toPascalCase('arrow-up-right'), 'ArrowUpRight');
  assert.equal(toPascalCase('terminal'), 'Terminal');
  assert.equal(toPascalCase('volume-2'), 'Volume2');
  assert.equal(toSnakeCase('arrow-up-right'), 'arrow_up_right');
});

test('generateSvgMarkup outputs valid stroke, solid, duotone, bulk, and color SVG', () => {
  const icon = ICONS.find((i) => i.name === 'search')!;
  const strokeSvg = generateSvgMarkup(icon, BASE_CUSTOMIZATION);
  assert.match(strokeSvg, /stroke="currentColor"/);
  assert.match(strokeSvg, /stroke-width="1\.75"/);
  assert.match(strokeSvg, /stroke-linecap="round"/);

  const sharpSvg = generateSvgMarkup(icon, { ...BASE_CUSTOMIZATION, corner: 'sharp' });
  assert.match(sharpSvg, /stroke-linecap="square"/);
  assert.match(sharpSvg, /stroke-linejoin="miter"/);

  const solidSvg = generateSvgMarkup(icon, {
    ...BASE_CUSTOMIZATION,
    style: 'solid',
    size: 32,
    color: '#615FFF',
  });
  assert.match(solidSvg, /width="32"/);
  assert.match(solidSvg, /fill="#615FFF"/);
  assert.match(solidSvg, /fill-rule="evenodd"/);

  const duotoneSvg = generateSvgMarkup(icon, {
    ...BASE_CUSTOMIZATION,
    style: 'duotone',
  });
  assert.match(duotoneSvg, /fill-opacity="0\.16"/);
  assert.match(duotoneSvg, /stroke="currentColor"/);

  const colorSvg = generateSvgMarkup(icon, {
    ...BASE_CUSTOMIZATION,
    style: 'color',
  });
  assert.match(colorSvg, /#615FFF/);
  assert.match(colorSvg, /fill-opacity="0\.2"/);
});

test('getEffectiveStrokeWidth thins stroke in light mode', () => {
  assert.equal(getEffectiveStrokeWidth('stroke', 2), 2);
  assert.ok(getEffectiveStrokeWidth('light', 2) < 1.5);
});

test('generateHtmlSnippet includes aria-hidden and corner/style comment', () => {
  const icon = ICONS.find((i) => i.name === 'folder')!;
  const html = generateHtmlSnippet(icon, {
    ...BASE_CUSTOMIZATION,
    corner: 'standard',
    style: 'twotone',
    size: 20,
  });
  assert.match(html, /class="icon icon-folder"/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /standard \/ twotone/);
});

test('generateReactComponent generates valid TSX with camelCase SVG attributes and reactive props', () => {
  const icon = ICONS.find((i) => i.name === 'terminal')!;
  const tsx = generateReactComponent(
    icon,
    { ...BASE_CUSTOMIZATION, style: 'solid' },
    true,
  );
  assert.match(tsx, /export function TerminalIcon/);
  assert.match(tsx, /fillRule="evenodd"/);
  assert.match(tsx, /clipRule="evenodd"/);
  assert.match(tsx, /fill=\{color\}/);
  assert.doesNotMatch(tsx, /fill-rule=/);
});

test('generateReactNativeComponent generates react-native-svg component', () => {
  const icon = ICONS.find((i) => i.name === 'search')!;
  const rn = generateReactNativeComponent(icon, BASE_CUSTOMIZATION);
  assert.match(rn, /from 'react-native-svg'/);
  assert.match(rn, /<Svg/);
  assert.match(rn, /<Circle/);
  assert.match(rn, /<Line/);
  assert.match(rn, /stroke=\{color\}/);
  assert.match(rn, /strokeWidth=\{strokeWidth\}/);
});

test('generateVueComponent, generateSvelteComponent, generateFlutterWidget, and generateAngularComponent output valid framework code with prop bindings', () => {
  const icon = ICONS.find((i) => i.name === 'arrow-down')!;

  const vue = generateVueComponent(icon, BASE_CUSTOMIZATION);
  assert.match(vue, /<script setup lang="ts">/);
  assert.match(vue, /withDefaults/);
  assert.match(vue, /:stroke="color"/);
  assert.match(vue, /:stroke-width="strokeWidth"/);
  assert.match(vue, /<template>/);

  const svelte = generateSvelteComponent(icon, BASE_CUSTOMIZATION);
  assert.match(svelte, /<script lang="ts">/);
  assert.match(svelte, /export let size: number \| string = 24;/);
  assert.match(svelte, /stroke=\{color\}/);
  assert.match(svelte, /stroke-width=\{strokeWidth\}/);
  assert.match(svelte, /\{\.\.\.\$\$restProps\}/);

  const flutter = generateFlutterWidget(icon, BASE_CUSTOMIZATION);
  assert.match(flutter, /package:flutter_svg\/flutter_svg\.dart/);
  assert.match(flutter, /class ArrowDownIcon extends StatelessWidget/);
  assert.match(flutter, /SvgPicture\.string/);

  const angular = generateAngularComponent(icon, BASE_CUSTOMIZATION);
  assert.match(angular, /@Component\(/);
  assert.match(angular, /selector: 'app-arrow-down-icon'/);
  assert.match(angular, /standalone: true/);
  assert.match(angular, /\[attr\.stroke\]="color"/);
  assert.match(angular, /\[attr\.stroke-width\]="strokeWidth"/);
  assert.match(angular, /export class ArrowDownIconComponent/);
});

test('generatePreactComponent, generateAstroComponent, generateHonoComponent, and generateStaticSvg output valid code', () => {
  const icon = ICONS.find((i) => i.name === 'terminal')!;

  const preact = generatePreactComponent(icon, BASE_CUSTOMIZATION);
  assert.match(preact, /from 'preact'/);
  assert.match(preact, /JSX\.SVGAttributes<SVGSVGElement>/);
  assert.match(preact, /strokeWidth=\{strokeWidth\}/);
  assert.match(preact, /export function TerminalIcon/);

  const astro = generateAstroComponent(icon, BASE_CUSTOMIZATION);
  assert.match(astro, /^---\nexport interface Props/);
  assert.match(astro, /= Astro\.props;/);
  assert.match(astro, /stroke-width=\{strokeWidth\}/);
  assert.match(astro, /class=\{className\}/);

  const hono = generateHonoComponent(icon, BASE_CUSTOMIZATION);
  assert.match(hono, /from 'hono\/jsx'/);
  assert.match(hono, /JSX\.IntrinsicElements\['svg'\]/);
  assert.match(hono, /stroke-width=\{strokeWidth\}/);
  assert.match(hono, /export function TerminalIcon/);

  const staticSvg = generateStaticSvg(icon, BASE_CUSTOMIZATION);
  assert.match(staticSvg, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(staticSvg, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(staticSvg, /<svg /);
});

test('INTEGRATION_FORMATS and generateIntegrationCode support all 11 target platforms', () => {
  assert.deepEqual(
    INTEGRATION_FORMATS.map((f) => f.label),
    [
      'Web',
      'React',
      'Preact',
      'React native',
      'Vue',
      'Svelte',
      'Astro',
      'Hono',
      'Flutter',
      'Angular',
      'Static',
    ],
  );
  const icon = ICONS.find((i) => i.name === 'bell')!;
  for (const fmt of INTEGRATION_FORMATS) {
    const out = generateIntegrationCode(icon, BASE_CUSTOMIZATION, fmt.id);
    assert.ok(out.code.length > 20, `expected non-empty code for ${fmt.id}`);
    assert.ok(out.filename.length > 4, `expected filename for ${fmt.id}`);
  }
});

test('generateDataUri encodes SVG cleanly', () => {
  const uri = generateDataUri('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
  assert.ok(uri.startsWith('data:image/svg+xml;utf8,'));
});
