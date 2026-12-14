"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { GlassActionButton, GlassButton } from "@/components/liquid-glass";
import { Json } from "@/components/ui/json";
import { Rig, REST, type Pose } from "@/components/screens/rig";
import { timecode } from "@/lib/timecode";
import { cn } from "@/lib/cn";

type Joint = keyof Pose;
type Patch = { op: "motion"; name: string; fps: 25; duration: number; tracks: Partial<Record<Joint, [number, number][]>> };

// Joint limits the gate enforces, in degrees (px for hop)
const LIMITS: Record<Joint, [number, number]> = {
  head: [-35, 35],
  torso: [-20, 20],
  upperArmL: [-170, 40],
  foreArmL: [-120, 20],
  upperArmR: [-40, 170],
  foreArmR: [-20, 120],
  hop: [0, 60],
};

const PRESETS = ["Wave hello twice", "Nod, then hop", "Raise both arms and lean", "Spin the head 720°"];

function plan(text: string): Patch | { error: string } {
  const t = text.toLowerCase();
  if (/wave/.test(t))
    return {
      op: "motion",
      name: "wave_hello_x2",
      fps: 25,
      duration: 60,
      tracks: {
        upperArmL: [[0, -10], [10, -140], [50, -140], [60, -10]],
        foreArmL: [[10, -6], [18, -50], [26, 0], [34, -50], [42, 0], [50, -6]],
        head: [[0, 0], [12, -6], [50, -6], [60, 0]],
      },
    };
  if (/nod|hop/.test(t))
    return {
      op: "motion",
      name: "nod_then_hop",
      fps: 25,
      duration: 56,
      tracks: {
        head: [[0, 0], [8, 14], [16, -4], [24, 12], [30, 0]],
        hop: [[30, 0], [38, 34], [46, 0]],
        upperArmL: [[30, -10], [38, -40], [46, -10]],
        upperArmR: [[30, 10], [38, 40], [46, 10]],
      },
    };
  if (/raise|both|lean/.test(t))
    return {
      op: "motion",
      name: "raise_arms_lean",
      fps: 25,
      duration: 50,
      tracks: {
        upperArmL: [[0, -10], [16, -160], [40, -160], [50, -10]],
        upperArmR: [[0, 10], [16, 160], [40, 160], [50, 10]],
        torso: [[10, 0], [24, 8], [36, -8], [46, 0]],
        head: [[10, 0], [24, -10], [36, 10], [46, 0]],
      },
    };
  if (/spin|rotate|720|360/.test(t))
    return { op: "motion", name: "spin_head", fps: 25, duration: 40, tracks: { head: [[0, 0], [40, 720]] } };
  return { error: `The planner found no motion for “${text}”. Try a verb like wave, nod, hop or raise` };
}

function validate(p: Patch) {
  const issues: string[] = [];
  for (const [joint, keys] of Object.entries(p.tracks) as [Joint, [number, number][]][]) {
    const [lo, hi] = LIMITS[joint];
    for (const [f, v] of keys) {
      if (v < lo || v > hi) issues.push(`tracks.${joint}[frame ${f}]: ${v} is outside ${lo}…${hi}`);
      if (f > p.duration) issues.push(`tracks.${joint}: frame ${f} is past duration ${p.duration}`);
    }
  }
  return issues;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function sample(keys: [number, number][] | undefined, frame: number, rest: number) {
  if (!keys?.length) return rest;
  if (frame <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1] = keys[i];
    const [f0, v0] = keys[i - 1];
    if (frame <= f1) return v0 + (v1 - v0) * ease((frame - f0) / Math.max(1, f1 - f0));
  }
  return keys[keys.length - 1][1];
}

