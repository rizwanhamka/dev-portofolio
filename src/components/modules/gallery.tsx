"use client";

import Image from "next/image";
import { useState } from "react";
import { GlassTabs } from "@/components/liquid-glass";
import { BrowserFrame } from "@/components/ui/frame";
import type { Shot } from "@/lib/content/projects";
import { cn } from "@/lib/cn";

/** Real screenshots of a project, one at a time, with tabs when there is more than one. */
export function Gallery({ shots }: { shots: Shot[] }) {
  const [i, setI] = useState(0);
  const portraits = shots.filter((s) => s.frame === "portrait");
  const wides = shots.filter((s) => s.frame !== "portrait");
  const shot = wides[Math.min(i, wides.length - 1)];

  return (
    <div className={cn("grid grid-cols-1 gap-6", portraits.length && wides.length ? "lg:grid-cols-[minmax(0,1fr)_280px]" : "")}>
      {wides.length > 0 && (
        <div className="flex min-w-0 flex-col gap-5">
          {wides.length > 1 && (
            <div className="self-start">
              <GlassTabs aria-label="Screen" value={String(i)} onValueChange={(v) => v && setI(Number(v))} options={wides.map((s, k) => ({ value: String(k), label: s.label }))} />
            </div>
          )}
          <div className="mx-auto w-full max-w-[920px]">
            {shot.frame === "plain" ? (
              <div className="overflow-hidden rounded-md shadow-frame ring-1 ring-line">
                <Image quality={90} src={shot.src} alt={shot.label} width={1600} height={1000} className="h-auto w-full" sizes="(min-width: 1024px) 920px, 100vw" />
              </div>
            ) : (
              <BrowserFrame url={shot.url ?? shot.label}>
                <Image quality={90} src={shot.src} alt={shot.label} width={1600} height={1000} className="h-auto w-full" sizes="(min-width: 1024px) 920px, 100vw" />
              </BrowserFrame>
            )}
          </div>
        </div>
      )}
      {portraits.map((p) => (
        <figure key={p.src} className={cn("mx-auto w-full", wides.length ? "max-w-[280px] self-end" : "max-w-[480px]")}>
          <div className="overflow-hidden rounded-lg shadow-frame ring-1 ring-line">
            <Image quality={90} src={p.src} alt={p.label} width={1080} height={1080} className="h-auto w-full" sizes="480px" />
          </div>
          <figcaption className="mt-2 text-center font-mono text-meta text-ink-3">{p.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
