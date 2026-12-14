"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
} from "@/components/liquid-glass";
import { timecode } from "@/lib/timecode";
import { cn } from "@/lib/cn";
import { NAV } from "./nav";

/*
 * The dock is the site's playhead. Scrolling scrubs a timeline: the timecode counts
 * frames (one frame per 8px at 25 fps) and the track shows where each section's
 * keyframe sits. It is the one signature detail, so it appears here and in the
 * section eyebrows, nowhere else.
 */

const PX_PER_FRAME = 8;


export function Dock() {
  const pathname = usePathname();
  const [frames, setFrames] = useState(0);
  const [progress, setProgress] = useState(0);
  const [markers, setMarkers] = useState<number[]>([]);
  const raf = useRef(0);

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ys = Array.from(document.querySelectorAll<HTMLElement>("[data-marker]")).map(
        (el) => el.getBoundingClientRect().top + window.scrollY,
      );
      setMarkers(max > 0 ? ys.map((y) => Math.min(1, Math.max(0, y / max))) : []);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setFrames(window.scrollY / PX_PER_FRAME);
        setProgress(max > 0 ? window.scrollY / max : 0);
      });
    };
    measure();
    onScroll();
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf.current);
    };
  }, [pathname]);

  const inCase = pathname.startsWith("/work/");
  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <div data-dock="" className="pointer-events-none fixed print:hidden inset-x-0 bottom-4 z-50 flex justify-center px-4 md:bottom-6">
      <GlassButtonGroup aria-label="Site" material="clear" tint={0.82} size="md" className="pointer-events-auto font-medium text-ink">
        {inCase && (
          <>
            <GlassButtonGroupItem asChild>
              <Link href="/#work" aria-label="All work" className="w-10 px-0">
                <ArrowLeft size={16} strokeWidth={1.5} />
              </Link>
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
          </>
        )}
        {/* As on iOS, a tap on the clock at the edge of the screen takes you back to the top */}
        <GlassButtonGroupText
          role="button"
          tabIndex={0}
          onClick={toTop}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toTop())}
          className="cursor-pointer gap-3 px-3 opacity-100 max-sm:!hidden"
          aria-label={`Scroll position ${timecode(frames)}. Back to top`}
        >
          <span className="w-[86px] font-mono text-meta text-ink-2 tabular">{timecode(frames)}</span>
          <span aria-hidden className="relative h-4 w-24">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink/15" />
            {markers.map((m, i) => (
              <span
                key={i}
                className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] bg-ink/30"
                style={{ left: `${m * 100}%` }}
              />
            ))}
            <span className="absolute inset-y-0 w-px bg-accent" style={{ left: `${progress * 100}%` }}>
              <span className="absolute -top-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent" />
            </span>
          </span>
        </GlassButtonGroupText>
        <GlassButtonGroupSeparator className="max-sm:!hidden" />
        {NAV.map((l) => {
          const active = l.match(pathname);
          return (
            <GlassButtonGroupItem key={l.label} asChild>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn("text-caption", active ? "text-ink" : "text-ink-2", l.href === "/resume" && "max-sm:!hidden")}
              >
                {l.label}
              </Link>
            </GlassButtonGroupItem>
          );
        })}
      </GlassButtonGroup>
    </div>
  );
}