export function MotionItEditor() {
  const [text, setText] = useState(PRESETS[0]);
  const [patch, setPatch] = useState<Patch | null>(() => plan(PRESETS[0]) as Patch);
  const [issues, setIssues] = useState<string[] | null>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState("");
  const [frame, setFrame] = useState(0);
  const raf = useRef(0);

  const playing = patch && issues && !issues.length;

  const play = (p: Patch) => {
    cancelAnimationFrame(raf.current);
    const t0 = performance.now();
    const tick = (now: number) => {
      const f = Math.min(p.duration, ((now - t0) / 1000) * p.fps);
      setFrame(f);
      if (f < p.duration) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // Play the first patch once, the first time the stage scrolls into view
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        const first = plan(PRESETS[0]);
        if (!("error" in first)) play(first);
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  async function run() {
    setError("");
    setIssues(null);
    setFrame(0);
    // Planning is a model call in the product; here it is a keyword planner.
    await new Promise((r) => setTimeout(r, 450));
    const p = plan(text);
    if ("error" in p) {
      setPatch(null);
      setError(p.error);
      return;
    }
    setPatch(p);
    await new Promise((r) => setTimeout(r, 250));
    const found = validate(p);
    setIssues(found);
    if (!found.length) play(p);
  }

  const pose: Pose = playing
    ? (Object.fromEntries((Object.keys(REST) as Joint[]).map((j) => [j, sample(patch!.tracks[j], frame, REST[j])])) as Pose)
    : REST;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") document.getElementById("motionit-run")?.click();
            }}
            aria-label="Motion instruction"
            className="h-12 min-w-0 flex-1 rounded-sm bg-raised px-4 text-body text-ink ring-1 ring-line outline-none focus:ring-2 focus:ring-accent"
          />
          <GlassActionButton id="motionit-run" material="tinted" size="lg" className="bg-ink text-white" pendingLabel="Planning" successLabel="Planned" resetAfter={1200} onAction={run}>
            Plan motion
          </GlassActionButton>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button key={p} onClick={() => setText(p)} className={cn("h-8 rounded-xs px-3 text-meta transition-colors duration-150", text === p ? "bg-ink text-white" : "bg-raised text-ink-2 hover:bg-sunken")}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div ref={stageRef} className="overflow-hidden rounded-md ring-1 ring-line">
          <div className="grid-paper relative bg-wash">
            <svg viewBox="-200 -190 400 320" className="mx-auto block h-[300px] w-full" role="img" aria-label={patch ? `Character playing ${patch.name}` : "Character at rest"}>
              <ellipse cx="0" cy="112" rx={80 - pose.hop * 0.6} ry="8" fill="#000" opacity="0.06" />
              <Rig pose={pose} />
            </svg>
            <span className="absolute top-3 left-3 rounded-xs bg-page px-2 py-1 font-mono text-meta text-ink-3 ring-1 ring-line tabular">{timecode(frame)}</span>
            {playing && (
              <div className="absolute top-2 right-2">
                <GlassButton material="tinted" size="sm" className="bg-page text-ink" onClick={() => play(patch!)}>
                  Replay
                </GlassButton>
              </div>
            )}
          </div>
          {/* Timeline */}
          <div className="border-t border-line bg-page">
            {(patch ? (Object.keys(patch.tracks) as Joint[]) : (["upperArmL", "foreArmL", "head"] as Joint[])).map((j) => (
              <div key={j} className="flex h-8 items-center border-b border-line px-3 last:border-b-0">
                <span className="w-24 shrink-0 font-mono text-[11px] text-ink-3">{j}</span>
                <div className="relative h-full flex-1">
                  {patch?.tracks[j]?.map(([f]) => (
                    <span key={f} className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] bg-ink" style={{ left: `${(f / patch.duration) * 100}%` }} />
                  ))}
                  {patch && <span className="absolute inset-y-0 w-px bg-accent" style={{ left: `${(frame / patch.duration) * 100}%` }} />}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <div>
            <div className="mb-2 text-caption text-ink-2">MotionPatch</div>
            <div className="max-h-[240px] overflow-auto rounded-sm bg-wash p-4 ring-1 ring-line">
              {patch ? <Json value={patch} /> : <span className="code text-ink-3">{error || "Plan a motion to see the patch the agent writes"}</span>}
            </div>
          </div>
          <div>
            <div className="mb-2 text-caption text-ink-2">Gate</div>
            <ul className="flex flex-col">
              {[
                { label: "Schema shape (Zod)", ok: patch ? true : null },
                { label: "Joint limits", ok: issues ? issues.length === 0 : null },
                { label: "Keys inside duration", ok: issues ? !issues.some((i) => i.includes("past duration")) : null },
              ].map((c) => (
                <li key={c.label} className="flex h-9 items-center gap-3 border-t border-line text-caption first:border-t-0">
                  {c.ok === null ? <span className="size-4 rounded-full ring-1 ring-line-strong" /> : c.ok ? <Check size={16} className="text-positive" /> : <X size={16} className="text-negative" />}
                  <span className={c.ok === null ? "text-ink-3" : "text-ink"}>{c.label}</span>
                </li>
              ))}
            </ul>
            {issues && issues.length > 0 && (
              <p className="mt-3 rounded-sm bg-negative-soft p-3 font-mono text-[11px] leading-5 text-negative">
                Rejected, the timeline is unchanged
                <br />
                {issues[0]}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
