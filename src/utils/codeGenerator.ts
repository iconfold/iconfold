import {
  CornerFamily,
  IconCustomization,
  IconDefinition,
  IconStyle,
  IntegrationFormat,
  SvgNode,
} from '../types/icon';

export interface IntegrationFormatMeta {
  id: IntegrationFormat;
  label: string;
  language: string;
  extension: string;
  packageName: string;
  installCommand: string;
}

export const INTEGRATION_FORMATS: IntegrationFormatMeta[] = [
  {
    id: 'web',
    label: 'Web',
    language: 'html',
    extension: 'html',
    packageName: '@master-icon/svg',
    installCommand: 'npm install @master-icon/svg',
  },
  {
    id: 'react',
    label: 'React',
    language: 'tsx',
    extension: 'tsx',
    packageName: '@master-icon/react',
    installCommand: 'npm install @master-icon/react',
  },
  {
    id: 'preact',
    label: 'Preact',
    language: 'tsx',
    extension: 'tsx',
    packageName: '@master-icon/preact',
    installCommand: 'npm install @master-icon/preact',
  },
  {
    id: 'react-native',
    label: 'React native',
    language: 'tsx',
    extension: 'native.tsx',
    packageName: '@master-icon/react-native',
    installCommand: 'npm install @master-icon/react-native react-native-svg',
  },
  {
    id: 'vue',
    label: 'Vue',
    language: 'vue',
    extension: 'vue',
    packageName: '@master-icon/vue',
    installCommand: 'npm install @master-icon/vue',
  },
  {
    id: 'svelte',
    label: 'Svelte',
    language: 'svelte',
    extension: 'svelte',
    packageName: '@master-icon/svelte',
    installCommand: 'npm install @master-icon/svelte',
  },
  {
    id: 'astro',
    label: 'Astro',
    language: 'astro',
    extension: 'astro',
    packageName: '@master-icon/astro',
    installCommand: 'npm install @master-icon/astro',
  },
  {
    id: 'hono',
    label: 'Hono',
    language: 'tsx',
    extension: 'tsx',
    packageName: '@master-icon/hono',
    installCommand: 'npm install @master-icon/hono',
  },
  {
    id: 'flutter',
    label: 'Flutter',
    language: 'dart',
    extension: 'dart',
    packageName: 'flutter_svg',
    installCommand: 'flutter pub add flutter_svg',
  },
  {
    id: 'angular',
    label: 'Angular',
    language: 'ts',
    extension: 'component.ts',
    packageName: '@master-icon/angular',
    installCommand: 'npm install @master-icon/angular',
  },
  {
    id: 'static',
    label: 'Static',
    language: 'svg',
    extension: 'svg',
    packageName: '@master-icon/static',
    installCommand: 'npm install @master-icon/static',
  },
];

export function toPascalCase(kebabName: string): string {
  return kebabName
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');
}

export function toSnakeCase(kebabName: string): string {
  return kebabName
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.toLowerCase())
    .join('_');
}

export function getCornerSvgAttrs(corner: CornerFamily): {
  strokeLinecap: 'round' | 'butt' | 'square';
  strokeLinejoin: 'round' | 'miter';
} {
  switch (corner) {
    case 'sharp':
      return { strokeLinecap: 'square', strokeLinejoin: 'miter' };
    case 'standard':
      return { strokeLinecap: 'butt', strokeLinejoin: 'miter' };
    case 'rounded':
    default:
      return { strokeLinecap: 'round', strokeLinejoin: 'round' };
  }
}

export function adaptNodeForCorner(node: SvgNode, corner: CornerFamily): SvgNode {
  if (node.tag !== 'rect') return node;
  if (corner === 'sharp') {
    const nextAttrs = { ...node.attrs };
    delete nextAttrs.rx;
    return { ...node, attrs: nextAttrs };
  }
  if (corner === 'standard' && typeof node.attrs.rx === 'number') {
    return { ...node, attrs: { ...node.attrs, rx: Math.min(node.attrs.rx, 1) } };
  }
  return node;
}

export function getEffectiveStrokeWidth(style: IconStyle, strokeWidth: number): number {
  if (style === 'light') {
    return Math.round(Math.max(0.75, strokeWidth * 0.65) * 100) / 100;
  }
  return strokeWidth;
}

