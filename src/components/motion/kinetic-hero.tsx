"use client";

import { useEffect, useRef } from "react";
import "@fontsource/archivo-black/latin-400.css";
import "@fontsource/silkscreen/latin-400.css";
import { timecode } from "@/lib/timecode";

/**
 * The /motion opening as kinetic type, played live in CSS on a 10 s loop (no video, no animation library).
 * Every letter is its own element with its own pose, so the motion reads as lettering that is alive,
 * not one block sliding:
 *   0.0–2.9 s  MOTION drops letter by letter and lands with a squash, then each letter tips into its own pose;
 *              two of them flip to a pixel face, one turns cobalt, then they squash out
 *   2.9–5.9 s  VFX. / 3D / BUMPERS. spring up in tilted rows; a cobalt ring draws itself, stickers of real work pop in
 *   6.0–9.6 s  "Let's make something move." bounces in and keeps waving; the stickers glide to new places
 * All pieces share one duration and differ only by delay, so the loop never drifts.
 * Paused off screen; with Motion off it holds the last lockup as a still.
 */

const LOOP = 10;

// Deterministic poses (no Math.random: server and client must render the same markup)
const TILT = [-3, 2.5, -2, 3.5, -1.5, 2, -3.5, 1.5, -2.5, 3, -1, 2.5];
const tilt = (i: number, k = 0) => `${TILT[(i * 5 + k) % TILT.length]}deg`;

const MOTION = [
  { c: "M", r: -9, y: 4, s: 1 },
  { c: "O", r: 12, y: -11, s: 1.12 },
  { c: "T", r: -14, y: 9, s: 0.92, px: true },
  { c: "I", r: 8, y: -6, s: 1.08 },
  { c: "O", r: -11, y: 10, s: 0.95, px: true },
  { c: "N", r: 10, y: -4, s: 1.1, blue: true },
];

const LINES = [
  { text: "VFX.", lr: "-3deg", ml: "-14cqw", ring: true },
  { text: "3D", lr: "2.5deg", ml: "12cqw", pill: true },
  { text: "BUMPERS.", lr: "-2deg", ml: "-4cqw" },
];

const LOCKUP = [
  { text: "Let's make", ml: "-9cqw", lr: "-2deg" },
  { text: "something", ml: "7cqw", lr: "1.5deg" },
  { text: "move.", ml: "-4cqw", lr: "-2.5deg" },
];

// Sticker spots. P keeps them inside the frame on narrow screens (half a sticker plus a margin).
const P = "min(40cqw, calc(50cqw - 50px))";
const N = `calc(-1 * ${P})`;
const CARDS = [
  { src: "/motion/bumper26.webp", a: [P, "-30cqh", "7deg"], b: [N, "-27cqh", "-8deg"], sway: "0s" },
  { src: "/motion/bei.webp", a: [N, "6cqh", "-6deg"], b: [P, "-8cqh", "6deg"], sway: "-1.3s" },
  { src: "/motion/unrealocean.webp", a: [N, "30cqh", "6deg"], b: [P, "30cqh", "-5deg"], sway: "-2.1s" },
  { src: "/motion/smbc.webp", a: [P, "24cqh", "-7deg"], b: [N, "29cqh", "7deg"], sway: "-0.7s" },
];

// The timeline strip under the type: one segment per scene, with the playhead running on the loop's own clock
const SEGMENTS = [
  { label: "MOTION", from: 0, to: 29 },
  { label: "VFX · 3D · BUMPERS", from: 29, to: 59.5 },
  { label: "LET'S MAKE IT MOVE", from: 59.5, to: 100 },
];
const DEPTH = [16, -12, 20, -16]; // how far each sticker leans away from the pointer, in px

function Letters({ text, scene, base, step = 0.035, k = 0 }: { text: string; scene: 2 | 3; base: number; step?: number; k?: number }) {
  return (
    <span className="inline-flex whitespace-nowrap">
      {text.split("").map((c, i) => (
        <span
          key={i}
          className={`k-l k-l${scene}`}
          style={{ ["--r" as string]: tilt(i, k), ["--d" as string]: `${base + i * step}s`, ["--i" as string]: i, width: c === " " ? "0.28em" : undefined }}
        >
          {scene === 3 ? (
            <span className="k-wave" style={{ ["--i" as string]: i }}>
              {c}
            </span>
          ) : (
            c
          )}
        </span>
      ))}
    </span>
  );
}

