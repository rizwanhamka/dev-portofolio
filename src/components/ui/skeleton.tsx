import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** A placeholder block with a soft sweep. Size it with className; use `dark` on dark media frames. */
export function Skeleton({ className, dark, style }: { className?: string; dark?: boolean; style?: CSSProperties }) {
  return <div aria-hidden style={style} className={cn(dark ? "skel-dark" : "skel", "rounded-md", className)} />;
}

/** The loading shape of a standard page: a title block, a lead and a row of cards. */
export function PageSkeleton({ cards = 3 }: { cards?: number }) {
  return (
    <div role="status" aria-label="Loading" className="mx-auto w-full max-w-[1248px] px-6 pt-10 pb-24 md:px-8 md:pt-16">
      <Skeleton className="h-3 w-40" />
      <Skeleton className="mt-5 h-12 w-[min(36rem,90%)] md:h-16" />
      <Skeleton className="mt-6 h-4 w-[min(30rem,80%)]" />
      <Skeleton className="mt-3 h-4 w-[min(24rem,60%)]" />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {Array.from({ length: cards }, (_, i) => (
          <div key={i}>
            <Skeleton dark className="aspect-video rounded-lg" />
            <Skeleton className="mt-4 h-4 w-3/4" />
            <Skeleton className="mt-2 h-3 w-1/2" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
