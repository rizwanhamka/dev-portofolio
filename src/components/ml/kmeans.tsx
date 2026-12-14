"use client";

import { useMemo, useState } from "react";
import { GlassButton } from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { gauss, kmeansStep, rng, type XY } from "@/lib/ml/core";
import { Metric } from "./classifier";

// Unlabelled data with a few natural groups; k-means finds them one step at a time.
function makeData(seed = 9) {
  const r = rng(seed);
  const centres = [
    { x: -0.55, y: 0.45 },
    { x: 0.5, y: 0.55 },
    { x: 0.05, y: -0.5 },
    { x: -0.6, y: -0.35 },
  ];
  return Array.from({ length: 180 }, (_, i) => {
    const c = centres[i % centres.length];
    return { x: c.x + gauss(r) * 0.15, y: c.y + gauss(r) * 0.15 };
  });
}

// Neutral steps of the ramp plus the accent on the first cluster
const TONES = ["#2547f4", "#171717", "#8a8a8f", "#c4c4c8", "#525252", "#a1a1a6"];

const S = 400;
// Rounded so server and browser floating point agree during hydration
const px = (v: number) => Math.round(((v + 1) / 2) * S * 100) / 100;
const py = (v: number) => Math.round(((1 - v) / 2) * S * 100) / 100;

function seedCentroids(k: number, seed: number): XY[] {
  const r = rng(seed);
  return Array.from({ length: k }, () => ({ x: r() * 1.6 - 0.8, y: r() * 1.6 - 0.8 }));
}

export function KMeansPlayground() {
  const points = useMemo(() => makeData(), []);
  const [k, setK] = useState(4);
  const [seed, setSeed] = useState(2);
  const [state, setState] = useState(() => ({ centroids: seedCentroids(4, 2), assign: [] as number[], inertia: 0, iter: 0, converged: false }));

  const reset = (nk = k, ns = seed) => setState({ centroids: seedCentroids(nk, ns), assign: [], inertia: 0, iter: 0, converged: false });
  const step = () =>
    setState((s) => {
      const r = kmeansStep(points, s.centroids);
      return { centroids: r.centroids, assign: r.assign, inertia: r.inertia, iter: s.iter + 1, converged: r.moved < 1e-4 };
    });

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)]">
      <svg viewBox={`0 0 ${S} ${S}`} className="aspect-square w-full rounded-md bg-page ring-1 ring-line" role="img" aria-label={`k-means with ${k} clusters, iteration ${state.iter}`}>
        <line x1={S / 2} x2={S / 2} y1={0} y2={S} stroke="rgba(23,23,23,0.06)" />
        <line y1={S / 2} y2={S / 2} x1={0} x2={S} stroke="rgba(23,23,23,0.06)" />
        {points.map((p, i) => (
          <circle key={i} cx={px(p.x)} cy={py(p.y)} r="3.5" fill={state.assign.length ? TONES[state.assign[i] % TONES.length] : "#c4c4c8"} style={{ transition: "fill 200ms" }} />
        ))}
        {state.centroids.map((c, i) => (
          <g key={i} style={{ transform: `translate(${px(c.x)}px, ${py(c.y)}px)`, transition: "transform 420ms cubic-bezier(0.22,1,0.36,1)" }}>
            <rect x="-8" y="-8" width="16" height="16" rx="2" transform="rotate(45)" fill="#fff" stroke={TONES[i % TONES.length]} strokeWidth="2.5" />
          </g>
        ))}
      </svg>
      <div className="flex flex-col gap-6">
        <RangeSlider
          label="Clusters (k)"
          value={k}
          onChange={(v) => {
            setK(v);
            reset(v, seed);
          }}
          min={2}
          max={6}
          step={1}
          size="sm"
          color="#2547f4"
        />
        <p className="-mt-2 text-caption text-ink-3">Each step assigns every point to its nearest centroid, then moves each centroid to the mean of its points</p>
        <div className="flex gap-2">
          <GlassButton material="tinted" className="bg-accent text-white" onClick={step} disabled={state.converged}>
            {state.converged ? "Converged" : "Step"}
          </GlassButton>
          <GlassButton
            material="tinted"
            className="bg-raised text-ink"
            onClick={() => {
              const ns = seed + 1;
              setSeed(ns);
              reset(k, ns);
            }}
          >
            New start
          </GlassButton>
        </div>
        <div className="grid grid-cols-2 gap-4 border-t border-line pt-5">
          <Metric label="Iteration" value={String(state.iter)} />
          <Metric label="Inertia" value={state.iter ? state.inertia.toFixed(2) : "—"} />
        </div>
      </div>
    </div>
  );
}
