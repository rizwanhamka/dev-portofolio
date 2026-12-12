"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { MotionPiece } from "@/lib/content/motion";
import { cn } from "@/lib/cn";

/**
 * One piece of motion: its thumbnail first, the YouTube player only after a press,
 * so the grid stays light until someone wants to watch.
 */
export function MotionTile({ piece, className, compact }: { piece: MotionPiece; className?: string; compact?: boolean }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={cn("group", className)}>
      <div className="relative aspect-video overflow-hidden rounded-lg bg-[#0f0f10]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${piece.youtube}?autoplay=1&rel=0&modestbranding=1`}
            title={piece.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button onClick={() => setPlaying(true)} className="absolute inset-0 block h-full w-full" aria-label={`Play ${piece.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={piece.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[420ms] ease-out group-hover:scale-[1.02]" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-12 place-items-center rounded-full bg-white/90 text-ink shadow-float transition-transform duration-150 ease-out group-hover:scale-105">
                <Play size={18} strokeWidth={1.5} className="translate-x-px" />
              </span>
            </span>
            <span className="absolute top-3 left-3 rounded-[4px] bg-black/55 px-1.5 py-0.5 font-mono text-[11px] text-white/85">{piece.category}</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3">
        <div className="flex items-baseline justify-between gap-3">
          <span className={cn("text-ink", compact ? "text-caption" : "text-body")}>{piece.title}</span>
          <span className="shrink-0 font-mono text-meta text-ink-3">{piece.year}</span>
        </div>
        {!compact && (
          <>
            <div className="mt-0.5 text-caption text-ink-2">{piece.client}</div>
            <div className="mt-1 font-mono text-meta text-ink-3">{piece.tools.join(", ")}</div>
          </>
        )}
      </figcaption>
    </figure>
  );
}