export interface RenderedLayer {
  nodes: SvgNode[];
  fill: string;
  fillOpacity?: number;
  stroke: string;
  strokeWidth?: number;
  opacity?: number;
}

export function buildRenderLayers(
  icon: IconDefinition,
  options: Pick<IconCustomization, 'corner' | 'style' | 'strokeWidth' | 'color'>,
): RenderedLayer[] {
  const { corner, style, strokeWidth, color } = options;
  const resolvedColor = color === 'currentColor' ? 'currentColor' : color;
  const accentColor = color === 'currentColor' ? '#615FFF' : color;
  const outlineNodes = icon.outline.map((n) => adaptNodeForCorner(n, corner));
  const solidNodes = icon.solid.map((n) => adaptNodeForCorner(n, corner));
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);

  switch (style) {
    case 'solid':
      return [{ nodes: solidNodes, fill: resolvedColor, stroke: 'none' }];

    case 'light':
    case 'stroke':
      return [{ nodes: outlineNodes, fill: 'none', stroke: resolvedColor, strokeWidth: effStroke }];

    case 'duotone':
      return [
        { nodes: solidNodes, fill: resolvedColor, fillOpacity: 0.16, stroke: 'none' },
        { nodes: outlineNodes, fill: 'none', stroke: resolvedColor, strokeWidth: effStroke },
      ];

    case 'twotone': {
      const primary = outlineNodes.slice(0, 1);
      const secondary = outlineNodes.slice(1);
      const layers: RenderedLayer[] = [
        { nodes: solidNodes, fill: resolvedColor, fillOpacity: 0.12, stroke: 'none' },
        { nodes: primary, fill: 'none', stroke: resolvedColor, strokeWidth: effStroke },
      ];
      if (secondary.length > 0) {
        layers.push({
          nodes: secondary,
          fill: 'none',
          stroke: resolvedColor,
          strokeWidth: effStroke,
          opacity: 0.45,
        });
      }
      return layers;
    }

    case 'bulk':
      if (solidNodes.length >= 2) {
        return [
          { nodes: [solidNodes[0]], fill: resolvedColor, fillOpacity: 0.3, stroke: 'none' },
          { nodes: solidNodes.slice(1), fill: resolvedColor, fillOpacity: 1, stroke: 'none' },
        ];
      }
      return [
        { nodes: solidNodes, fill: resolvedColor, fillOpacity: 0.26, stroke: 'none' },
        { nodes: outlineNodes, fill: 'none', stroke: resolvedColor, strokeWidth: Math.min(2.5, effStroke * 1.1) },
      ];

    case 'color':
      return [
        { nodes: solidNodes, fill: accentColor, fillOpacity: 0.2, stroke: 'none' },
        { nodes: outlineNodes, fill: 'none', stroke: accentColor, strokeWidth: effStroke },
      ];
  }
}

function toCamelAttr(key: string): string {
  if (key === 'fill-rule' || key === 'fillRule') return 'fillRule';
  if (key === 'clip-rule' || key === 'clipRule') return 'clipRule';
  return key;
}

function toKebabAttr(key: string): string {
  if (key === 'fillRule' || key === 'fill-rule') return 'fill-rule';
  if (key === 'clipRule' || key === 'clip-rule') return 'clip-rule';
  return key;
}

type LayerBindingMode =
  | 'static'
  | 'react'
  | 'preact'
  | 'react-native'
  | 'vue'
  | 'svelte'
  | 'astro'
  | 'hono'
  | 'angular';

