"use client";

import { useEffect, useRef, useState } from "react";

/** "97.65%" counts up to itself the first time it scrolls into view. The server renders the final value, so nothing flashes. */
export function CountUp({ value, ms = 1100 }: { value: string; ms?: number }) {
  const m = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el) return;
    const full = document.documentElement.dataset.motion !== "calm" && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = el.getBoundingClientRect();
    if (!full || (r.top < innerHeight && r.bottom > 0)) return; // already on screen, or motion is off: show the value
    const target = parseFloat(m[1]);
    const dec = (m[1].split(".")[1] ?? "").length;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / ms);
        setN(Number((target * (1 - Math.pow(1 - k, 4))).toFixed(dec)));
        if (k < 1) raf = requestAnimationFrame(tick);
        else setN(null);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => (io.disconnect(), cancelAnimationFrame(raf));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m) return <>{value}</>;
  const dec = (m[1].split(".")[1] ?? "").length;
  return (
    <span ref={ref}>
      {n === null ? m[1] : n.toFixed(dec)}
      {m[2]}
    </span>
  );
}