export function KineticHero() {
  const root = useRef<HTMLDivElement>(null);
  const tc = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      el.toggleAttribute("data-paused", !visible);
    });
    io.observe(el);

    // Stickers and type lean a few pixels toward the pointer (mouse only, eased by CSS)
    const lean = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = el.getBoundingClientRect();
      el.style.setProperty("--px", (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--py", (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
    };
    const rest = () => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    el.addEventListener("pointermove", lean);
    el.addEventListener("pointerleave", rest);

    // The REC readout follows the loop's own clock, read from a running animation
    const probe = el.querySelector<HTMLElement>("[data-clock]");
    let raf = 0;
    let last = -1;
    let n = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      // Safety net: if the observer ever misses an event (tab switch, smooth-scroll jump), the layout rect decides
      if (++n % 20 === 0 && !document.hidden) {
        const r = el.getBoundingClientRect();
        const on = r.bottom > 0 && r.top < window.innerHeight;
        if (on !== visible) {
          visible = on;
          el.toggleAttribute("data-paused", !on);
        }
      }
      if (!visible || !probe || !tc.current) return;
      const a = probe.getAnimations()[0];
      const t = a && typeof a.currentTime === "number" ? (a.currentTime / 1000) % LOOP : 0;
      const f = Math.floor(t * 25);
      if (f !== last) {
        tc.current.textContent = timecode(f);
        last = f;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", lean);
      el.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <div ref={root} className="kin relative isolate h-[clamp(520px,78svh,760px)] overflow-hidden" style={{ ["--loop" as string]: `${LOOP}s` }}>
      <span data-clock aria-hidden className="kin-clock" />

      {/* Top chrome */}
      <div className="relative z-20 flex items-start justify-between font-mono text-meta text-ink-3">
        <span>Motion reel · 2020 to 2026</span>
        <span className="inline-flex items-center gap-2">
          <span className="kin-blink size-1.5 rounded-full bg-[#ff3b30]" />
          REC{" "}
          <span ref={tc} className="tabular-nums text-ink-2">
            00:00:00:00
          </span>
        </span>
      </div>

      <div aria-hidden className="kin-display absolute inset-x-0 top-0 bottom-7 grid place-items-center">
        {/* Stickers: pop in with scene 2, glide to new spots for scene 3 */}
        {CARDS.map((c, i) => (
          <span
            key={c.src}
            className="k-card absolute z-0"
            style={{
              ["--ax" as string]: c.a[0],
              ["--ay" as string]: c.a[1],
              ["--ar" as string]: c.a[2],
              ["--bx" as string]: c.b[0],
              ["--by" as string]: c.b[1],
              ["--br" as string]: c.b[2],
              ["--d" as string]: `${i * 0.07}s`,
              ["--z" as string]: DEPTH[i],
            }}
          >
            <span className="k-sway block overflow-hidden rounded-[10px] border-[5px] border-white bg-raised shadow-frame" style={{ animationDelay: c.sway }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt="" className="block aspect-[16/10] w-[max(11cqw,80px)] object-cover" />
            </span>
          </span>
        ))}

        {/* Scene 1: MOTION */}
        <div className="k-s1 col-start-1 row-start-1 z-10 flex leading-[0.85] text-ink">
          {MOTION.map((m, i) => (
            <span
              key={i}
              className="k-l k-l1"
              style={{ ["--r" as string]: `${m.r}deg`, ["--y" as string]: `${m.y}%`, ["--s" as string]: m.s, ["--d" as string]: `${i * 0.06}s` }}
            >
              <span className={`k-g${m.blue ? " k-blue" : ""}${m.px ? " k-hide" : ""}`}>{m.c}</span>
              {m.px && <span className="k-px">{m.c}</span>}
            </span>
          ))}
        </div>

        {/* Scene 2: rows spring up */}
        <div className="k-s2 col-start-1 row-start-1 z-10 flex flex-col items-start text-ink">
          {LINES.map((l, li) => (
            <div key={l.text} className="k-line relative" style={{ marginLeft: l.ml, rotate: l.lr }}>
              {l.pill ? (
                <span className="k-pill inline-block rounded-full bg-accent px-[0.28em] pb-[0.06em] text-white" style={{ ["--d" as string]: `${li * 0.12}s` }}>
                  <Letters text={l.text} scene={2} base={li * 0.12 + 0.06} k={li} />
                </span>
              ) : (
                <Letters text={l.text} scene={2} base={li * 0.12} k={li} />
              )}
              {l.ring && (
                <svg viewBox="0 0 100 44" preserveAspectRatio="none" className="k-ring pointer-events-none absolute -inset-x-[7%] -inset-y-[8%] h-[116%] w-[114%] overflow-visible">
                  <path d="M7,24 C2,8 60,-2 92,9 C102,16 100,34 70,40 C40,46 6,42 5,22" fill="none" stroke="var(--color-accent)" strokeWidth="3.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Scene 3: sentence that keeps waving */}
        <div className="k-s3 col-start-1 row-start-1 z-10 flex flex-col items-start text-ink">
          {LOCKUP.map((l, li) => (
            <div key={l.text} style={{ marginLeft: l.ml, rotate: l.lr }}>
              <Letters text={l.text} scene={3} base={li * 0.16} step={0.03} k={li + 3} />
            </div>
          ))}
        </div>
      </div>

      {/* A cobalt slab sweeps across at each cut, so one scene turns into the next instead of fading */}
      <span aria-hidden className="k-wipe" />

      {/* Timeline: segments light up with their scene while the playhead runs */}
      <div aria-hidden className="k-tl absolute inset-x-0 bottom-0 z-20 h-6 font-mono text-[10px] text-ink-3">
        {SEGMENTS.map((g, i) => (
          <span key={g.label} className="k-seg absolute top-0 bottom-0 flex items-end gap-1.5 pb-1" style={{ left: `${g.from}%`, width: `${g.to - g.from}%`, ["--n" as string]: i }}>
            <span className="k-key">◆</span>
            <span className="truncate">{g.label}</span>
          </span>
        ))}
        <span className="k-head absolute top-0 bottom-0 left-0 w-px bg-ink" />
      </div>
    </div>
  );
}