function serializeLayerNodes(
  layers: RenderedLayer[],
  mode: LayerBindingMode = 'static',
  indent = '  ',
): string {
  const jsxMode = mode === 'react' || mode === 'preact' || mode === 'react-native';
  const exprBracesMode =
    mode === 'react' ||
    mode === 'preact' ||
    mode === 'react-native' ||
    mode === 'svelte' ||
    mode === 'astro' ||
    mode === 'hono';
  const reactNative = mode === 'react-native';
  const lines: string[] = [];

  for (const layer of layers) {
    const layerAttrs: string[] = [];
    if (layer.fill !== 'none') {
      if (exprBracesMode) {
        layerAttrs.push('fill={color}');
      } else if (mode === 'vue') {
        layerAttrs.push(':fill="color"');
      } else if (mode === 'angular') {
        layerAttrs.push('[attr.fill]="color"');
      } else {
        layerAttrs.push(`fill="${layer.fill}"`);
      }

      if (layer.fillOpacity !== undefined) {
        layerAttrs.push(
          jsxMode
            ? `fillOpacity={${layer.fillOpacity}}`
            : mode === 'astro' || mode === 'hono'
              ? `fill-opacity={${layer.fillOpacity}}`
              : `fill-opacity="${layer.fillOpacity}"`,
        );
      }
    } else {
      layerAttrs.push(`fill="none"`);
    }

    if (layer.stroke !== 'none') {
      if (exprBracesMode) {
        layerAttrs.push('stroke={color}');
      } else if (mode === 'vue') {
        layerAttrs.push(':stroke="color"');
      } else if (mode === 'angular') {
        layerAttrs.push('[attr.stroke]="color"');
      } else {
        layerAttrs.push(`stroke="${layer.stroke}"`);
      }

      if (layer.strokeWidth !== undefined) {
        if (jsxMode) {
          layerAttrs.push('strokeWidth={strokeWidth}');
        } else if (mode === 'vue') {
          layerAttrs.push(':stroke-width="strokeWidth"');
        } else if (mode === 'svelte' || mode === 'astro' || mode === 'hono') {
          layerAttrs.push('stroke-width={strokeWidth}');
        } else if (mode === 'angular') {
          layerAttrs.push('[attr.stroke-width]="strokeWidth"');
        } else {
          layerAttrs.push(`stroke-width="${layer.strokeWidth}"`);
        }
      }
    }

    if (layer.opacity !== undefined) {
      layerAttrs.push(
        jsxMode || mode === 'astro' || mode === 'hono'
          ? `opacity={${layer.opacity}}`
          : `opacity="${layer.opacity}"`,
      );
    }

    for (const node of layer.nodes) {
      const tagName = reactNative ? toPascalCase(node.tag) : node.tag;
      const nodeAttrs = Object.entries(node.attrs)
        .filter(([k]) => k !== 'fill')
        .map(([k, v]) => {
          const attrName = jsxMode ? toCamelAttr(k) : toKebabAttr(k);
          if ((jsxMode || mode === 'hono') && typeof v === 'number') {
            return `${attrName}={${v}}`;
          }
          return `${attrName}="${v}"`;
        });
      lines.push(`${indent}<${tagName} ${[...nodeAttrs, ...layerAttrs].join(' ')} />`);
    }
  }

  return lines.join('\n');
}

export function generateSvgMarkup(icon: IconDefinition, options: IconCustomization): string {
  const { corner, style, size } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);

  const rootAttrs =
    style === 'solid'
      ? [
          `xmlns="http://www.w3.org/2000/svg"`,
          `width="${size}"`,
          `height="${size}"`,
          `viewBox="0 0 24 24"`,
          `fill="none"`,
        ]
      : [
          `xmlns="http://www.w3.org/2000/svg"`,
          `width="${size}"`,
          `height="${size}"`,
          `viewBox="0 0 24 24"`,
          `fill="none"`,
          `stroke-linecap="${strokeLinecap}"`,
          `stroke-linejoin="${strokeLinejoin}"`,
        ];

  return `<svg ${rootAttrs.join(' ')}>\n${serializeLayerNodes(layers, 'static')}\n</svg>`;
}

export function generateHtmlSnippet(icon: IconDefinition, options: IconCustomization): string {
  const { corner, style, size } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);

  const rootAttrs =
    style === 'solid'
      ? [
          `class="icon icon-${icon.name}"`,
          `width="${size}"`,
          `height="${size}"`,
          `viewBox="0 0 24 24"`,
          `fill="none"`,
          `aria-hidden="true"`,
        ]
      : [
          `class="icon icon-${icon.name}"`,
          `width="${size}"`,
          `height="${size}"`,
          `viewBox="0 0 24 24"`,
          `fill="none"`,
          `stroke-linecap="${strokeLinecap}"`,
          `stroke-linejoin="${strokeLinejoin}"`,
          `aria-hidden="true"`,
        ];

  return `<!-- ${icon.displayName} (${corner} / ${style}) -->\n<svg ${rootAttrs.join(' ')}>\n${serializeLayerNodes(layers, 'static')}\n</svg>`;
}

