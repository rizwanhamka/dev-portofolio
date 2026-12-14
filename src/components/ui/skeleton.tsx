import type { CSSProperties } from "react";
import { Container } from "@/components/ui/layout";
import { cn } from "@/lib/cn";

/*
 * Loading shapes, one per page, drawn with the page's own layout and spacing so nothing jumps when the real
 * page arrives. All of them are light: a pale block with a soft sweep. Nothing dark, so a loading page never
 * looks like it already has content in it.
 */

/** A placeholder block. Size it with className. */
export function Skeleton({ className, style }: { className?: string; style?: CSSProperties }) {
  return <div aria-hidden style={style} className={cn("skel rounded-md", className)} />;
}

function Frame({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div role="status" aria-label={`Loading ${label}`} className={className}>
      {children}
      <span className="sr-only">Loading {label}</span>
    </div>
  );
}

/** The title block most pages open with: eyebrow, a two-line heading, a lead of two lines. */
function Heading({ narrow }: { narrow?: boolean }) {
  return (
    <div className="max-w-[44rem]">
      <Skeleton className="h-3 w-44" />
      <Skeleton className="mt-5 h-10 w-[min(26rem,85%)] md:h-14" />
      {!narrow && <Skeleton className="mt-3 h-10 w-[min(18rem,60%)] md:h-14" />}
      <Skeleton className="mt-6 h-4 w-[min(34rem,95%)]" />
      <Skeleton className="mt-2.5 h-4 w-[min(26rem,75%)]" />
    </div>
  );
}

function SectionHead() {
  return (
    <div className="mb-10 md:mb-14">
      <Skeleton className="h-3 w-32" />
      <Skeleton className="mt-4 h-8 w-[min(30rem,80%)] md:h-10" />
      <Skeleton className="mt-4 h-4 w-[min(32rem,90%)]" />
    </div>
  );
}

/** Home: the hero, then the first row of work. */
export function HomeSkeleton() {
  return (
    <Frame label="home">
      <Container className="pt-8 pb-16 md:pt-16 md:pb-24">
        <Skeleton className="h-3 w-48" />
        <Skeleton className="mt-6 h-14 w-[min(44rem,95%)] md:h-24" />
        <Skeleton className="mt-3 h-14 w-[min(30rem,70%)] md:h-24" />
        <Skeleton className="mt-8 h-4 w-[min(36rem,90%)]" />
        <Skeleton className="mt-2.5 h-4 w-[min(28rem,70%)]" />
        <div className="mt-10 flex gap-3">
          <Skeleton className="h-12 w-36 rounded-full" />
          <Skeleton className="h-12 w-28 rounded-full" />
        </div>
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i}>
              <Skeleton className="h-8 w-20" />
              <Skeleton className="mt-3 h-3 w-32" />
            </div>
          ))}
        </div>
      </Container>
    </Frame>
  );
}

/** /motion: the type stage, the reel with its strip, then the grid of pieces. */
export function MotionSkeleton() {
  return (
    <Frame label="motion">
      <Container className="pt-6 md:pt-10">
        <Skeleton className="h-[min(78svh,640px)] min-h-[340px] w-full rounded-lg" />
        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-56" />
        </div>
      </Container>
      <Container className="mt-24">
        <Skeleton className="h-3 w-36" />
        <Skeleton className="mt-8 aspect-video w-full rounded-lg" />
        <div className="mt-4 grid grid-cols-5 gap-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="aspect-video rounded-md" />
          ))}
        </div>
      </Container>
      <Container className="pt-24">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="mt-4 h-8 w-72" />
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i}>
              <Skeleton className="aspect-video w-full rounded-lg" />
              <Skeleton className="mt-4 h-4 w-3/4" />
              <Skeleton className="mt-2 h-3 w-1/2" />
            </div>
          ))}
        </div>
      </Container>
    </Frame>
  );
}

