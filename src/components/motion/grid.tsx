"use client";

import { useState } from "react";
import type { MotionPiece } from "@/lib/content/motion";
import { MotionTile } from "./tile";
import { cn } from "@/lib/cn";

const KINDS = ["All", "Motion Graphic", "Video", "3D"] as const;
// A rhythm of widths so the grid never reads as a template
const SPANS = ["lg:col-span-8", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-6", "lg:col-span-6"];

/** Every piece, filterable by kind. Tiles open on scroll and drift at two speeds (CSS scroll timelines). */
export function MotionGrid({ pieces }: { pieces: MotionPiece[] }) {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  const shown = kind === "All" ? pieces : pieces.filter((p) => p.category === kind);

  return (
    <>
      <div role="tablist" aria-label="Filter by kind" className="flex flex-wrap gap-2">
        {KINDS.map((k) => {
          const count = k === "All" ? pieces.length : pieces.filter((p) => p.category === k).length;
          if (!count) return null;
          return (
            <button
              key={k}
              role="tab"
              aria-selected={kind === k}
              onClick={() => setKind(k)}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full px-4 text-caption transition-colors duration-150",
                kind === k ? "bg-ink text-white" : "text-ink-2 ring-1 ring-line-strong hover:bg-raised",
              )}
            >
              {k}
              <span className={cn("font-mono text-meta tabular-nums", kind === k ? "text-white/60" : "text-ink-3")}>{count}</span>
            </button>
          );
        })}
      </div>

      <ul key={kind} className="mt-10 grid grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
        {shown.map((m, i) => (
          <li key={m.slug} className={cn(SPANS[i % SPANS.length], i % 2 ? "drift-b" : "drift-a")}>
            <MotionTile piece={m} eager={i < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}