function resolveDefaultComponentColor(style: IconStyle, color: string): string {
  if (style === 'color' && color === 'currentColor') {
    return '#615FFF';
  }
  return color;
}

export function generateReactComponent(
  icon: IconDefinition,
  options: IconCustomization,
  typescript = true,
): string {
  const { corner, style, size, strokeWidth, color } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);
  const componentName = `${toPascalCase(icon.name)}Icon`;
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);
  const resolvedColor = resolveDefaultComponentColor(style, color);

  const usesStroke = style !== 'solid';
  const propsInterface = usesStroke
    ? `export interface ${componentName}Props extends React.SVGProps<SVGSVGElement> {\n  size?: number | string;\n  strokeWidth?: number;\n  color?: string;\n}`
    : `export interface ${componentName}Props extends React.SVGProps<SVGSVGElement> {\n  size?: number | string;\n  color?: string;\n}`;

  const destructure = typescript
    ? usesStroke
      ? `{ size = ${size}, strokeWidth = ${effStroke}, color = '${resolvedColor}', ...props }: ${componentName}Props`
      : `{ size = ${size}, color = '${resolvedColor}', ...props }: ${componentName}Props`
    : usesStroke
      ? `{ size = ${size}, strokeWidth = ${effStroke}, color = '${resolvedColor}', ...props }`
      : `{ size = ${size}, color = '${resolvedColor}', ...props }`;

  const svgAttrs = usesStroke
    ? [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `strokeLinecap="${strokeLinecap}"`,
        `strokeLinejoin="${strokeLinejoin}"`,
        `{...props}`,
      ]
    : [`width={size}`, `height={size}`, `viewBox="0 0 24 24"`, `fill="none"`, `{...props}`];

  const header = typescript ? `import * as React from 'react';\n\n${propsInterface}\n\n` : '';

  return `${header}export function ${componentName}(${destructure}) {\n  return (\n    <svg\n      ${svgAttrs.join('\n      ')}\n    >\n${serializeLayerNodes(layers, 'react', '      ')}\n    </svg>\n  );\n}`;
}

export function generateReactNativeComponent(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  const { corner, style, size, strokeWidth, color } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);
  const componentName = `${toPascalCase(icon.name)}Icon`;
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);
  const resolvedDefaultColor =
    style === 'color' && color === 'currentColor'
      ? '#615FFF'
      : color === 'currentColor'
        ? '#18181B'
        : color;
  const usesStroke = style !== 'solid';

  const primitiveSet = new Set<string>();
  for (const layer of layers) {
    for (const node of layer.nodes) {
      primitiveSet.add(toPascalCase(node.tag));
    }
  }
  const imports = Array.from(primitiveSet).sort().join(', ');

  const svgAttrs = usesStroke
    ? [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `strokeLinecap="${strokeLinecap}"`,
        `strokeLinejoin="${strokeLinejoin}"`,
        `{...props}`,
      ]
    : [`width={size}`, `height={size}`, `viewBox="0 0 24 24"`, `fill="none"`, `{...props}`];

  const propsType = usesStroke
    ? `export interface ${componentName}Props extends SvgProps {\n  size?: number;\n  strokeWidth?: number;\n  color?: string;\n}`
    : `export interface ${componentName}Props extends SvgProps {\n  size?: number;\n  color?: string;\n}`;

  const params = usesStroke
    ? `{ size = ${size}, strokeWidth = ${effStroke}, color = '${resolvedDefaultColor}', ...props }: ${componentName}Props`
    : `{ size = ${size}, color = '${resolvedDefaultColor}', ...props }: ${componentName}Props`;

  return `import * as React from 'react';\nimport Svg, { ${imports}, type SvgProps } from 'react-native-svg';\n\n${propsType}\n\nexport function ${componentName}(${params}) {\n  return (\n    <Svg\n      ${svgAttrs.join('\n      ')}\n    >\n${serializeLayerNodes(layers, 'react-native', '      ')}\n    </Svg>\n  );\n}`;
}

