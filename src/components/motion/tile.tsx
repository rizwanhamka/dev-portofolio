"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import type { MotionPiece } from "@/lib/content/motion";
import { cn } from "@/lib/cn";

/**
 * One piece of motion: its thumbnail first, the YouTube player only after a press,
 * so the grid stays light until someone wants to watch.
 */
export function MotionTile({ piece, className, compact, eager }: { piece: MotionPiece; className?: string; compact?: boolean; eager?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  // A small 3D lean toward the pointer (mouse only); CSS turns it off for Motion off and reduced motion
  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !frame.current) return;
    const b = frame.current.getBoundingClientRect();
    frame.current.style.setProperty("--mx", (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
    frame.current.style.setProperty("--my", (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
  };
  const rest = () => {
    frame.current?.style.setProperty("--mx", "0");
    frame.current?.style.setProperty("--my", "0");
  };

  return (
    <figure className={cn("group", className)}>
      <div ref={frame} onPointerMove={lean} onPointerLeave={rest} className="tile-lean reveal-media relative aspect-video overflow-hidden rounded-lg skel">
        {playing && piece.youtube ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${piece.youtube}?autoplay=1&rel=0&modestbranding=1`}
            title={piece.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <Wrapper piece={piece} onPlay={() => setPlaying(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={piece.thumb} alt="" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" className="tile-img h-full w-full object-cover" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-12 place-items-center rounded-full bg-white/90 text-ink shadow-float transition-transform duration-150 ease-out group-hover:scale-105">
                {piece.youtube ? <Play size={18} strokeWidth={1.5} className="translate-x-px" /> : <ArrowUpRight size={18} strokeWidth={1.5} />}
              </span>
            </span>
            <span className="absolute top-3 left-3 rounded-[4px] bg-black/55 px-1.5 py-0.5 font-mono text-[11px] text-white/85">{piece.category}</span>
          </Wrapper>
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

/** A press plays in place when the piece is on YouTube; otherwise it opens where the piece lives. */
function Wrapper({ piece, onPlay, children }: { piece: MotionPiece; onPlay: () => void; children: React.ReactNode }) {
  const cls = "press absolute inset-0 block h-full w-full";
  if (piece.youtube) {
    return (
      <button onClick={onPlay} className={cls} aria-label={`Play ${piece.title}`}>
        {children}
      </button>
    );
  }
  return (
    <a href={piece.link} target="_blank" rel="noreferrer" className={cls} aria-label={`Open ${piece.title}`}>
      {children}
    </a>
  );
}
