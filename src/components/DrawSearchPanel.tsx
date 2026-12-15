import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Undo2 } from 'lucide-react';
import { DrawStroke, Point2D } from '../utils/shapeMatcher';

interface DrawSearchPanelProps {
  strokes: DrawStroke[];
  onChangeStrokes: (next: DrawStroke[]) => void;
}

const CANVAS_LOGICAL_SIZE = 192;

export const DrawSearchPanel: React.FC<DrawSearchPanelProps> = ({
  strokes,
  onChangeStrokes,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<Point2D[] | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const renderCanvas = useCallback(
    (strokeList: DrawStroke[], liveStroke: Point2D[] | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = typeof window !== 'undefined' ? Math.max(1, window.devicePixelRatio || 1) : 1;
      const targetPx = Math.round(CANVAS_LOGICAL_SIZE * dpr);
      if (canvas.width !== targetPx || canvas.height !== targetPx) {
        canvas.width = targetPx;
        canvas.height = targetPx;
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, CANVAS_LOGICAL_SIZE, CANVAS_LOGICAL_SIZE);

      const isDark =
        typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
      ctx.strokeStyle = isDark ? '#fafafa' : '#18181b';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const allStrokes = liveStroke && liveStroke.length > 0 ? [...strokeList, liveStroke] : strokeList;

      for (const stroke of allStrokes) {
        if (stroke.length === 0) continue;
        ctx.beginPath();
        if (stroke.length === 1) {
          ctx.arc(stroke[0].x, stroke[0].y, 2, 0, Math.PI * 2);
          ctx.fillStyle = ctx.strokeStyle;
          ctx.fill();
          continue;
        }
        ctx.moveTo(stroke[0].x, stroke[0].y);
        for (let i = 1; i < stroke.length - 1; i++) {
          const midX = (stroke[i].x + stroke[i + 1].x) / 2;
          const midY = (stroke[i].y + stroke[i + 1].y) / 2;
          ctx.quadraticCurveTo(stroke[i].x, stroke[i].y, midX, midY);
        }
        const last = stroke[stroke.length - 1];
        ctx.lineTo(last.x, last.y);
        ctx.stroke();
      }

      ctx.restore();
    },
    [],
  );

  useEffect(() => {
    renderCanvas(strokes, activeStrokeRef.current);
  }, [strokes, renderCanvas]);

  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(() => {
      renderCanvas(strokes, activeStrokeRef.current);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, [strokes, renderCanvas]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point2D => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_LOGICAL_SIZE / (rect.width || CANVAS_LOGICAL_SIZE);
    const scaleY = CANVAS_LOGICAL_SIZE / (rect.height || CANVAS_LOGICAL_SIZE);
    return {
      x: Math.max(0, Math.min(CANVAS_LOGICAL_SIZE, (e.clientX - rect.left) * scaleX)),
      y: Math.max(0, Math.min(CANVAS_LOGICAL_SIZE, (e.clientY - rect.top) * scaleY)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getLocalPoint(e);
    activeStrokeRef.current = [pt];
    setIsDrawing(true);
    renderCanvas(strokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const current = activeStrokeRef.current;
    if (!current) return;
    const pt = getLocalPoint(e);
    const prev = current[current.length - 1];
    if (prev && Math.hypot(pt.x - prev.x, pt.y - prev.y) < 1.5) return;
    current.push(pt);
    renderCanvas(strokes, current);
  };

  const finishStroke = () => {
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setIsDrawing(false);
    if (!finished || finished.length === 0) return;

    // Ensure a single tap/click creates a visible minimal segment or dot
    const nextStroke =
      finished.length === 1
        ? [finished[0], { x: finished[0].x + 0.5, y: finished[0].y + 0.5 }]
        : finished;

    onChangeStrokes([...strokes, nextStroke]);
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    onChangeStrokes(strokes.slice(0, -1));
  };

  const handleClear = () => {
    activeStrokeRef.current = null;
    setIsDrawing(false);
    onChangeStrokes([]);
  };

  const hasStrokes = strokes.length > 0;

  return (
    <section
      aria-label="Draw to find icons"
      data-testid="draw-search-panel"
      data-strokes={strokes.length}
      className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 rounded-[24px] bg-[var(--surface)] p-4 sm:p-5"
    >
      {/* Square Grid Sketch Canvas */}
      <div className="relative h-[192px] w-[192px] shrink-0 overflow-hidden rounded-[22px] bg-[var(--surface-secondary)]">
        {/* Uniform Square Grid Overlay */}
        <svg
          viewBox="0 0 192 192"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-[var(--fg)] opacity-[0.08]"
        >
          <defs>
            <pattern id="draw-square-grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="192" height="192" fill="url(#draw-square-grid)" />
        </svg>

        {!hasStrokes && !isDrawing && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-[13px] font-medium text-[var(--fg-muted)] select-none"
          >
            Draw here
          </span>
        )}

        <canvas
          ref={canvasRef}
          data-testid="draw-search-canvas"
          aria-label="Draw a shape to search icons"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          className="relative z-10 h-full w-full touch-none select-none cursor-crosshair"
        />
      </div>

      {/* Instructions & Undo / Clear Controls */}
      <div className="space-y-3.5 max-w-[320px]">
        <div className="space-y-1">
          <h2 className="text-[15px] font-semibold tracking-tight text-[var(--fg)]">
            Draw to find
          </h2>
          <p className="text-[13px] font-normal leading-relaxed text-[var(--fg-secondary)]">
            Sketch any shape, even roughly. The icons that look most like it come first.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={!hasStrokes}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--surface-secondary)] px-4 text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--border)]/70 disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Undo2 size={14} aria-hidden="true" />
            <span>Undo</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={!hasStrokes}
            className="inline-flex h-9 items-center justify-center rounded-full bg-[var(--surface-secondary)] px-4 text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--border)]/70 disabled:opacity-45 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Clear
          </button>
        </div>
      </div>
    </section>
  );
};