export function generateVueComponent(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  const { corner, style, size, strokeWidth, color } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);
  const resolvedColor = resolveDefaultComponentColor(style, color);
  const usesStroke = style !== 'solid';

  const propsDef = usesStroke
    ? `withDefaults(\n  defineProps<{\n    size?: number | string;\n    strokeWidth?: number;\n    color?: string;\n  }>(),\n  { size: ${size}, strokeWidth: ${effStroke}, color: '${resolvedColor}' },\n);`
    : `withDefaults(\n  defineProps<{\n    size?: number | string;\n    color?: string;\n  }>(),\n  { size: ${size}, color: '${resolvedColor}' },\n);`;

  const rootAttrs = usesStroke
    ? [
        `:width="size"`,
        `:height="size"`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `stroke-linecap="${strokeLinecap}"`,
        `stroke-linejoin="${strokeLinejoin}"`,
        `aria-hidden="true"`,
      ]
    : [`:width="size"`, `:height="size"`, `viewBox="0 0 24 24"`, `fill="none"`, `aria-hidden="true"`];

  return `<script setup lang="ts">\n${propsDef}\n</script>\n\n<template>\n  <svg\n    ${rootAttrs.join('\n    ')}\n  >\n${serializeLayerNodes(layers, 'vue', '    ')}\n  </svg>\n</template>`;
}

export function generateSvelteComponent(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  const { corner, style, size, strokeWidth, color } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);
  const resolvedColor = resolveDefaultComponentColor(style, color);
  const usesStroke = style !== 'solid';

  const scriptLines = usesStroke
    ? `  export let size: number | string = ${size};\n  export let strokeWidth: number = ${effStroke};\n  export let color: string = '${resolvedColor}';`
    : `  export let size: number | string = ${size};\n  export let color: string = '${resolvedColor}';`;

  const rootAttrs = usesStroke
    ? [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `stroke-linecap="${strokeLinecap}"`,
        `stroke-linejoin="${strokeLinejoin}"`,
        `aria-hidden="true"`,
        `{...$$restProps}`,
      ]
    : [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `aria-hidden="true"`,
        `{...$$restProps}`,
      ];

  return `<script lang="ts">\n${scriptLines}\n</script>\n\n<svg\n  ${rootAttrs.join('\n  ')}\n>\n${serializeLayerNodes(layers, 'svelte', '  ')}\n</svg>`;
}

export function generateFlutterWidget(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  const { size, style, color } = options;
  const className = `${toPascalCase(icon.name)}Icon`;
  const svgMarkup = generateSvgMarkup(icon, {
    ...options,
    color: style === 'color' && color === 'currentColor' ? '#615FFF' : color === 'currentColor' ? '#18181B' : color,
  });

  return `import 'package:flutter/widgets.dart';\nimport 'package:flutter_svg/flutter_svg.dart';\n\nclass ${className} extends StatelessWidget {\n  const ${className}({\n    super.key,\n    this.size = ${size}.0,\n    this.color,\n  });\n\n  final double size;\n  final Color? color;\n\n  static const String _svg = r'''\n${svgMarkup}\n''';\n\n  @override\n  Widget build(BuildContext context) {\n    return SvgPicture.string(\n      _svg,\n      width: size,\n      height: size,\n      colorFilter: color != null ? ColorFilter.mode(color!, BlendMode.srcIn) : null,\n    );\n  }\n}`;
}

