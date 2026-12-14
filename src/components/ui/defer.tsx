"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Skeleton } from "./skeleton";

/**
 * Mounts its children only when they are about to scroll into view, and shows a skeleton of the same height until then.
 * Heavy canvases (the ML playgrounds) stay out of the first load, so the page paints and scrolls without them.
 */
export function Defer({ children, height = 480, margin = 500 }: { children: ReactNode; height?: number; margin?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || on) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: `${margin}px 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [on, margin]);

  return <div ref={ref}>{on ? children : <Skeleton className="w-full" style={{ height }} />}</div>;
}
