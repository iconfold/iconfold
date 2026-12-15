import { IconDefinition, SvgNode } from '../types/icon';

export interface Point2D {
  x: number;
  y: number;
}

export type DrawStroke = Point2D[];

export interface ShapeSignature {
  points: Point2D[];
  tangents: Point2D[];
  grid: Float32Array;
  aspect: number;
  strokeCount: number;
}

const GRID_SIZE = 16;
const SAMPLE_POINTS = 56;
const iconSignatureCache = new WeakMap<IconDefinition, ShapeSignature>();

function parsePathTokens(d: string): string[] {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g);
  return tokens ?? [];
}

function sampleCubicBezier(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  steps = 8,
): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0.x +
      3 * mt * mt * t * p1.x +
      3 * mt * t * t * p2.x +
      t * t * t * p3.x;
    const y =
      mt * mt * mt * p0.y +
      3 * mt * mt * t * p1.y +
      3 * mt * t * t * p2.y +
      t * t * t * p3.y;
    pts.push({ x, y });
  }
  return pts;
}

function sampleQuadraticBezier(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  steps = 6,
): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x;
    const y = mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y;
    pts.push({ x, y });
  }
  return pts;
}

function sampleEllipticalArc(
  p0: Point2D,
  rxIn: number,
  ryIn: number,
  xAxisRotationDeg: number,
  largeArcFlag: number,
  sweepFlag: number,
  p1: Point2D,
  steps = 12,
): Point2D[] {
  if (p0.x === p1.x && p0.y === p1.y) return [];
  let rx = Math.abs(rxIn);
  let ry = Math.abs(ryIn);
  if (rx === 0 || ry === 0) return [p1];

  const phi = (xAxisRotationDeg * Math.PI) / 180;
  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);

  const dx2 = (p0.x - p1.x) / 2;
  const dy2 = (p0.y - p1.y) / 2;
  const x1p = cosPhi * dx2 + sinPhi * dy2;
  const y1p = -sinPhi * dx2 + cosPhi * dy2;

  const rxSq = rx * rx;
  const rySq = ry * ry;
  const x1pSq = x1p * x1p;
  const y1pSq = y1p * y1p;

  const lambda = x1pSq / rxSq + y1pSq / rySq;
  if (lambda > 1) {
    const scale = Math.sqrt(lambda);
    rx *= scale;
    ry *= scale;
  }

  const rx2 = rx * rx;
  const ry2 = ry * ry;
  const num = Math.max(0, rx2 * ry2 - rx2 * y1pSq - ry2 * x1pSq);
  const den = rx2 * y1pSq + ry2 * x1pSq;
  const factor = den === 0 ? 0 : Math.sqrt(num / den) * (largeArcFlag === sweepFlag ? -1 : 1);

  const cxp = factor * ((rx * y1p) / ry);
  const cyp = factor * (-(ry * x1p) / rx);

  const cx = cosPhi * cxp - sinPhi * cyp + (p0.x + p1.x) / 2;
  const cy = sinPhi * cxp + cosPhi * cyp + (p0.y + p1.y) / 2;

  const angleBetween = (ux: number, uy: number, vx: number, vy: number) => {
    const dot = ux * vx + uy * vy;
    const len = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    const ratio = len === 0 ? 1 : Math.max(-1, Math.min(1, dot / len));
    const sign = ux * vy - uy * vx < 0 ? -1 : 1;
    return sign * Math.acos(ratio);
  };

  const vx1 = (x1p - cxp) / rx;
  const vy1 = (y1p - cyp) / ry;
  const vx2 = (-x1p - cxp) / rx;
  const vy2 = (-y1p - cyp) / ry;

  const theta1 = angleBetween(1, 0, vx1, vy1);
  let dTheta = angleBetween(vx1, vy1, vx2, vy2);
  if (!sweepFlag && dTheta > 0) dTheta -= 2 * Math.PI;
  if (sweepFlag && dTheta < 0) dTheta += 2 * Math.PI;

  const pts: Point2D[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = theta1 + (dTheta * i) / steps;
    const cosT = Math.cos(t);
    const sinT = Math.sin(t);
    pts.push({
      x: cx + cosPhi * rx * cosT - sinPhi * ry * sinT,
      y: cy + sinPhi * rx * cosT + cosPhi * ry * sinT,
    });
  }
  return pts;
}

