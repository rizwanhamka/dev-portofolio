"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { GlassSlideToConfirm } from "@/components/liquid-glass";
import { SWEEP, pullPage, sweepFrom, sweepPage, type SweepFrom } from "@/components/liquid-glass/glass-sweep";
import { Container } from "@/components/ui/layout";
import { Mark } from "@/components/site/mark";
import { projects } from "@/lib/content/projects";
import { cn } from "@/lib/cn";

/*
 * The opening, after liquidglass.onemorethink.dev: one line, one glass slide.
 *
 * While it is on screen the site loads behind it (fonts, every case-study module, every route),
 * so the work is already there when the visitor slides. Pulling the slide leans the page in
 * towards the thumb; the confirm waits on that loading, then a ring of colour opens from where
 * the slide ended and the portfolio is behind it (the kit's sweepPage, in a cobalt palette).
 * It is the front door: every fresh load of "/" opens on it. Moving around inside the site (back
 * to the home page from a case study) or a link to a section (/#work) goes straight to the work.
 * Reduced motion or no WebGL: the gate simply fades.
 */


const TURN = {
  from: "center" as SweepFrom,
  // Deep, vivid, light, pale: the site's cobalt
  colors: ["#0b1a73", "#2547f4", "#8094ff", "#e4e9ff"] as const,
  // `wave`: a lighter lens than the kit's default (shorter blur kernels, fewer particles); the turn reads the same
  tune: { edge: 30, tones: 0.15, linger: 0.3, sink: 1, beat: 380, wave: { blur: 7, blurAhead: 36, blurBehind: 96, particleCount: 48 } },
};

/** Whether the gate has been passed in this page load. Resets on reload; survives in-app navigation. */
let passed = false;
const noop = () => () => {};
// data-entered is set by the inline script for a /#section link and by finish() after the slide, so the gate stays closed on later visits to "/"
const skipGate = () => passed || window.location.hash.length > 1 || document.documentElement.hasAttribute("data-entered");

/**
 * Caps the pixel ratio the opening's canvases are made at. The kit draws the page into pictures and
 * runs the wave over them at the device's ratio (up to 2x: four times the pixels on a retina screen),
 * which is where the slide's weight is. At 1.25x it reads the same through a 1.7 s turn.
 */
function capPixelRatio(max: number) {
  const own = Object.getOwnPropertyDescriptor(window, "devicePixelRatio");
  const real = () => (own?.get ? Number(own.get.call(window)) : window.devicePixelRatio) || 1;
  if (real() <= max) return () => {};
  Object.defineProperty(window, "devicePixelRatio", { configurable: true, get: () => Math.min(max, real()) });
  return () => {
    if (own) Object.defineProperty(window, "devicePixelRatio", own);
    else delete (window as { devicePixelRatio?: number }).devicePixelRatio;
  };
}

type Task = () => Promise<unknown>;

/** What the slide waits for: the fonts, and the next pages' routes. Small. */
function criticalTasks(prefetch: (href: string) => void): Promise<unknown>[] {
  ["/lab", "/motion", "/system", "/resume"].forEach(prefetch);
  return [document.fonts?.ready ?? Promise.resolve()];
}

/**
 * Everything else a visitor will open (every case-study module and route), one piece at a time in idle
 * moments, so it never competes with the slide or the wave for the main thread. It stops while the
 * slide is held or the wave is playing, and carries on once the portfolio is showing.
 */
function backgroundTasks(prefetch: (href: string) => void): Task[] {
  const mods: Task[] = [
    () => import("@/components/modules/erd"),
    () => import("@/components/modules/api"),
    () => import("@/components/modules/flow"),
    () => import("@/components/modules/pipeline"),
    () => import("@/components/modules/chiffon"),
    () => import("@/components/modules/lsp"),
    () => import("@/components/modules/real"),
    () => import("@/components/modules/motionit"),
    () => import("@/components/modules/cvaudit"),
    () => import("@/components/modules/previews"),
    () => import("@/components/ml/phishing"),
    () => import("@/components/ml/digit"),
    () => import("@/components/ml/regression"),
    () => import("@/components/ml/kmeans"),
  ];
  const routes: Task[] = projects.map((p) => async () => prefetch(`/work/${p.slug}`));
  return [...mods, ...routes];
}

