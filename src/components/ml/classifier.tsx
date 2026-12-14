"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { GlassButton, GlassTabs } from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { accuracy, knn, logistic, makeDataset, mlp, type Classifier, type DatasetKey, type Point } from "@/lib/ml/core";
import { cn } from "@/lib/cn";

type ModelKey = "logistic" | "knn" | "mlp";

const MODEL_INFO: Record<ModelKey, { label: string; param: string; min: number; max: number; def: number; note: string }> = {
  logistic: { label: "Logistic", param: "Polynomial degree", min: 1, max: 4, def: 1, note: "A straight line at degree 1. Raise the degree to let it curve" },
  knn: { label: "k-NN", param: "Neighbours (k)", min: 1, max: 25, def: 7, note: "Each spot takes the vote of its k nearest points. Small k overfits" },
  mlp: { label: "Neural net", param: "Hidden units per layer", min: 2, max: 16, def: 8, note: "Two tanh layers trained by gradient descent, live in your browser" },
};

const DATASETS: { value: DatasetKey; label: string }[] = [
  { value: "blobs", label: "Blobs" },
  { value: "moons", label: "Moons" },
  { value: "circles", label: "Circles" },
  { value: "xor", label: "XOR" },
];

const RES = 96;
const ACCENT = [37, 71, 244];
const INK = [82, 82, 91];

