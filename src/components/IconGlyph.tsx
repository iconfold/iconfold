import React from 'react';
import { CornerFamily, IconDefinition, IconStyle, SvgNode } from '../types/icon';
import { buildRenderLayers, getCornerSvgAttrs } from '../utils/codeGenerator';

interface IconGlyphProps {
  icon: IconDefinition;
  styleType: IconStyle;
  corner?: CornerFamily;
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

function renderNode(
  node: SvgNode,
  key: string,
  layerProps: {
    fill: string;
    fillOpacity?: number;
    stroke: string;
    strokeWidth?: number;
    opacity?: number;
  },
) {
  const attrs = {
    ...node.attrs,
    fill: layerProps.fill,
    ...(layerProps.fillOpacity !== undefined ? { fillOpacity: layerProps.fillOpacity } : {}),
    stroke: layerProps.stroke,
    ...(layerProps.strokeWidth !== undefined ? { strokeWidth: layerProps.strokeWidth } : {}),
    ...(layerProps.opacity !== undefined ? { opacity: layerProps.opacity } : {}),
  };

  switch (node.tag) {
    case 'path':
      return <path key={key} {...(attrs as React.SVGProps<SVGPathElement>)} />;
    case 'circle':
      return <circle key={key} {...(attrs as React.SVGProps<SVGCircleElement>)} />;
    case 'rect':
      return <rect key={key} {...(attrs as React.SVGProps<SVGRectElement>)} />;
    case 'line':
      return <line key={key} {...(attrs as React.SVGProps<SVGLineElement>)} />;
    case 'polyline':
      return <polyline key={key} {...(attrs as React.SVGProps<SVGPolylineElement>)} />;
    case 'polygon':
      return <polygon key={key} {...(attrs as React.SVGProps<SVGPolygonElement>)} />;
  }
}

export const IconGlyph: React.FC<IconGlyphProps> = ({
  icon,
  styleType,
  corner = 'rounded',
  size = 24,
  strokeWidth = 1.75,
  color = 'currentColor',
  className = '',
}) => {
  const { strokeLinecap, strokeLinejoin } = getCornerSvgAttrs(corner);
  const layers = buildRenderLayers(icon, {
    corner,
    style: styleType,
    strokeWidth,
    color,
  });

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin}
      aria-hidden="true"
      className={className}
    >
      {layers.map((layer, lIdx) =>
        layer.nodes.map((node, nIdx) =>
          renderNode(node, `${lIdx}-${nIdx}`, {
            fill: layer.fill,
            fillOpacity: layer.fillOpacity,
            stroke: layer.stroke,
            strokeWidth: layer.strokeWidth,
            opacity: layer.opacity,
          }),
        ),
      )}
    </svg>
  );
};
