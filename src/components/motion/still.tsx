import type { MotionPiece } from "@/lib/content/motion";

/** A motion piece as a still: its thumbnail with the title on a timecode strip. Used where a player would be too heavy. */
export function MotionStill({ piece, label }: { piece: MotionPiece; label?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0f0f10]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={piece.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
      {label && (
        <div className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-3 bg-gradient-to-t from-black/60 to-transparent px-4 pt-8 pb-3 text-white">
          <span className="text-caption">{piece.title}</span>
          <span className="font-mono text-meta opacity-70">{piece.client}</span>
        </div>
      )}
    </div>
  );
}