export function ClassifierPlayground({ compact = false, initial = "moons" as DatasetKey }: { compact?: boolean; initial?: DatasetKey }) {
  const [dataset, setDataset] = useState<DatasetKey>(initial);
  const [model, setModel] = useState<ModelKey>("mlp");
  const [param, setParam] = useState(MODEL_INFO.mlp.def);
  const [paint, setPaint] = useState<"1" | "0">("1");
  const [points, setPoints] = useState<Point[]>(() => makeDataset(initial, compact ? 90 : 140));
  const [stats, setStats] = useState({ acc: 0, loss: 0, epoch: 0 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<HTMLCanvasElement | null>(null);
  const clfRef = useRef<Classifier | null>(null);
  const raf = useRef(0);

  const info = MODEL_INFO[model];
  const maxEpochs = model === "mlp" ? 1600 : model === "logistic" ? 500 : 0;

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const clf = clfRef.current;
    if (!canvas || !clf) return;
    const size = canvas.clientWidth;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(size * dpr)) {
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    }
    const ctx = canvas.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Probability field, drawn small and scaled up smooth
    if (!fieldRef.current) {
      fieldRef.current = document.createElement("canvas");
      fieldRef.current.width = RES;
      fieldRef.current.height = RES;
    }
    const f = fieldRef.current.getContext("2d")!;
    const img = f.createImageData(RES, RES);
    for (let j = 0; j < RES; j++) {
      for (let i = 0; i < RES; i++) {
        const x = (i / (RES - 1)) * 2 - 1;
        const y = 1 - (j / (RES - 1)) * 2;
        const p = clf.predict(x, y);
        const c = p >= 0.5 ? ACCENT : INK;
        const edge = Math.abs(p - 0.5) < 0.02;
        const a = edge ? 0.5 : Math.abs(p - 0.5) * 2 * (p >= 0.5 ? 0.18 : 0.08) + 0.02;
        const k = (j * RES + i) * 4;
        img.data[k] = c[0];
        img.data[k + 1] = c[1];
        img.data[k + 2] = c[2];
        img.data[k + 3] = Math.round(a * 255);
      }
    }
    f.putImageData(img, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(fieldRef.current, 0, 0, size, size);

    // Axes
    ctx.strokeStyle = "rgba(23,23,23,0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();

    // Points: filled cobalt for class B, hollow ink for class A, so shape tells them apart too
    for (const p of points) {
      const px = ((p.x + 1) / 2) * size;
      const py = ((1 - p.y) / 2) * size;
      ctx.beginPath();
      ctx.arc(px, py, compact ? 4 : 4.5, 0, Math.PI * 2);
      if (p.label) {
        ctx.fillStyle = "#2547f4";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#171717";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
  }, [points, compact]);

  // (Re)train whenever the data or model changes
  useEffect(() => {
    const clf = model === "logistic" ? logistic(param) : model === "knn" ? knn(param) : mlp(param);
    clfRef.current = clf;
    let epoch = 0;
    cancelAnimationFrame(raf.current);
    if (model === "knn") {
      clf.step(points, 1);
      raf.current = requestAnimationFrame(() => {
        setStats({ acc: accuracy(clf, points), loss: 0, epoch: 0 });
        draw();
      });
      return () => cancelAnimationFrame(raf.current);
    }
    const tick = () => {
      const batch = model === "mlp" ? 12 : 10;
      const loss = clf.step(points, batch);
      epoch += batch;
      draw();
      setStats({ acc: accuracy(clf, points), loss, epoch });
      if (epoch < maxEpochs) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [points, model, param, maxEpochs, draw]);

  useEffect(() => {
    const ro = new ResizeObserver(() => draw());
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, [draw]);

  const addPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = 1 - ((e.clientY - r.top) / r.height) * 2;
    setPoints((p) => [...p, { x, y, label: (e.shiftKey ? (paint === "1" ? 0 : 1) : Number(paint)) as 0 | 1 }]);
  };

  const counts = useMemo(() => ({ a: points.filter((p) => !p.label).length, b: points.filter((p) => p.label).length }), [points]);

  return (
    <div className={cn("grid grid-cols-1 gap-8", compact ? "md:grid-cols-[minmax(0,520px)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)]")}>
      <div className="relative">
        <canvas
          ref={canvasRef}
          onPointerDown={addPoint}
          className="aspect-square w-full cursor-crosshair touch-none rounded-md bg-page ring-1 ring-line"
          aria-label="Classification canvas. Press to add a point"
          role="img"
        />
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-4 rounded-xs bg-page/90 px-2 py-1 font-mono text-meta text-ink-2">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-page" /> A · {counts.a}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-accent" /> B · {counts.b}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <Field label="Model">
          <GlassTabs
            aria-label="Model"
            value={model}
            onValueChange={(v) => {
              const m = v as ModelKey;
              setModel(m);
              setParam(MODEL_INFO[m].def);
            }}
            options={(Object.keys(MODEL_INFO) as ModelKey[]).map((k) => ({ value: k, label: MODEL_INFO[k].label }))}
          />
        </Field>
        {!compact && (
          <Field label="Dataset">
            <GlassTabs
              aria-label="Dataset"
              value={dataset}
              onValueChange={(v) => {
                setDataset(v as DatasetKey);
                setPoints(makeDataset(v as DatasetKey, 140));
              }}
              options={DATASETS}
            />
          </Field>
        )}
        <RangeSlider label={info.param} value={param} onChange={setParam} min={info.min} max={info.max} step={1} size="sm" color="#2547f4" />
        <p className="-mt-2 text-caption text-ink-3">{info.note}</p>

        <div className="grid grid-cols-3 gap-4 border-t border-line pt-5">
          <Metric label="Train accuracy" value={`${(stats.acc * 100).toFixed(1)}%`} />
          <Metric label="Log loss" value={model === "knn" ? "—" : stats.loss.toFixed(3)} />
          <Metric label="Epoch" value={model === "knn" ? "—" : String(stats.epoch)} />
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
          <span className="text-caption text-ink-2">Press the canvas to add</span>
          <GlassTabs
            aria-label="Class to add"
            value={paint}
            onValueChange={(v) => setPaint(v as "1" | "0")}
            options={[
              { value: "0", label: "A" },
              { value: "1", label: "B" },
            ]}
          />
          <GlassButton
            material="tinted"
            size="md"
            className="ml-auto bg-raised text-ink"
            icon={<RotateCcw size={14} strokeWidth={1.5} />}
            iconPosition="start"
            onClick={() => setPoints(makeDataset(dataset, compact ? 90 : 140, 0.12, Math.floor(Math.random() * 1000)))}
          >
            Reshuffle
          </GlassButton>
        </div>
      </div>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-caption text-ink-2">{label}</span>
      {children}
    </div>
  );
}

export function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="tabular text-title font-medium text-ink">{value}</span>
      <span className="text-meta text-ink-3">{label}</span>
    </div>
  );
}