export function generateAngularComponent(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  const { corner, style, size, strokeWidth, color } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);
  const resolvedColor = resolveDefaultComponentColor(style, color);
  const className = `${toPascalCase(icon.name)}IconComponent`;
  const selector = `app-${icon.name}-icon`;
  const usesStroke = style !== 'solid';

  const rootAttrs = usesStroke
    ? [
        `[attr.width]="size"`,
        `[attr.height]="size"`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `stroke-linecap="${strokeLinecap}"`,
        `stroke-linejoin="${strokeLinejoin}"`,
        `aria-hidden="true"`,
      ]
    : [
        `[attr.width]="size"`,
        `[attr.height]="size"`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `aria-hidden="true"`,
      ];

  const inputs = usesStroke
    ? `  @Input() size: number | string = ${size};\n  @Input() strokeWidth: number = ${effStroke};\n  @Input() color: string = '${resolvedColor}';`
    : `  @Input() size: number | string = ${size};\n  @Input() color: string = '${resolvedColor}';`;

  return `import { Component, Input } from '@angular/core';\n\n@Component({\n  selector: '${selector}',\n  standalone: true,\n  template: \`\n    <svg\n      ${rootAttrs.join('\n      ')}\n    >\n${serializeLayerNodes(layers, 'angular', '      ')}\n    </svg>\n  \`,\n})\nexport class ${className} {\n${inputs}\n}`;
}

export function generatePreactComponent(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  const { corner, style, size, strokeWidth, color } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);
  const componentName = `${toPascalCase(icon.name)}Icon`;
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);
  const resolvedColor = resolveDefaultComponentColor(style, color);
  const usesStroke = style !== 'solid';

  const propsInterface = usesStroke
    ? `export interface ${componentName}Props extends JSX.SVGAttributes<SVGSVGElement> {\n  size?: number | string;\n  strokeWidth?: number;\n  color?: string;\n}`
    : `export interface ${componentName}Props extends JSX.SVGAttributes<SVGSVGElement> {\n  size?: number | string;\n  color?: string;\n}`;

  const destructure = usesStroke
    ? `{ size = ${size}, strokeWidth = ${effStroke}, color = '${resolvedColor}', ...props }: ${componentName}Props`
    : `{ size = ${size}, color = '${resolvedColor}', ...props }: ${componentName}Props`;

  const svgAttrs = usesStroke
    ? [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `strokeLinecap="${strokeLinecap}"`,
        `strokeLinejoin="${strokeLinejoin}"`,
        `{...props}`,
      ]
    : [`width={size}`, `height={size}`, `viewBox="0 0 24 24"`, `fill="none"`, `{...props}`];

  return `import type { JSX } from 'preact';\n\n${propsInterface}\n\nexport function ${componentName}(${destructure}) {\n  return (\n    <svg\n      ${svgAttrs.join('\n      ')}\n    >\n${serializeLayerNodes(layers, 'preact', '      ')}\n    </svg>\n  );\n}`;
}

export function generateAstroComponent(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  const { corner, style, size, strokeWidth, color } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);
  const resolvedColor = resolveDefaultComponentColor(style, color);
  const usesStroke = style !== 'solid';

  const propsBlock = usesStroke
    ? `export interface Props {\n  size?: number | string;\n  strokeWidth?: number;\n  color?: string;\n  class?: string;\n}\n\nconst {\n  size = ${size},\n  strokeWidth = ${effStroke},\n  color = '${resolvedColor}',\n  class: className,\n  ...rest\n} = Astro.props;`
    : `export interface Props {\n  size?: number | string;\n  color?: string;\n  class?: string;\n}\n\nconst {\n  size = ${size},\n  color = '${resolvedColor}',\n  class: className,\n  ...rest\n} = Astro.props;`;

  const rootAttrs = usesStroke
    ? [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `stroke-linecap="${strokeLinecap}"`,
        `stroke-linejoin="${strokeLinejoin}"`,
        `class={className}`,
        `aria-hidden="true"`,
        `{...rest}`,
      ]
    : [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `class={className}`,
        `aria-hidden="true"`,
        `{...rest}`,
      ];

  return `---\n${propsBlock}\n---\n\n<svg\n  ${rootAttrs.join('\n  ')}\n>\n${serializeLayerNodes(layers, 'astro', '  ')}\n</svg>`;
}

