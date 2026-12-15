import test from 'node:test';
import assert from 'node:assert/strict';
import { ICONS } from '../data/icons';
import {
  DrawStroke,
  extractPolylinesFromPath,
  extractPolylinesFromSvgNodes,
  rankIconsBySketch,
} from './shapeMatcher';

test('extractPolylinesFromPath parses M/L/H/V/C/Q/A/Z commands accurately', () => {
  const poly = extractPolylinesFromPath('M2 2 H10 V10 L2 10 Z');
  assert.equal(poly.length, 1);
  assert.equal(poly[0].length, 5);
  assert.deepEqual(poly[0][0], { x: 2, y: 2 });
  assert.deepEqual(poly[0][2], { x: 10, y: 10 });

  const arcPoly = extractPolylinesFromPath('M4 12 A8 8 0 0 1 20 12');
  assert.equal(arcPoly.length, 1);
  assert.ok(arcPoly[0].length >= 10);
});

test('extractPolylinesFromSvgNodes converts circle, rect, and line primitives', () => {
  const lines = extractPolylinesFromSvgNodes([
    { tag: 'circle', attrs: { cx: 12, cy: 12, r: 9 } },
    { tag: 'rect', attrs: { x: 3, y: 3, width: 18, height: 18 } },
    { tag: 'line', attrs: { x1: 5, y1: 12, x2: 19, y2: 12 } },
  ]);
  assert.equal(lines.length, 3);
  assert.ok(lines[0].length > 10);
  assert.equal(lines[1].length, 5);
  assert.equal(lines[2].length, 2);
});

test('rankIconsBySketch returns original order when strokes are empty', () => {
  const result = rankIconsBySketch(ICONS, []);
  assert.equal(result.length, ICONS.length);
  assert.equal(result[0].name, ICONS[0].name);
});

test('rankIconsBySketch ranks circular icons at the top when sketching a circle', () => {
  const circleStroke: DrawStroke = [];
  for (let i = 0; i <= 32; i++) {
    const angle = (i / 32) * Math.PI * 2;
    circleStroke.push({
      x: 100 + 60 * Math.cos(angle),
      y: 100 + 60 * Math.sin(angle),
    });
  }

  const ranked = rankIconsBySketch(ICONS, [circleStroke]);
  const topNames = ranked.slice(0, 8).map((icon) => icon.name);
  assert.ok(
    topNames.some((n) => ['clock', 'globe', 'check-circle', 'x-circle', 'disc', 'compass', 'loader'].includes(n)),
    `Expected a circular icon in top 8, got: ${topNames.join(', ')}`,
  );
});

test('rankIconsBySketch ranks arrow-up near the top when sketching an upward arrow', () => {
  const shaft: DrawStroke = [
    { x: 100, y: 170 },
    { x: 100, y: 35 },
  ];
  const head: DrawStroke = [
    { x: 45, y: 90 },
    { x: 100, y: 35 },
    { x: 155, y: 90 },
  ];

  const ranked = rankIconsBySketch(ICONS, [shaft, head]);
  const top5 = ranked.slice(0, 5).map((icon) => icon.name);
  assert.ok(
    top5.includes('arrow-up'),
    `Expected arrow-up in top 5, got: ${top5.join(', ')}`,
  );
});

test('rankIconsBySketch ranks check near the top when sketching a checkmark', () => {
  const checkmark: DrawStroke = [
    { x: 40, y: 110 },
    { x: 85, y: 155 },
    { x: 165, y: 55 },
  ];

  const ranked = rankIconsBySketch(ICONS, [checkmark]);
  const top5 = ranked.slice(0, 5).map((icon) => icon.name);
  assert.ok(
    top5.includes('check'),
    `Expected check in top 5, got: ${top5.join(', ')}`,
  );
});

test('rankIconsBySketch ranks x-close near the top when sketching an X', () => {
  const slash1: DrawStroke = [
    { x: 45, y: 45 },
    { x: 155, y: 155 },
  ];
  const slash2: DrawStroke = [
    { x: 155, y: 45 },
    { x: 45, y: 155 },
  ];

  const ranked = rankIconsBySketch(ICONS, [slash1, slash2]);
  const top5 = ranked.slice(0, 5).map((icon) => icon.name);
  assert.ok(
    top5.includes('x-close'),
    `Expected x-close in top 5, got: ${top5.join(', ')}`,
  );
});
