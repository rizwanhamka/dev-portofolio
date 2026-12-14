"use client";

import { useMemo, useRef, useState } from "react";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { polyfit, r2, rmse, rng, gauss, type XY } from "@/lib/ml/core";
import { Metric } from "./classifier";

// Data: a smooth signal plus noise, split into points you can drag (train)
// and points the model never sees (test), so overfitting shows as a number.
function makeData(seed = 4) {
  const r = rng(seed);
  const truth = (x: number) => 0.45 * Math.sin(2.6 * x) + 0.25 * x;
  const train: XY[] = Array.from({ length: 14 }, (_, i) => {
    const x = -0.92 + (i / 13) * 1.84 + (r() - 0.5) * 0.06;
    return { x, y: truth(x) + gauss(r) * 0.11 };
  });
  const test: XY[] = Array.from({ length: 10 }, () => {
    const x = r() * 1.8 - 0.9;
    return { x, y: truth(x) + gauss(r) * 0.11 };
  });
  return { train, test };
}

const W = 640;
const H = 400;
const PAD = 24;
// Rounded so server and browser floating point agree during hydration
const sx = (x: number) => Math.round((PAD + ((x + 1) / 2) * (W - PAD * 2)) * 100) / 100;
const sy = (y: number) => Math.round((H / 2 - y * (H / 2 - PAD)) * 100) / 100;
const ix = (px: number) => ((px - PAD) / (W - PAD * 2)) * 2 - 1;
const iy = (py: number) => (H / 2 - py) / (H / 2 - PAD);

export function RegressionPlayground() {
  const initial = useMemo(() => makeData(), []);
  const [train, setTrain] = useState(initial.train);
  const [degree, setDegree] = useState(3);
  const [residuals, setResiduals] = useState(true);
  const [showTest, setShowTest] = useState(true);
  const drag = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const f = useMemo(() => polyfit(train, degree), [train, degree]);
  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const x = -1 + (i / 160) * 2;
      const y = Math.max(-1.3, Math.min(1.3, f(x)));
      pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
    }
    return pts.join(" ");
  }, [f]);

  const trainErr = rmse(f, train);
  const testErr = rmse(f, initial.test);
  const verdict = degree <= 1 ? "Underfits: a line cannot follow the curve" : testErr > trainErr * 1.8 ? "Overfits: low train error, test error climbs" : "Fits: train and test error agree";

  const toLocal = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full touch-none rounded-md bg-page ring-1 ring-line select-none"
        onPointerMove={(e) => {
          if (drag.current === null) return;
          const p = toLocal(e);
          setTrain((t) => t.map((pt, i) => (i === drag.current ? { x: Math.max(-0.98, Math.min(0.98, ix(p.x))), y: Math.max(-1.1, Math.min(1.1, iy(p.y))) } : pt)));
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
        onPointerDown={(e) => {
          if ((e.target as Element).tagName === "circle") return;
          const p = toLocal(e);
          setTrain((t) => [...t, { x: ix(p.x), y: iy(p.y) }]);
        }}
        role="img"
        aria-label={`Polynomial regression of degree ${degree}. Drag points to move them`}
      >
        {[-0.5, 0, 0.5].map((y) => (
          <line key={y} x1={PAD} x2={W - PAD} y1={sy(y)} y2={sy(y)} stroke="rgba(23,23,23,0.06)" />
        ))}
        {[-0.5, 0, 0.5].map((x) => (
          <line key={x} y1={PAD} y2={H - PAD} x1={sx(x)} x2={sx(x)} stroke="rgba(23,23,23,0.06)" />
        ))}
        {residuals &&
          train.map((p, i) => <line key={`r${i}`} x1={sx(p.x)} x2={sx(p.x)} y1={sy(p.y)} y2={sy(Math.max(-1.3, Math.min(1.3, f(p.x))))} stroke="#2547f4" strokeOpacity="0.35" strokeWidth="1.5" />)}
        <polyline points={curve} fill="none" stroke="#2547f4" strokeWidth="2.5" strokeLinejoin="round" />
        {showTest &&
          initial.test.map((p, i) => (
            <rect key={`t${i}`} x={sx(p.x) - 4} y={sy(p.y) - 4} width="8" height="8" transform={`rotate(45 ${sx(p.x)} ${sy(p.y)})`} fill="#fff" stroke="#737373" strokeWidth="1.5" />
          ))}
        {train.map((p, i) => (
          <circle
            key={i}
            cx={sx(p.x)}
            cy={sy(p.y)}
            r="7"
            fill="#171717"
            stroke="#fff"
            strokeWidth="2"
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.stopPropagation();
              (e.target as Element).setPointerCapture?.(e.pointerId);
              drag.current = i;
            }}
          />
        ))}
      </svg>

      <div className="flex flex-col gap-6">
        <RangeSlider label="Polynomial degree" value={degree} onChange={setDegree} min={1} max={10} step={1} size="sm" color="#2547f4" />
        <p className="-mt-2 text-caption text-ink-3">Drag the dark points, or press empty space to add one. Diamonds are held-out test points the fit never sees</p>
        <div className="flex flex-col gap-4">
          <Switch label="Residuals" checked={residuals} onChange={setResiduals} size="sm" color="#2547f4" />
          <Switch label="Test points" checked={showTest} onChange={setShowTest} size="sm" color="#2547f4" />
        </div>
        <div className="grid grid-cols-3 gap-4 border-t border-line pt-5">
          <Metric label="R² train" value={r2(f, train).toFixed(3)} />
          <Metric label="RMSE train" value={trainErr.toFixed(3)} />
          <Metric label="RMSE test" value={testErr.toFixed(3)} />
        </div>
        <p className="text-caption text-ink-2">{verdict}</p>
      </div>
    </div>
  );
}