export function extractPolylinesFromPath(d: string): Point2D[][] {
  const tokens = parsePathTokens(d);
  const polylines: Point2D[][] = [];
  let currentPoly: Point2D[] = [];
  let current: Point2D = { x: 0, y: 0 };
  let subpathStart: Point2D = { x: 0, y: 0 };
  let lastCubicCtrl: Point2D | null = null;
  let lastQuadCtrl: Point2D | null = null;
  let i = 0;
  let cmd = '';

  const isCommand = (t: string) => /^[a-zA-Z]$/.test(t);
  const nextNum = () => parseFloat(tokens[i++] ?? '0') || 0;

  while (i < tokens.length) {
    if (isCommand(tokens[i])) {
      cmd = tokens[i++];
    } else if (!cmd) {
      i++;
      continue;
    }

    const upper = cmd.toUpperCase();
    const isRel = cmd !== upper;

    if (upper === 'Z') {
      if (currentPoly.length > 0) {
        currentPoly.push({ ...subpathStart });
        polylines.push(currentPoly);
        currentPoly = [];
      }
      current = { ...subpathStart };
      lastCubicCtrl = null;
      lastQuadCtrl = null;
      cmd = '';
      continue;
    }

    if (upper === 'M') {
      const nx = nextNum() + (isRel ? current.x : 0);
      const ny = nextNum() + (isRel ? current.y : 0);
      if (currentPoly.length > 1) polylines.push(currentPoly);
      current = { x: nx, y: ny };
      subpathStart = { ...current };
      currentPoly = [{ ...current }];
      lastCubicCtrl = null;
      lastQuadCtrl = null;
      cmd = isRel ? 'l' : 'L';
      continue;
    }

    if (upper === 'L') {
      const nx = nextNum() + (isRel ? current.x : 0);
      const ny = nextNum() + (isRel ? current.y : 0);
      current = { x: nx, y: ny };
      currentPoly.push({ ...current });
      lastCubicCtrl = null;
      lastQuadCtrl = null;
      continue;
    }

    if (upper === 'H') {
      const nx = nextNum() + (isRel ? current.x : 0);
      current = { x: nx, y: current.y };
      currentPoly.push({ ...current });
      lastCubicCtrl = null;
      lastQuadCtrl = null;
      continue;
    }

    if (upper === 'V') {
      const ny = nextNum() + (isRel ? current.y : 0);
      current = { x: current.x, y: ny };
      currentPoly.push({ ...current });
      lastCubicCtrl = null;
      lastQuadCtrl = null;
      continue;
    }

    if (upper === 'C') {
      const x1 = nextNum() + (isRel ? current.x : 0);
      const y1 = nextNum() + (isRel ? current.y : 0);
      const x2 = nextNum() + (isRel ? current.x : 0);
      const y2 = nextNum() + (isRel ? current.y : 0);
      const x = nextNum() + (isRel ? current.x : 0);
      const y = nextNum() + (isRel ? current.y : 0);
      const end = { x, y };
      currentPoly.push(...sampleCubicBezier(current, { x: x1, y: y1 }, { x: x2, y: y2 }, end));
      lastCubicCtrl = { x: x2, y: y2 };
      lastQuadCtrl = null;
      current = end;
      continue;
    }

    if (upper === 'S') {
      const rx1 = lastCubicCtrl ? 2 * current.x - lastCubicCtrl.x : current.x;
      const ry1 = lastCubicCtrl ? 2 * current.y - lastCubicCtrl.y : current.y;
      const x2 = nextNum() + (isRel ? current.x : 0);
      const y2 = nextNum() + (isRel ? current.y : 0);
      const x = nextNum() + (isRel ? current.x : 0);
      const y = nextNum() + (isRel ? current.y : 0);
      const end = { x, y };
      currentPoly.push(...sampleCubicBezier(current, { x: rx1, y: ry1 }, { x: x2, y: y2 }, end));
      lastCubicCtrl = { x: x2, y: y2 };
      lastQuadCtrl = null;
      current = end;
      continue;
    }

    if (upper === 'Q') {
      const x1 = nextNum() + (isRel ? current.x : 0);
      const y1 = nextNum() + (isRel ? current.y : 0);
      const x = nextNum() + (isRel ? current.x : 0);
      const y = nextNum() + (isRel ? current.y : 0);
      const end = { x, y };
      currentPoly.push(...sampleQuadraticBezier(current, { x: x1, y: y1 }, end));
      lastQuadCtrl = { x: x1, y: y1 };
      lastCubicCtrl = null;
      current = end;
      continue;
    }

    if (upper === 'T') {
      const rx1: number = lastQuadCtrl ? 2 * current.x - lastQuadCtrl.x : current.x;
      const ry1: number = lastQuadCtrl ? 2 * current.y - lastQuadCtrl.y : current.y;
      const x = nextNum() + (isRel ? current.x : 0);
      const y = nextNum() + (isRel ? current.y : 0);
      const end = { x, y };
      currentPoly.push(...sampleQuadraticBezier(current, { x: rx1, y: ry1 }, end));
      lastQuadCtrl = { x: rx1, y: ry1 };
      lastCubicCtrl = null;
      current = end;
      continue;
    }

    if (upper === 'A') {
      const rx = nextNum();
      const ry = nextNum();
      const rot = nextNum();
      const large = nextNum();
      const sweep = nextNum();
      const x = nextNum() + (isRel ? current.x : 0);
      const y = nextNum() + (isRel ? current.y : 0);
      const end = { x, y };
      currentPoly.push(...sampleEllipticalArc(current, rx, ry, rot, large, sweep, end));
      lastCubicCtrl = null;
      lastQuadCtrl = null;
      current = end;
      continue;
    }

    break;
  }

  if (currentPoly.length > 1) {
    polylines.push(currentPoly);
  }
  return polylines;
}