/** /lab: the title, then a section and its playground panel. */
export function LabSkeleton() {
  return (
    <Frame label="the ML lab">
      <Container className="pt-10 pb-4 md:pt-16">
        <Heading narrow />
      </Container>
      <Container className="py-20 md:py-32">
        <SectionHead />
        <div className="rounded-xl border border-line p-5 md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_320px]">
            <Skeleton className="aspect-square w-full rounded-lg md:aspect-[4/3]" />
            <div className="flex flex-col gap-4">
              <Skeleton className="h-10 w-full rounded-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="mt-auto h-12 w-full rounded-full" />
            </div>
          </div>
        </div>
      </Container>
    </Frame>
  );
}

/** /work/[slug]: the header, the four facts, the stack, the cover, then the story. */
export function CaseSkeleton() {
  return (
    <Frame label="the case study">
      <Container className="pt-10 md:pt-16">
        <Skeleton className="h-3 w-52" />
        <Skeleton className="mt-5 h-10 w-[min(22rem,80%)] md:h-14" />
        <Skeleton className="mt-3 h-10 w-[min(16rem,55%)] md:h-14" />
        <Skeleton className="mt-6 h-4 w-[min(38rem,95%)]" />
        <Skeleton className="mt-2.5 h-4 w-[min(30rem,80%)]" />
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i}>
              <Skeleton className="h-3 w-14" />
              <Skeleton className="mt-3 h-4 w-28" />
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {[72, 88, 64, 96, 80].map((w) => (
            <Skeleton key={w} className="h-7 rounded-full" style={{ width: w }} />
          ))}
        </div>
        <Skeleton className="mt-12 aspect-[16/9] w-full rounded-xl" />
        <div className="mt-16 grid gap-6 md:grid-cols-12">
          <Skeleton className="h-6 w-40 md:col-span-4" />
          <div className="flex flex-col gap-3 md:col-span-8">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[92%]" />
            <Skeleton className="h-4 w-[96%]" />
            <Skeleton className="h-4 w-[60%]" />
          </div>
        </div>
      </Container>
    </Frame>
  );
}

/** /resume: the toolbar and the paper, with its header and a few ruled rows. */
export function ResumeSkeleton() {
  return (
    <Frame label="the résumé">
      <Container className="max-w-[920px] pt-8 pb-24">
        <div className="mb-10 flex items-center justify-between gap-3">
          <Skeleton className="h-4 w-72" />
          <div className="flex gap-2">
            <Skeleton className="h-10 w-24 rounded-full" />
            <Skeleton className="h-10 w-36 rounded-full" />
          </div>
        </div>
        <div className="border-b border-line pb-6">
          <Skeleton className="h-9 w-72" />
          <Skeleton className="mt-3 h-5 w-96 max-w-full" />
          <Skeleton className="mt-4 h-3.5 w-[min(34rem,100%)]" />
        </div>
        {[0, 1, 2].map((s) => (
          <div key={s} className="mt-8">
            <Skeleton className="mb-3 h-3 w-24" />
            {[0, 1, 2].slice(0, s === 0 ? 1 : 3).map((r) => (
              <div key={r} className="grid gap-x-6 gap-y-2 border-t border-line py-3 sm:grid-cols-[140px_minmax(0,1fr)]">
                <Skeleton className="h-3.5 w-24" />
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-56 max-w-full" />
                  <Skeleton className="h-3.5 w-[85%]" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </Container>
    </Frame>
  );
}

/** /system: the title, a row of colour swatches, then type samples. */
export function SystemSkeleton() {
  return (
    <Frame label="the design system">
      <Container className="pt-10 md:pt-16">
        <Heading narrow />
      </Container>
      <Container className="py-20 md:py-28">
        <SectionHead />
        <div className="grid grid-cols-5 gap-3 md:grid-cols-10">
          {Array.from({ length: 10 }, (_, i) => (
            <Skeleton key={i} className="aspect-square rounded-lg" />
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-5">
          <Skeleton className="h-14 w-[min(28rem,80%)]" />
          <Skeleton className="h-8 w-[min(22rem,60%)]" />
          <Skeleton className="h-4 w-[min(30rem,90%)]" />
        </div>
      </Container>
    </Frame>
  );
}
