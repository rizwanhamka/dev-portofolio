"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { Eraser, Eye } from "lucide-react";
import { GlassActionButton, GlassButton, GlassTabs } from "@/components/liquid-glass";
import {
  DIGIT_PRESETS,
  MNIST_SIZE,
  applyBrush,
  applyStrokeSegment,
  forwardPass,
  getReceptiveField,
  hasInk,
  makeGrid,
  predictLiveApi,
  preprocessGrid,
  renderPresetGrid,
  type DigitGrid,
  type LiveApiResult,
} from "@/lib/ml/digit";
import { cn } from "@/lib/cn";

type ViewMode = "draw" | "processed";

const CANVAS_PX = 280;
const CELL_PX = CANVAS_PX / MNIST_SIZE;

function drawGridToCanvas(canvas: HTMLCanvasElement | null, grid: DigitGrid, showGridLines: boolean) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const size = canvas.width / dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Dark MNIST plate (#171717 ink surface) so white strokes match MNIST contrast
  ctx.fillStyle = "#171717";
  ctx.fillRect(0, 0, size, size);

  const cell = size / MNIST_SIZE;
  for (let i = 0; i < MNIST_SIZE; i++) {
    for (let j = 0; j < MNIST_SIZE; j++) {
      const v = grid[i][j];
      if (v > 0.005) {
        const g = Math.round(v * 255);
        ctx.fillStyle = `rgb(${g}, ${g}, ${g})`;
        ctx.fillRect(i * cell, j * cell, cell + 0.3, cell + 0.3);
      }
    }
  }

  if (showGridLines) {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for (let k = 1; k < MNIST_SIZE; k++) {
      const pos = k * cell;
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, size);
      ctx.moveTo(0, pos);
      ctx.lineTo(size, pos);
    }
    ctx.stroke();

    // Faint center crosshair showing where center-of-mass aligns
    ctx.strokeStyle = "rgba(37, 71, 244, 0.32)";
    ctx.lineWidth = 1;
    const mid = size / 2;
    ctx.beginPath();
    ctx.moveTo(mid - 8, mid);
    ctx.lineTo(mid + 8, mid);
    ctx.moveTo(mid, mid - 8);
    ctx.lineTo(mid, mid + 8);
    ctx.stroke();
  }
}