const whenIdle = (cb: () => void) => (typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(cb, { timeout: 1200 }) : window.setTimeout(cb, 120));

export function IntroGate() {
  const router = useRouter();
  const pathname = usePathname();
  const entered = useSyncExternalStore(noop, skipGate, () => false);
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 1 });
  const loading = useRef<Promise<unknown> | null>(null);
  const slide = useRef<HTMLDivElement>(null);
  const holding = useRef(false);
  const sweeping = useRef(false);
  // The gate lives in the layout, so it is part of the very first HTML and is the loading screen of "/".
  // A first visit to any other page counts as having come in: going to "/" later then skips it.
  const open = !entered && !gone && pathname === "/";
  useEffect(() => {
    if (pathname !== "/") document.documentElement.setAttribute("data-entered", "");
  }, [pathname]);

  // Lock the page under the gate, and load behind it
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const uncap = capPixelRatio(1);
    if (!loading.current) {
      const critical = criticalTasks((href) => router.prefetch(href));
      const rest = backgroundTasks((href) => router.prefetch(href));
      const total = critical.length + rest.length;
      let done = 0;
      const tick = () => setProgress({ done: ++done, total });
      critical.forEach((t) => t.finally(tick));
      // The slide waits for the critical part only
      loading.current = Promise.allSettled(critical);

      // The rest in idle time, one at a time. Held while the slide is pulled or the sweep plays, and carried
      // on afterwards: the loop outlives the opening on purpose, so the case studies are warm once it has turned.
      const next = () => {
        const task = rest[0];
        if (!task) return;
        if (holding.current) {
          window.setTimeout(() => whenIdle(next), 300);
          return;
        }
        rest.shift();
        task()
          .catch(() => {})
          .finally(() => {
            tick();
            whenIdle(next);
          });
      };
      window.setTimeout(() => whenIdle(next), 600);
    }
    return () => {
      root.style.overflow = "";
      uncap();
    };
  }, [open, router]);

  // While the thumb is down, or the wave is playing, nothing else loads
  useEffect(() => {
    if (!open) return;
    const el = slide.current;
    if (!el) return;
    const down = () => (holding.current = true);
    const up = () => {
      if (!sweeping.current) holding.current = false;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [open]);

  // The page leans in towards the thumb as it is pulled
  useEffect(() => {
    if (!open) return;
    const pill = slide.current?.querySelector('[role="slider"]');
    if (pill) return pullPage(pill, TURN.from);
  }, [open]);

  const finish = () => {
    sweeping.current = false;
    holding.current = false;
    passed = true;
    document.documentElement.setAttribute("data-entered", "");
    document.documentElement.style.overflow = "";
    window.scrollTo(0, 0);
  };

  async function explore() {
    sweeping.current = true;
    holding.current = true;
    const loaded = loading.current ?? Promise.resolve();
    const pill = slide.current?.querySelector('[role="slider"]');
    if (pill) {
      // Give the page the time it takes to lean in, however soon the loading is done
      const work = Promise.all([loaded, new Promise((r) => window.setTimeout(r, SWEEP.gather))]);
      const played = sweepPage({
        ...sweepFrom(pill, TURN.from),
        under: null,
        colors: TURN.colors,
        tune: TURN.tune,
        work,
        change: () => {
          flushSync(() => setGone(true));
          finish();
        },
      });
      if (played) return work;
    }
    // No sweep (reduced motion, no WebGL or no view transitions): show the check, then fade
    await loaded;
    await new Promise((r) => window.setTimeout(r, 420));
    setFading(true);
    window.setTimeout(() => {
      setGone(true);
      finish();
    }, 420);
  }

  function skip() {
    setGone(true);
    finish();
  }

  if (!open) return null;

  const pct = Math.round((progress.done / progress.total) * 100);

  return (
    <div
      data-intro=""
      role="dialog"
      aria-modal="true"
      aria-label="Rizwan Hamka, portfolio"
      className={cn("fixed inset-0 z-[60] flex flex-col bg-page transition-opacity duration-[420ms] ease-out", fading && "opacity-0")}
    >
      {/* Rails at the content edges, the way the portfolio's column sits */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Container className="relative h-full">
          <span className="absolute inset-y-0 left-0 w-px bg-line" />
          <span className="absolute inset-y-0 right-0 w-px bg-line" />
        </Container>
        <span className="absolute inset-x-0 top-16 h-px bg-line md:top-20" />
      </div>

      {/* Same bar as the site header, so nothing jumps when the gate turns */}
      <Container className="relative flex h-16 items-center justify-between md:h-20">
        <span className="enter flex items-center gap-3 text-[17px] font-medium tracking-[-0.01em] text-ink" style={{ ["--d" as string]: "0.1s" }}>
          <Mark />
          Rizwan Hamka
        </span>
        <span className="enter hidden items-center gap-2 text-caption text-ink-2 md:inline-flex" style={{ ["--d" as string]: "0.2s" }}>
          <span aria-hidden className="size-2 rounded-full bg-positive" />
          Available from January 2027
        </span>
      </Container>

      <div className="relative flex flex-1 flex-col items-center justify-center px-4 pb-16 text-center">
        <h1 className="text-[46px] leading-none font-medium tracking-[-0.035em] text-balance text-ink sm:text-[clamp(56px,8vw,112px)] sm:whitespace-nowrap">
          {/* Padding keeps the entrance blur from being clipped */}
          <span className="enter -m-6 block p-6" style={{ ["--d" as string]: "0.35s" }}>
            Code that moves
          </span>
        </h1>
        <p className="enter mt-6 max-w-[40ch] text-lead text-balance text-ink-2 sm:text-[19px]" style={{ ["--d" as string]: "0.55s", ["--rise" as string]: "12px" }}>
          Web platforms, machine learning and motion design by Ahmad Rizwan Hamka
        </p>

        <div ref={slide} className="enter mt-12 flex w-full justify-center" style={{ ["--d" as string]: "0.75s", ["--rise" as string]: "12px" }}>
          {/* Room for the thumb's shadow: the page leans in around this box, not the track alone */}
          <div data-sweep-keep="" className="-mx-20 -mt-12 -mb-28 box-content w-full max-w-sm rounded-[80px] px-20 pt-12 pb-28">
            <GlassSlideToConfirm size="xl" fill={false} pendingLabel="Opening" successLabel="Opening" onConfirm={explore}>
              Slide to explore
            </GlassSlideToConfirm>
          </div>
        </div>
      </div>

      {/* Loading, told as a timecode bar: the site's signature */}
      <Container className="relative flex h-16 items-center justify-between gap-6">
        <div className="enter flex items-center gap-3" style={{ ["--d" as string]: "0.9s" }} aria-live="polite">
          <span className="w-24 font-mono text-meta text-ink-3 tabular">{pct < 100 ? `Loading ${String(pct).padStart(2, "0")}%` : "Ready"}</span>
          <span aria-hidden className="relative hidden h-px w-32 bg-line-strong sm:block">
            <span className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-200 ease-out" style={{ width: `${pct}%` }} />
          </span>
        </div>
        <button onClick={skip} className="enter text-caption text-ink-3 transition-colors duration-150 hover:text-ink" style={{ ["--d" as string]: "0.9s" }}>
          Skip intro
        </button>
      </Container>
    </div>
  );
}
