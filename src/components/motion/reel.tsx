"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { MotionPiece } from "@/lib/content/motion";
import { useMotionPref } from "@/lib/motion-pref";
import { cn } from "@/lib/cn";

const HOLD = 7; // seconds per piece before the reel moves on

/**
 * Now playing: one piece large, the rest as a strip. Advances on its own while in view,
 * with the progress drawn as a playhead; stops once someone presses play or switches Motion off.
 */
export function Reel({ pieces }: { pieces: MotionPiece[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const pref = useMotionPref();
  const root = useRef<HTMLDivElement>(null);
  const n = pieces.length;
  const p = pieces[i];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (k: number) => {
    setPlaying(false);
    setI(((k % n) + n) % n);
  };
  const running = inView && !playing && pref === "full";

  return (
    <div ref={root} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="flex flex-col lg:col-span-4">
        <div className="flex items-center justify-between font-mono text-meta text-ink-3">
          <span className="inline-flex items-center gap-2">
            <span className={cn("size-1.5 rounded-full", running || playing ? "bg-accent" : "bg-ink-3")} />
            {playing ? "Playing" : "Now showing"}
          </span>
          <span className="tabular-nums">
            {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
        </div>
        <div key={p.slug} className="animate-rise mt-6">
          <div className="font-mono text-meta text-ink-3">
            {p.category} · {p.year}
          </div>
          <h3 className="mt-2 text-h3 font-[450] tracking-[-0.015em] text-ink">{p.title}</h3>
          <p className="mt-2 text-body text-ink-2">{p.client}</p>
          {p.note && <p className="mt-3 text-caption text-ink-3">{p.note}</p>}
          <p className="mt-4 font-mono text-meta text-ink-3">{p.tools.join(" · ")}</p>
        </div>
        <div className="mt-8 flex items-center gap-2 lg:mt-auto lg:pt-8">
          <button
            onClick={() => setPlaying(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-caption text-white transition-colors duration-150 hover:bg-ink/85"
          >
            <Play size={14} strokeWidth={1.75} /> Watch this one
          </button>
          <button onClick={() => go(i - 1)} aria-label="Previous piece" className="grid size-10 place-items-center rounded-full ring-1 ring-line-strong transition-colors hover:bg-raised">
            <ArrowLeft size={16} strokeWidth={1.5} />
          </button>
          <button onClick={() => go(i + 1)} aria-label="Next piece" className="grid size-10 place-items-center rounded-full ring-1 ring-line-strong transition-colors hover:bg-raised">
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="tilt-in lg:col-span-8">
        <div className="relative aspect-video overflow-hidden rounded-lg bg-[#0f0f10] shadow-frame">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${p.youtube ?? ""}?autoplay=1&rel=0&modestbranding=1`}
              title={p.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button onClick={() => setPlaying(true)} className="group absolute inset-0 block h-full w-full" aria-label={`Play ${p.title}`}>
              {pieces.map((m, k) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={m.slug}
                  src={m.thumb}
                  alt=""
                  loading={k === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className={cn(
                    "reel-frame absolute inset-0 h-full w-full object-cover",
                    k === i ? "opacity-100" : "opacity-0",
                    k === i && running && "reel-frame-on",
                  )}
                  style={{ animationDuration: `${HOLD}s` }}
                />
              ))}
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-14 place-items-center rounded-full bg-white/90 text-ink shadow-float transition-transform duration-150 ease-out group-hover:scale-105">
                  <Play size={20} strokeWidth={1.5} className="translate-x-px" />
                </span>
              </span>
            </button>
          )}
        </div>

        <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {pieces.map((m, k) => (
            <li key={m.slug}>
              <button onClick={() => go(k)} aria-label={`Show ${m.title}`} aria-current={k === i} className="group block w-full text-left">
                <span className={cn("relative block aspect-video overflow-hidden rounded-[6px] bg-raised transition-opacity duration-200", k === i ? "opacity-100" : "opacity-55 group-hover:opacity-100")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </span>
                <span className="relative mt-2 block h-[2px] overflow-hidden rounded-full bg-line">
                  {k === i && (
                    <span
                      key={`${i}-${playing}`}
                      className={cn("reel-progress absolute inset-y-0 left-0 w-full origin-left bg-accent", !running && !playing && "[animation-play-state:paused]", playing && "scale-x-100 [animation:none]")}
                      style={{ animationDuration: `${HOLD}s` }}
                      onAnimationEnd={() => go(i + 1)}
                    />
                  )}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