export function extractPolylinesFromSvgNodes(nodes: SvgNode[]): Point2D[][] {
  const polylines: Point2D[][] = [];

  for (const node of nodes) {
    const a = node.attrs;
    if (node.tag === 'path' && typeof a.d === 'string') {
      polylines.push(...extractPolylinesFromPath(a.d));
    } else if (node.tag === 'line') {
      polylines.push([
        { x: Number(a.x1) || 0, y: Number(a.y1) || 0 },
        { x: Number(a.x2) || 0, y: Number(a.y2) || 0 },
      ]);
    } else if (node.tag === 'circle') {
      const cx = Number(a.cx) || 0;
      const cy = Number(a.cy) || 0;
      const r = Number(a.r) || 0;
      if (r > 0) {
        const ring: Point2D[] = [];
        const segments = 24;
        for (let s = 0; s <= segments; s++) {
          const theta = (s / segments) * Math.PI * 2;
          ring.push({ x: cx + r * Math.cos(theta), y: cy + r * Math.sin(theta) });
        }
        polylines.push(ring);
      }
    } else if (node.tag === 'rect') {
      const x = Number(a.x) || 0;
      const y = Number(a.y) || 0;
      const w = Number(a.width) || 0;
      const h = Number(a.height) || 0;
      if (w > 0 && h > 0) {
        polylines.push([
          { x, y },
          { x: x + w, y },
          { x: x + w, y: y + h },
          { x, y: y + h },
          { x, y },
        ]);
      }
    } else if ((node.tag === 'polyline' || node.tag === 'polygon') && typeof a.points === 'string') {
      const nums = a.points
        .trim()
        .split(/[\s,]+/)
        .map(Number)
        .filter((n) => !Number.isNaN(n));
      const pts: Point2D[] = [];
      for (let idx = 0; idx + 1 < nums.length; idx += 2) {
        pts.push({ x: nums[idx], y: nums[idx + 1] });
      }
      if (node.tag === 'polygon' && pts.length > 1) {
        pts.push({ ...pts[0] });
      }
      if (pts.length > 1) polylines.push(pts);
    }
  }

  return polylines;
}