export function generateHonoComponent(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  const { corner, style, size, strokeWidth, color } = options;
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, options);
  const componentName = `${toPascalCase(icon.name)}Icon`;
  const effStroke = getEffectiveStrokeWidth(style, strokeWidth);
  const resolvedColor = resolveDefaultComponentColor(style, color);
  const usesStroke = style !== 'solid';

  const propsInterface = usesStroke
    ? `export interface ${componentName}Props extends JSX.IntrinsicElements['svg'] {\n  size?: number | string;\n  strokeWidth?: number;\n  color?: string;\n}`
    : `export interface ${componentName}Props extends JSX.IntrinsicElements['svg'] {\n  size?: number | string;\n  color?: string;\n}`;

  const destructure = usesStroke
    ? `{ size = ${size}, strokeWidth = ${effStroke}, color = '${resolvedColor}', ...props }: ${componentName}Props`
    : `{ size = ${size}, color = '${resolvedColor}', ...props }: ${componentName}Props`;

  const svgAttrs = usesStroke
    ? [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `stroke-linecap="${strokeLinecap}"`,
        `stroke-linejoin="${strokeLinejoin}"`,
        `aria-hidden="true"`,
        `{...props}`,
      ]
    : [
        `width={size}`,
        `height={size}`,
        `viewBox="0 0 24 24"`,
        `fill="none"`,
        `aria-hidden="true"`,
        `{...props}`,
      ];

  return `import type { JSX } from 'hono/jsx';\n\n${propsInterface}\n\nexport function ${componentName}(${destructure}) {\n  return (\n    <svg\n      ${svgAttrs.join('\n      ')}\n    >\n${serializeLayerNodes(layers, 'hono', '      ')}\n    </svg>\n  );\n}`;
}

export function generateStaticSvg(
  icon: IconDefinition,
  options: IconCustomization,
): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Master Icon Library · ${icon.displayName} (${options.corner} / ${options.style}) -->\n${generateSvgMarkup(icon, options)}`;
}

export function generateIntegrationCode(
  icon: IconDefinition,
  options: IconCustomization,
  format: IntegrationFormat,
  subOptions?: { webMode?: 'svg' | 'html'; reactTs?: boolean },
): { code: string; filename: string; language: string } {
  switch (format) {
    case 'web': {
      const mode = subOptions?.webMode ?? 'html';
      return mode === 'svg'
        ? {
            code: generateSvgMarkup(icon, options),
            filename: `${icon.name}.svg`,
            language: 'svg',
          }
        : {
            code: generateHtmlSnippet(icon, options),
            filename: `${icon.name}.html`,
            language: 'html',
          };
    }
    case 'react': {
      const ts = subOptions?.reactTs ?? true;
      return {
        code: generateReactComponent(icon, options, ts),
        filename: `${toPascalCase(icon.name)}Icon.${ts ? 'tsx' : 'jsx'}`,
        language: ts ? 'tsx' : 'jsx',
      };
    }
    case 'preact':
      return {
        code: generatePreactComponent(icon, options),
        filename: `${toPascalCase(icon.name)}Icon.tsx`,
        language: 'tsx',
      };
    case 'react-native':
      return {
        code: generateReactNativeComponent(icon, options),
        filename: `${toPascalCase(icon.name)}Icon.native.tsx`,
        language: 'tsx',
      };
    case 'vue':
      return {
        code: generateVueComponent(icon, options),
        filename: `${toPascalCase(icon.name)}Icon.vue`,
        language: 'vue',
      };
    case 'svelte':
      return {
        code: generateSvelteComponent(icon, options),
        filename: `${toPascalCase(icon.name)}Icon.svelte`,
        language: 'svelte',
      };
    case 'astro':
      return {
        code: generateAstroComponent(icon, options),
        filename: `${toPascalCase(icon.name)}Icon.astro`,
        language: 'astro',
      };
    case 'hono':
      return {
        code: generateHonoComponent(icon, options),
        filename: `${toPascalCase(icon.name)}Icon.tsx`,
        language: 'tsx',
      };
    case 'flutter':
      return {
        code: generateFlutterWidget(icon, options),
        filename: `${toSnakeCase(icon.name)}_icon.dart`,
        language: 'dart',
      };
    case 'angular':
      return {
        code: generateAngularComponent(icon, options),
        filename: `${icon.name}-icon.component.ts`,
        language: 'ts',
      };
    case 'static':
      return {
        code: generateStaticSvg(icon, options),
        filename: `${icon.name}.svg`,
        language: 'svg',
      };
  }
}

export function generateDataUri(svgMarkup: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`;
}
