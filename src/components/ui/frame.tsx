"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Renders children at a fixed design size and scales them to the width available,
 * so one screen mock reads the same as a card cover and as a case-study hero.
 */
export function ScaledScreen({
  width = 1280,
  height = 800,
  children,
  className,
  interactive = false,
}: {
  width?: number;
  height?: number;
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / width);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={cn("relative w-full overflow-hidden", className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        aria-hidden={!interactive}
        inert={!interactive ? true : undefined}
        className="absolute top-0 left-0 origin-top-left"
        style={{ width, height, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}

/** Browser window around a screen. Grey controls, a quiet address pill. */
export function BrowserFrame({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-line bg-page shadow-frame", className)}>
      <div className="flex h-10 items-center gap-3 border-b border-line bg-wash px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-sunken" />
          <span className="size-2.5 rounded-full bg-sunken" />
          <span className="size-2.5 rounded-full bg-sunken" />
        </div>
        <div className="mx-auto flex h-6 w-full max-w-80 items-center justify-center rounded-xs bg-page px-3 font-mono text-meta text-ink-3 ring-1 ring-line">
          {url}
        </div>
        <div className="w-[42px]" aria-hidden />
      </div>
      {children}
    </div>
  );
}