function buildSignatureFromPolylines(polylines: Point2D[][]): ShapeSignature | null {
  const validLines = polylines.filter((line) => line.length >= 1);
  if (validLines.length === 0) return null;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const line of validLines) {
    for (const pt of line) {
      if (pt.x < minX) minX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y > maxY) maxY = pt.y;
    }
  }

  const rawW = maxX - minX;
  const rawH = maxY - minY;
  const span = Math.max(rawW, rawH, 1e-4);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  const normalizePt = (p: Point2D): Point2D => ({
    x: 0.5 + ((p.x - cx) / span) * 0.84,
    y: 0.5 + ((p.y - cy) / span) * 0.84,
  });

  const normalizedLines = validLines.map((line) => line.map(normalizePt));

  // Compute total path length across normalized lines
  let totalLen = 0;
  const lineLengths: number[] = [];
  for (const line of normalizedLines) {
    let len = 0;
    for (let i = 1; i < line.length; i++) {
      len += Math.hypot(line[i].x - line[i - 1].x, line[i].y - line[i - 1].y);
    }
    lineLengths.push(len);
    totalLen += len;
  }

  const sampledPoints: Point2D[] = [];
  const sampledTangents: Point2D[] = [];

  if (totalLen < 1e-4) {
    const p = normalizedLines[0][0];
    for (let i = 0; i < SAMPLE_POINTS; i++) {
      sampledPoints.push({ ...p });
      sampledTangents.push({ x: 1, y: 0 });
    }
  } else {
    for (let lIdx = 0; lIdx < normalizedLines.length; lIdx++) {
      const line = normalizedLines[lIdx];
      const len = lineLengths[lIdx];
      if (line.length < 2 || len < 1e-5) continue;

      const count = Math.max(2, Math.round((len / totalLen) * SAMPLE_POINTS));
      for (let k = 0; k < count; k++) {
        const targetDist = (k / (count - 1)) * len;
        let accum = 0;
        for (let s = 1; s < line.length; s++) {
          const segLen = Math.hypot(line[s].x - line[s - 1].x, line[s].y - line[s - 1].y);
          if (accum + segLen >= targetDist || s === line.length - 1) {
            const t = segLen > 1e-6 ? Math.min(1, Math.max(0, (targetDist - accum) / segLen)) : 0;
            const px = line[s - 1].x + (line[s].x - line[s - 1].x) * t;
            const py = line[s - 1].y + (line[s].y - line[s - 1].y) * t;
            const dx = line[s].x - line[s - 1].x;
            const dy = line[s].y - line[s - 1].y;
            const mag = Math.hypot(dx, dy) || 1;
            sampledPoints.push({ x: px, y: py });
            sampledTangents.push({ x: dx / mag, y: dy / mag });
            break;
          }
          accum += segLen;
        }
      }
    }
  }

  // Fallback if somehow empty
  if (sampledPoints.length === 0) {
    const p = normalizedLines[0][0];
    sampledPoints.push({ ...p });
    sampledTangents.push({ x: 1, y: 0 });
  }

  // Build soft Gaussian density grid (16x16)
  const grid = new Float32Array(GRID_SIZE * GRID_SIZE);
  const sigma2 = 0.0055; // smooth soft blur radius around normalized strokes
  for (const pt of sampledPoints) {
    const gxCenter = pt.x * (GRID_SIZE - 1);
    const gyCenter = pt.y * (GRID_SIZE - 1);
    const xStart = Math.max(0, Math.floor(gxCenter - 2));
    const xEnd = Math.min(GRID_SIZE - 1, Math.ceil(gxCenter + 2));
    const yStart = Math.max(0, Math.floor(gyCenter - 2));
    const yEnd = Math.min(GRID_SIZE - 1, Math.ceil(gyCenter + 2));

    for (let gy = yStart; gy <= yEnd; gy++) {
      for (let gx = xStart; gx <= xEnd; gx++) {
        const nx = gx / (GRID_SIZE - 1);
        const ny = gy / (GRID_SIZE - 1);
        const d2 = (nx - pt.x) * (nx - pt.x) + (ny - pt.y) * (ny - pt.y);
        grid[gy * GRID_SIZE + gx] += Math.exp(-d2 / (2 * sigma2));
      }
    }
  }

  // L2 normalize grid vector
  let norm = 0;
  for (let i = 0; i < grid.length; i++) {
    norm += grid[i] * grid[i];
  }
  norm = Math.sqrt(norm) || 1;
  for (let i = 0; i < grid.length; i++) {
    grid[i] /= norm;
  }

  const aspect = Math.max(0.15, Math.min(6.5, (rawW || 1) / (rawH || 1)));

  return {
    points: sampledPoints,
    tangents: sampledTangents,
    grid,
    aspect,
    strokeCount: validLines.length,
  };
}