function WeightMap({ neuron, active }: { neuron: number; active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const weights = getReceptiveField(neuron);
    let maxAbs = 0.001;
    for (let i = 0; i < weights.length; i++) {
      const a = Math.abs(weights[i]);
      if (a > maxAbs) maxAbs = a;
    }
    const img = ctx.createImageData(MNIST_SIZE, MNIST_SIZE);
    for (let k = 0; k < 784; k++) {
      const norm = weights[k] / maxAbs; // [-1, 1]
      const mag = Math.min(1, Math.abs(norm));
      const idx = k * 4;
      if (norm >= 0) {
        // Positive weight -> cobalt (#2547f4) on white
        img.data[idx] = Math.round(255 - (255 - 37) * mag);
        img.data[idx + 1] = Math.round(255 - (255 - 71) * mag);
        img.data[idx + 2] = Math.round(255 - (255 - 244) * mag);
      } else {
        // Negative weight -> graphite (#171717) on white
        const c = Math.round(255 - (255 - 23) * mag * 0.72);
        img.data[idx] = c;
        img.data[idx + 1] = c;
        img.data[idx + 2] = c;
      }
      img.data[idx + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }, [neuron]);

  return (
    <canvas
      ref={ref}
      width={MNIST_SIZE}
      height={MNIST_SIZE}
      aria-hidden
      className={cn(
        "block aspect-square w-full rounded-[4px] ring-1 transition-opacity duration-150 [image-rendering:pixelated]",
        active ? "opacity-100 ring-accent/50" : "opacity-60 ring-line",
      )}
    />
  );
}

export function DigitRecognizerLab({ compact = false }: { compact?: boolean }) {
  const [grid, setGrid] = useState<DigitGrid>(() => renderPresetGrid(DIGIT_PRESETS[0].strokes));
  const [activePreset, setActivePreset] = useState<number | null>(DIGIT_PRESETS[0].digit);
  const [view, setView] = useState<ViewMode>("draw");
  const [showNeurons, setShowNeurons] = useState(!compact);
  const [apiResult, setApiResult] = useState<LiveApiResult | null>(null);
  const [apiError, setApiError] = useState("");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<DigitGrid>(grid);
  const drawingRef = useRef(false);
  const lastCellRef = useRef<{ c: number; r: number } | null>(null);

  const ink = useMemo(() => hasInk(grid), [grid]);
  const prep = useMemo(() => preprocessGrid(grid), [grid]);
  const local = useMemo(() => (ink ? forwardPass(prep.vector784) : null), [ink, prep.vector784]);

  const activeResult = apiResult ?? (local ? { prediction: local.prediction, maxConfidence: local.maxConfidence, probabilities: local.probabilities } : null);

  // Sync canvas buffer size and render whenever grid or view changes
  useEffect(() => {
    gridRef.current = grid;
    const canvas = canvasRef.current;
    if (canvas) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const target = Math.round(CANVAS_PX * dpr);
      if (canvas.width !== target) {
        canvas.width = target;
        canvas.height = target;
      }
      drawGridToCanvas(canvas, view === "draw" ? grid : prep.normalized, true);
    }
    const preview = previewRef.current;
    if (preview) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const target = Math.round(84 * dpr);
      if (preview.width !== target) {
        preview.width = target;
        preview.height = target;
      }
      drawGridToCanvas(preview, prep.normalized, false);
    }
  }, [grid, prep.normalized, view]);

  const cellFromEvent = useCallback((e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_PX;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_PX;
    return {
      c: Math.max(0, Math.min(MNIST_SIZE - 1, Math.floor(x / CELL_PX))),
      r: Math.max(0, Math.min(MNIST_SIZE - 1, Math.floor(y / CELL_PX))),
    };
  }, []);

  const paintAt = useCallback((cell: { c: number; r: number }, prev: { c: number; r: number } | null) => {
    const next = gridRef.current.map((col) => col.slice());
    if (prev) applyStrokeSegment(next, prev.c, prev.r, cell.c, cell.r, 0.35);
    else applyBrush(next, cell.c, cell.r, 0.35);
    gridRef.current = next;
    setGrid(next);
    setActivePreset(null);
    setApiResult(null);
    setApiError("");
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (view !== "draw") setView("draw");
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const cell = cellFromEvent(e);
    lastCellRef.current = cell;
    paintAt(cell, null);
  };

  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const cell = cellFromEvent(e);
    paintAt(cell, lastCellRef.current);
    lastCellRef.current = cell;
  };

  const onPointerUp = () => {
    drawingRef.current = false;
    lastCellRef.current = null;
  };

  const clear = () => {
    const empty = makeGrid();
    gridRef.current = empty;
    setGrid(empty);
    setActivePreset(null);
    setApiResult(null);
    setApiError("");
  };

  const loadPreset = (digit: number, strokes: [number, number][][]) => {
    const next = renderPresetGrid(strokes);
    gridRef.current = next;
    setGrid(next);
    setActivePreset(digit);
    setApiResult(null);
    setApiError("");
  };

  const verifyWithFlask = async () => {
    if (!ink) {
      setApiError("Draw a digit or pick a sample before calling the Flask endpoint");
      throw new Error("empty");
    }
    setApiError("");
    try {
      const res = await predictLiveApi(prep.vector784);
      setApiResult(res);
    } catch {
      setApiError("Flask API unreachable right now. Showing local modelv2.npz inference");
      throw new Error("unreachable");
    }
  };

  const maxAct = local ? Math.max(0.01, ...local.hiddenActivations) : 1;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        {/* Left: 28x28 drawing plate and controls */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <GlassTabs
              aria-label="Canvas view"
              value={view}
              onValueChange={(v) => v && setView(v as ViewMode)}
              options={[
                { value: "draw", label: "Draw" },
                { value: "processed", label: "28×28 input" },
              ]}
            />
            <span className="font-mono text-meta text-ink-3 tabular">28 × 28</span>
          </div>

          <div className="relative overflow-hidden rounded-md bg-[#171717] ring-1 ring-line-strong">
            <canvas
              ref={canvasRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              aria-label="Handwritten digit drawing canvas, 28 by 28 pixels"
              className="block aspect-square w-full cursor-crosshair touch-none select-none"
            />
            {!ink && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center p-6 text-center">
                <span className="text-caption text-white/55">Draw any digit 0–9 near the centre</span>
              </div>
            )}
          </div>

          {/* Preset strokes and clear */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {DIGIT_PRESETS.map((p) => (
                <button
                  key={p.digit}
                  type="button"
                  onClick={() => loadPreset(p.digit, p.strokes)}
                  className={cn(
                    "press grid size-8 place-items-center rounded-xs font-mono text-caption transition-colors duration-150 tabular",
                    activePreset === p.digit ? "bg-ink text-white" : "bg-raised text-ink-2 hover:bg-sunken hover:text-ink",
                  )}
                  aria-label={`Load sample digit ${p.label}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <GlassButton material="tinted" size="sm" onClick={clear} className="shrink-0 bg-page text-ink">
              <Eraser size={14} strokeWidth={1.5} /> Clear
            </GlassButton>
          </div>

          {/* Preprocessed 28x28 inspection strip */}
          <div className="flex items-center gap-3 rounded-sm bg-wash p-3 ring-1 ring-line">
            <canvas
              ref={previewRef}
              aria-label="Centered and smoothed 28 by 28 MNIST tensor"
              className="size-[64px] shrink-0 rounded-[6px] bg-[#171717] ring-1 ring-line-strong"
            />
            <div className="min-w-0 flex-1">
              <div className="text-caption font-medium text-ink">MNIST preprocessing</div>
              <p className="mt-0.5 text-meta leading-relaxed text-ink-2">
                {prep.box
                  ? `Box ${prep.box.width}×${prep.box.height} · shift (${prep.offset.x >= 0 ? "+" : ""}${prep.offset.x}, ${prep.offset.y >= 0 ? "+" : ""}${prep.offset.y}) · 3×3 Gaussian`
                  : "Bounding box, center-of-mass shift, 3×3 Gaussian smooth, max norm"}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Prediction readout, softmax probabilities, and live Flask verification */}
        <div className="flex min-w-0 flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <div className="text-meta text-ink-3">Prediction · 784 → 10 ReLU → 10 Softmax</div>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-mono text-[3.5rem] leading-none font-medium tracking-[-0.03em] text-ink tabular">
                    {activeResult ? activeResult.prediction : "–"}
                  </span>
                  {activeResult && (
                    <span className="font-mono text-title font-medium text-accent-ink tabular">
                      {(activeResult.maxConfidence * 100).toFixed(1)}%
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-start gap-1 sm:items-end">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px]",
                    apiResult ? "bg-positive-soft text-positive" : "bg-raised text-ink-2",
                  )}
                >
                  <span aria-hidden className={cn("size-1.5 rounded-full", apiResult ? "bg-positive" : "bg-accent")} />
                  {apiResult ? `Flask API verified · ${apiResult.ms} ms` : "Local modelv2.npz · 0 ms"}
                </span>
                {apiResult && local && (
                  <span className="font-mono text-[11px] text-ink-3 tabular">
                    Parity diff{" "}
                    {Math.max(...apiResult.probabilities.map((p, idx) => Math.abs(p - local.probabilities[idx]))).toExponential(1)}
                  </span>
                )}
              </div>
            </div>

            {/* 0-9 Softmax bars: cobalt for predicted class, neutral graphite steps for the rest */}
            <div className="mt-5 flex flex-col gap-2" aria-label="Class probabilities for digits 0 through 9">
              {Array.from({ length: 10 }, (_, d) => {
                const prob = activeResult ? activeResult.probabilities[d] : 0;
                const pct = prob * 100;
                const winner = activeResult !== null && activeResult.prediction === d;
                return (
                  <div key={d} className="grid grid-cols-[18px_minmax(0,1fr)_52px] items-center gap-3">
                    <span className={cn("font-mono text-caption tabular", winner ? "font-semibold text-accent-ink" : "text-ink-3")}>{d}</span>
                    <div className="relative h-5 overflow-hidden rounded-[6px] bg-raised">
                      <div
                        className={cn(
                          "h-full origin-left rounded-[6px] transition-[transform,background-color] duration-[320ms] ease-[var(--ease-out)]",
                          winner ? "bg-accent" : "bg-ink/20",
                        )}
                        style={{ transform: `scaleX(${Math.max(0, Math.min(1, prob))})` }}
                      />
                    </div>
                    <span className={cn("text-right font-mono text-meta tabular", winner ? "font-medium text-ink" : "text-ink-3")}>
                      {activeResult ? `${pct.toFixed(1)}%` : "–"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action bar: verify live Flask endpoint + toggle neuron X-ray */}
          <div className="flex flex-col gap-3 border-t border-line pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <GlassActionButton
                material="tinted"
                size="md"
                aria-label="Verify on Flask API"
                className="bg-ink text-white"
                pendingLabel="Calling Flask"
                successLabel="Verified"
                errorLabel="Retry API"
                resetAfter={1600}
                onAction={verifyWithFlask}
              >
                Verify on Flask API
              </GlassActionButton>
              <GlassButton material="tinted" size="md" className="bg-page text-ink" onClick={() => setShowNeurons((s) => !s)}>
                <Eye size={15} strokeWidth={1.5} /> {showNeurons ? "Hide" : "Inspect"} 10 ReLU neurons
              </GlassButton>
            </div>
            {apiError && <p className="text-meta text-caution">{apiError}</p>}
            <p className="text-meta text-ink-3">
              The same 7,960 NumPy weights from <code className="font-mono text-ink-2">modelv2.npz</code> run live as you draw; verify sends the 784-int payload to{" "}
              <code className="font-mono text-ink-2">flask-digit-recognizer-v2.vercel.app/predict</code>
            </p>
          </div>
        </div>
      </div>

      {/* Hidden layer X-ray: 10 ReLU activations + 28x28 W1 receptive fields */}
      {showNeurons && (
        <div className="border-t border-line pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-caption font-medium text-ink">Hidden layer (10 ReLU units)</div>
            <span className="font-mono text-meta text-ink-3">Cobalt = positive W₁ · Graphite = negative W₁</span>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-10">
            {Array.from({ length: 10 }, (_, h) => {
              const act = local ? local.hiddenActivations[h] : 0;
              const ratio = local ? act / maxAct : 0;
              const active = act > 0.05;
              return (
                <div key={h} className="flex flex-col gap-1.5">
                  <WeightMap neuron={h} active={active} />
                  <div className="h-1.5 overflow-hidden rounded-full bg-raised">
                    <div
                      className="h-full origin-left bg-accent transition-transform duration-[260ms] ease-[var(--ease-out)]"
                      style={{ transform: `scaleX(${Math.max(0, Math.min(1, ratio))})` }}
                    />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-ink-3 tabular">
                    <span>h{h}</span>
                    <span className={active ? "text-ink" : ""}>{act.toFixed(1)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
