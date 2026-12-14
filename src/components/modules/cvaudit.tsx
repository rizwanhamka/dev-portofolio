"use client";

import { useMemo, useState } from "react";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { gauss, rng } from "@/lib/ml/core";
import { timecode } from "@/lib/timecode";
import { cn } from "@/lib/cn";

// Per-frame metrics from the audit engine on a 120-frame render (sample values).
const N = 120;
const THRESH = { jitter: 1.6, seam: 2.0, bleed: 0.06, volume: 0.08 };

function makeRun() {
  const r = rng(21);
  return Array.from({ length: N }, (_, f) => {
    const burst = (f > 41 && f < 47) || (f > 88 && f < 92);
    return {
      jitter: Math.max(0.1, 0.55 + Math.sin(f / 7) * 0.18 + gauss(r) * 0.12 + (burst ? 1.6 + r() * 0.7 : 0)),
      seam: Math.max(0, 0.7 + gauss(r) * 0.25 + (f > 60 && f < 63 ? 2 : 0)),
      bleed: Math.max(0, 0.018 + gauss(r) * 0.006),
      volume: Math.abs(0.02 + gauss(r) * 0.015),
    };
  });
}

export function CvAudit() {
  const run = useMemo(() => makeRun(), []);
  const [frame, setFrame] = useState(44);
  const W = 640;
  const H = 160;
  const max = 3.2;
  const x = (f: number) => Math.round((f / (N - 1)) * W * 100) / 100;
  const y = (v: number) => Math.round((H - (Math.min(v, max) / max) * H) * 100) / 100;
  const flagged = run.map((m, f) => (m.jitter > THRESH.jitter ? f : -1)).filter((f) => f >= 0);
  const m = run[frame];

  const checks = [
    { label: "Temporal jitter", value: `${m.jitter.toFixed(2)} px`, bad: m.jitter > THRESH.jitter, limit: `≤ ${THRESH.jitter} px` },
    { label: "Seams at joints", value: `${m.seam.toFixed(2)} px`, bad: m.seam > THRESH.seam, limit: `≤ ${THRESH.seam} px` },
    { label: "Facial colour bleed", value: `${(m.bleed * 100).toFixed(1)}%`, bad: m.bleed > THRESH.bleed, limit: `≤ ${THRESH.bleed * 100}%` },
    { label: "Volume drift", value: `${(m.volume * 100).toFixed(1)}%`, bad: m.volume > THRESH.volume, limit: `≤ ${THRESH.volume * 100}%` },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-4">
        <svg viewBox={`0 0 ${W} ${H + 18}`} className="w-full" role="img" aria-label={`Jitter per frame, ${flagged.length} frames flagged`}>
          {[1, 2, 3].map((v) => (
            <line key={v} x1="0" x2={W} y1={y(v)} y2={y(v)} stroke="rgba(23,23,23,0.06)" />
          ))}
          <line x1="0" x2={W} y1={y(THRESH.jitter)} y2={y(THRESH.jitter)} stroke="#dc2626" strokeOpacity="0.5" strokeDasharray="4 4" />
          <text x={W} y={y(THRESH.jitter) - 5} textAnchor="end" className="fill-negative font-mono text-[10px]">
            threshold {THRESH.jitter} px
          </text>
          <polyline points={run.map((p, f) => `${x(f)},${y(p.jitter)}`).join(" ")} fill="none" stroke="#171717" strokeWidth="1.5" strokeLinejoin="round" />
          {flagged.map((f) => (
            <circle key={f} cx={x(f)} cy={y(run[f].jitter)} r="3" fill="#dc2626" />
          ))}
          <line x1={x(frame)} x2={x(frame)} y1="0" y2={H} stroke="#2547f4" strokeWidth="1.5" />
          {[0, 25, 50, 75, 100].map((f) => (
            <text key={f} x={x(f)} y={H + 14} className="fill-ink-3 font-mono text-[10px]">
              {f}f
            </text>
          ))}
        </svg>
        <RangeSlider label="Frame" value={frame} onChange={setFrame} min={0} max={N - 1} step={1} size="sm" color="#2547f4" />
      </div>
      <div className="flex flex-col">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="font-mono text-caption text-ink tabular">{timecode(frame)}</span>
          <span className="text-meta text-ink-3">{flagged.length} of {N} frames flagged</span>
        </div>
        {checks.map((c) => (
          <div key={c.label} className="flex h-11 items-center gap-3 border-t border-line text-caption">
            <span className={cn("size-2 rounded-full", c.bad ? "bg-negative" : "bg-positive")} />
            <span className="flex-1 text-ink">{c.label}</span>
            <span className="font-mono text-meta text-ink-3">{c.limit}</span>
            <span className={cn("w-16 text-right font-mono text-meta tabular", c.bad ? "text-negative" : "text-ink-2")}>{c.value}</span>
          </div>
        ))}
        <p className="mt-4 text-caption text-ink-3">Flagged frames are re-planned before export, so the jitter never reaches After Effects</p>
      </div>
    </div>
  );
}