export function getIconSignature(icon: IconDefinition): ShapeSignature | null {
  const cached = iconSignatureCache.get(icon);
  if (cached) return cached;
  const polylines = extractPolylinesFromSvgNodes(icon.outline);
  const sig = buildSignatureFromPolylines(polylines);
  if (sig) {
    iconSignatureCache.set(icon, sig);
  }
  return sig;
}

export function buildSketchSignature(strokes: DrawStroke[]): ShapeSignature | null {
  if (strokes.length === 0) return null;
  return buildSignatureFromPolylines(strokes);
}

export function scoreSignatureMatch(sketch: ShapeSignature, target: ShapeSignature): number {
  // 1. Cosine similarity on Gaussian-blurred 16x16 density grids
  let dot = 0;
  for (let i = 0; i < sketch.grid.length; i++) {
    dot += sketch.grid[i] * target.grid[i];
  }

  // 2. Orientation-aware bidirectional Chamfer distance
  const meanNearestDist = (src: ShapeSignature, dst: ShapeSignature): number => {
    let total = 0;
    for (let i = 0; i < src.points.length; i++) {
      const sp = src.points[i];
      const st = src.tangents[i];
      let best = Infinity;
      for (let j = 0; j < dst.points.length; j++) {
        const dp = dst.points[j];
        const dt = dst.tangents[j];
        const dx = sp.x - dp.x;
        const dy = sp.y - dp.y;
        const spatialDist = Math.sqrt(dx * dx + dy * dy);
        // Unsigned tangent alignment penalty (handles strokes drawn in opposite direction)
        const dirAlign = Math.abs(st.x * dt.x + st.y * dt.y);
        const cost = spatialDist + (1 - dirAlign) * 0.055;
        if (cost < best) best = cost;
      }
      total += best;
    }
    return total / src.points.length;
  };

  const forward = meanNearestDist(sketch, target);
  const backward = meanNearestDist(target, sketch);
  const chamferSim = Math.exp(-3.4 * (forward * 0.52 + backward * 0.48));

  // 3. Aspect ratio similarity
  const aspectRatioDiff = Math.abs(Math.log(sketch.aspect / target.aspect));
  const aspectSim = Math.exp(-0.55 * aspectRatioDiff);

  // Combined similarity score (higher = better visual match)
  return dot * 0.42 + chamferSim * 0.50 + aspectSim * 0.08;
}

export function rankIconsBySketch(
  icons: IconDefinition[],
  strokes: DrawStroke[],
): IconDefinition[] {
  const sketchSig = buildSketchSignature(strokes);
  if (!sketchSig) return icons;

  const scored = icons.map((icon, index) => {
    const iconSig = getIconSignature(icon);
    const score = iconSig ? scoreSignatureMatch(sketchSig, iconSig) : 0;
    return { icon, score, index };
  });

  scored.sort((a, b) => {
    const diff = b.score - a.score;
    if (Math.abs(diff) > 1e-6) return diff;
    return a.index - b.index;
  });

  return scored.map((entry) => entry.icon);
}
