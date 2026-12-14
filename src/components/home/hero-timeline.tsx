"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { timecode } from "@/lib/timecode";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/cn";

/*
 * The hero's moment: Rizwan's work laid out as an edit. Four tracks, eight clips,
 * one playhead. Whatever sits under the playhead plays in the viewer above.
 * Drag the timeline to scrub; it pauses while the pointer is on it.
 */

export type Clip = { id: string; track: number; label: string; short: string; kind: string; href: string };

const TRACKS = ["Motion", "ML & AI", "Full-stack", "Frontend"];
const LOOP_SECONDS = 32;
const FPS = 25;
const INITIAL_T = 0.02;
const INITIAL_TIMECODE = timecode(INITIAL_T * LOOP_SECONDS * FPS);
const INITIAL_PLAYHEAD_STYLE = { left: `${INITIAL_T * 100}%` };

export function HeroTimeline({ clips, previews }: { clips: Clip[]; previews: Record<string, ReactNode> }) {
  const n = clips.length;
  const tRef = useRef(INITIAL_T);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const timecodeRef = useRef<HTMLSpanElement>(null);
  const scrubbing = useRef(false);
  const lastFrameRef = useRef(-1);

  const reduced = useReducedMotion();
  const autoplay = playing && !reduced;

  const syncDom = useCallback(
    (nextT: number) => {
      if (playheadRef.current) {
        playheadRef.current.style.left = `${nextT * 100}%`;
      }
      const frame = Math.floor(nextT * LOOP_SECONDS * FPS);
      if (frame !== lastFrameRef.current) {
        lastFrameRef.current = frame;
        if (timecodeRef.current) {
          timecodeRef.current.textContent = timecode(frame);
        }
      }
      const nextIdx = Math.min(n - 1, Math.floor(nextT * n));
      setCurrentIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    },
    [n],
  );

  // Pause rAF when scrolled out of the viewport
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || !inView) return;
    let raf = 0;
    let last = performance.now();
    // Nobody can see the page while the opening is up: hold the playhead, spend nothing
    const gate = document.querySelector("[data-intro]");
    const tick = (now: number) => {
      // Keeps playing under the pointer; only a drag on the track holds the playhead
      if (!document.hidden && !scrubbing.current && !gate?.isConnected) {
        const dt = Math.min(0.1, (now - last) / 1000);
        tRef.current = (tRef.current + dt / LOOP_SECONDS) % 1;
        syncDom(tRef.current);
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoplay, inView, syncDom]);

  const current = clips[currentIdx];

  const setPosition = (nextT: number) => {
    tRef.current = nextT;
    syncDom(nextT);
    if (trackRef.current) {
      trackRef.current.setAttribute("aria-valuenow", String(Math.round(nextT * 100)));
    }
  };

  const scrub = (clientX: number) => {
    const r = trackRef.current!.getBoundingClientRect();
    setPosition(Math.min(0.999, Math.max(0, (clientX - r.left) / r.width)));
  };

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-lg border border-line bg-page shadow-frame"
    >
      {/* Viewer */}
      <div className="relative bg-wash">
        <div className="relative aspect-[16/10] w-full">
          {clips.map((c) => (
            <div
              key={c.id}
              aria-hidden={c.id !== current.id}
              className={cn(
                "absolute inset-0 p-4 transition-opacity duration-[420ms] ease-out sm:p-6",
                c.id === current.id ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <div className="h-full overflow-hidden rounded-sm shadow-frame ring-1 ring-line">{previews[c.id]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Transport */}
      <div className="flex h-12 items-center gap-3 border-y border-line px-3 sm:px-4">
        <button
          onClick={() => setPlaying(!autoplay)}
          aria-label={autoplay ? "Pause the reel" : "Play the reel"}
          className="grid size-8 place-items-center rounded-xs text-ink-2 transition-colors duration-150 hover:bg-raised hover:text-ink"
        >
          {autoplay ? <Pause size={16} strokeWidth={1.5} /> : <Play size={16} strokeWidth={1.5} />}
        </button>
        <span ref={timecodeRef} className="font-mono text-meta text-ink-2 tabular">
          {INITIAL_TIMECODE}
        </span>
        <span className="min-w-0 truncate text-caption text-ink">
          {current.label}
          <span className="hidden text-ink-3 sm:inline"> · {current.kind}</span>
        </span>
        <Link href={current.href} className="group ml-auto inline-flex shrink-0 items-center gap-1 text-caption font-medium text-ink">
          Open
          <ArrowRight size={14} strokeWidth={1.5} className="text-ink-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink" />
        </Link>
      </div>

      {/* Tracks */}
      <div className="flex">
        <div className="hidden w-28 shrink-0 border-r border-line sm:block">
          {TRACKS.map((name, i) => (
            <div key={name} className="flex h-8 items-center gap-2 border-b border-line px-3 last:border-b-0">
              <span className="font-mono text-[10px] text-ink-3">V{TRACKS.length - i}</span>
              <span className="truncate text-meta text-ink-2">{name}</span>
            </div>
          ))}
        </div>
        <div
          ref={trackRef}
          className="relative flex-1 cursor-ew-resize touch-none select-none"
          onPointerDown={(e) => {
            scrubbing.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scrub(e.clientX);
          }}
          onPointerMove={(e) => scrubbing.current && scrub(e.clientX)}
          onPointerUp={() => (scrubbing.current = false)}
          role="slider"
          aria-label="Reel position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(INITIAL_T * 100)}
          aria-valuetext={`${current.label}, ${INITIAL_TIMECODE}`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setPosition(Math.min(0.999, tRef.current + 1 / n));
            if (e.key === "ArrowLeft") setPosition(Math.max(0, tRef.current - 1 / n));
          }}
        >
          {TRACKS.map((name, row) => (
            <div key={name} className="relative h-8 border-b border-line last:border-b-0">
              {clips.map((c, i) =>
                c.track === row ? (
                  <div
                    key={c.id}
                    className={cn(
                      "absolute top-1 bottom-1 flex items-center overflow-hidden rounded-[4px] px-2 text-[11px] whitespace-nowrap transition-colors duration-200",
                      c.id === current.id ? "bg-ink text-white" : "bg-raised text-ink-2",
                    )}
                    style={{ left: `calc(${(i / n) * 100}% + 1px)`, width: `calc(${100 / n}% - 2px)` }}
                  >
                    {c.short}
                  </div>
                ) : null,
              )}
            </div>
          ))}
          {/* Playhead */}
          <div ref={playheadRef} className="pointer-events-none absolute inset-y-0 w-px bg-accent will-change-[left]" style={INITIAL_PLAYHEAD_STYLE}>
            <span className="absolute -top-px left-1/2 h-2 w-2.5 -translate-x-1/2 rounded-b-[2px] bg-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}
