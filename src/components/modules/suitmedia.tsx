"use client";

import { useState } from "react";
import { GlassButton, GlassTabs } from "@/components/liquid-glass";
import { Json } from "@/components/ui/json";
import { Meta } from "@/components/ui/type";
import { cn } from "@/lib/cn";

type SizeOption = "10" | "20" | "50" | "99";
type SortOption = "-published_at" | "published_at";

const SIZE_TABS = [
  { value: "10", label: "10" },
  { value: "20", label: "20" },
  { value: "50", label: "50" },
  { value: "99", label: "99 (invalid)" },
];

const SORT_TABS = [
  { value: "-published_at", label: "Newest" },
  { value: "published_at", label: "Oldest" },
];

export function SuitmediaBffLab() {
  const [size, setSize] = useState<SizeOption>("10");
  const [sort, setSort] = useState<SortOption>("-published_at");
  const [page, setPage] = useState<number>(1);
  const [stripContent, setStripContent] = useState(true);

  const isInvalid = size === "99";
  const numericSize = Number(size);
  const lastPage = isInvalid ? 1 : Math.ceil(274 / numericSize);
  const clampedPage = isInvalid ? page : Math.min(page, lastPage);
  const from = (clampedPage - 1) * numericSize + 1;
  const to = Math.min(clampedPage * numericSize, 274);

  const payloadKb = isInvalid ? 0.3 : stripContent ? (numericSize * 0.36).toFixed(1) : (numericSize * 4.24).toFixed(1);

  const responsePayload = isInvalid
    ? {
        status: 400,
        error: "Invalid query parameters",
        details: [{ field: "size", message: "size must be one of 10, 20, or 50" }],
      }
    : {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
          "X-Content-Type-Options": "nosniff",
          "X-RateLimit-Remaining": "89",
        },
        meta: {
          current_page: clampedPage,
          from,
          to,
          last_page: lastPage,
          per_page: numericSize,
          total: 274,
          sort,
        },
        data: [
          {
            id: 279,
            slug: "balanced-scorecard-pengertian-manfaat-dan-perspektif",
            title: sort === "-published_at" ? "Balanced Scorecard: Pengertian, Manfaat dan Perspektif" : "Kenapa (bisnis) anda perlu website?",
            published_at: sort === "-published_at" ? "2023-07-14 12:00:00" : "2012-12-19 10:00:00",
            ...(stripContent ? {} : { content: "<p>...4.1 KB raw HTML omitted when projected...</p>" }),
          },
        ],
      };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <GlassTabs aria-label="Page size" value={size} onValueChange={(v) => v && setSize(v as SizeOption)} options={SIZE_TABS} />
          <GlassTabs aria-label="Sort order" value={sort} onValueChange={(v) => v && setSort(v as SortOption)} options={SORT_TABS} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <GlassButton
            onClick={() => setPage((p) => (p === 1 ? 6 : p === 6 ? 99 : 1))}
            size="sm"
          >
            Page: {page} {page > lastPage && !isInvalid ? `(clamped to ${clampedPage})` : ""}
          </GlassButton>
          <GlassTabs
            aria-label="Payload projection"
            value={stripContent ? "projected" : "raw"}
            onValueChange={(v) => v && setStripContent(v === "projected")}
            options={[
              { value: "projected", label: "Projected" },
              { value: "raw", label: "Raw HTML" },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-sm border border-line bg-wash p-3">
          <Meta>HTTP status</Meta>
          <div className={cn("mt-1 font-mono text-title font-medium tabular", isInvalid ? "text-negative" : "text-positive")}>
            {isInvalid ? "400" : "200"}
          </div>
        </div>
        <div className="rounded-sm border border-line bg-wash p-3">
          <Meta>Total pages</Meta>
          <div className="mt-1 font-mono text-title font-medium text-ink tabular">{isInvalid ? "—" : lastPage}</div>
        </div>
        <div className="rounded-sm border border-line bg-wash p-3">
          <Meta>Payload size</Meta>
          <div className="mt-1 font-mono text-title font-medium text-accent-ink tabular">{payloadKb} KB</div>
        </div>
        <div className="rounded-sm border border-line bg-wash p-3">
          <Meta>Cache policy</Meta>
          <div className="mt-1 font-mono text-caption font-medium text-ink">SWR 60s / 300s</div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-sm border border-line bg-wash p-4">
        <div className="mb-2 font-mono text-meta text-ink-3">
          GET /api/ideas?page={page}&amp;size={size}&amp;sort={sort}
        </div>
        <Json value={responsePayload} />
      </div>
    </div>
  );
}

export function SuitmediaUiLab() {
  const [scrollY, setScrollY] = useState(0);
  const [scrollingUp, setScrollingUp] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const headerState =
    scrollY <= 72 ? "Solid" : scrollingUp ? "Transparent 85% + blur" : "Hidden (-100% Y)";

  const imgOffset = reducedMotion ? 0 : Math.round(scrollY * 0.28);
  const textOffset = reducedMotion ? 0 : Math.round(scrollY * 0.14);
  const textOpacity = reducedMotion ? 1 : Number(Math.max(0.15, 1 - scrollY / 400).toFixed(2));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-[240px] flex-1">
          <div className="mb-2 flex items-center justify-between">
            <Meta>Simulated scrollY</Meta>
            <span className="font-mono text-meta text-ink tabular">{scrollY} px</span>
          </div>
          <input
            type="range"
            aria-label="Scroll position"
            min={0}
            max={400}
            step={8}
            value={scrollY}
            onChange={(e) => setScrollY(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer accent-accent"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <GlassTabs
            aria-label="Scroll direction"
            value={scrollingUp ? "up" : "down"}
            onValueChange={(v) => v && setScrollingUp(v === "up")}
            options={[
              { value: "up", label: "Scroll up" },
              { value: "down", label: "Scroll down" },
            ]}
          />
          <GlassTabs
            aria-label="Reduced motion"
            value={reducedMotion ? "reduce" : "full"}
            onValueChange={(v) => v && setReducedMotion(v === "reduce")}
            options={[
              { value: "full", label: "Parallax on" },
              { value: "reduce", label: "Reduced motion" },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        {/* Live miniature header + slanted parallax preview */}
        <div className="relative h-[220px] overflow-hidden rounded-sm border border-line bg-[#2b2e33] text-white">
          <div
            className="absolute inset-x-0 top-0 z-20 flex h-10 items-center justify-between px-4 text-xs transition-transform duration-200"
            style={{
              backgroundColor: scrollY <= 12 ? "#ff6700" : "rgba(255, 103, 0, 0.85)",
              backdropFilter: scrollY > 12 ? "blur(6px)" : "none",
              transform: scrollY > 72 && !scrollingUp ? "translateY(-100%)" : "translateY(0)",
            }}
          >
            <span className="font-semibold">suitmedia</span>
            <span className="border-b-2 border-white pb-0.5 font-medium">Ideas</span>
          </div>

          <div
            className="absolute -top-10 inset-x-0 bottom-0"
            style={{ transform: `translate3d(0, ${imgOffset}px, 0)` }}
          >
            <img
              src="/gallery/suitmedia-banner.webp"
              alt=""
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          <div
            className="relative z-10 flex h-full flex-col items-center justify-center pt-6 text-center"
            style={{ transform: `translate3d(0, ${textOffset}px, 0)`, opacity: textOpacity }}
          >
            <div className="text-xl font-medium">Ideas</div>
            <div className="text-xs text-white/80">Where all our great things begin</div>
          </div>

          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute bottom-0 left-0 z-10 h-10 w-full" aria-hidden>
            <polygon points="0,100 100,0 100,100" fill="#ffffff" />
          </svg>
        </div>

        {/* Telemetry */}
        <div className="flex flex-col justify-between gap-3 rounded-sm border border-line bg-wash p-4">
          <div>
            <Meta>Header state</Meta>
            <div className="mt-1 font-mono text-body font-medium text-ink">{headerState}</div>
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-line pt-3">
            <div>
              <Meta>Image Y</Meta>
              <div className="mt-1 font-mono text-caption text-accent-ink tabular">+{imgOffset}px</div>
            </div>
            <div>
              <Meta>Text Y</Meta>
              <div className="mt-1 font-mono text-caption text-ink tabular">+{textOffset}px</div>
            </div>
            <div>
              <Meta>Opacity</Meta>
              <div className="mt-1 font-mono text-caption text-ink tabular">{textOpacity}</div>
            </div>
          </div>
          <div className="border-t border-line pt-3 font-mono text-meta text-ink-3">
            Slanted cut: SVG polygon(0,100 100,0 100,100)
          </div>
        </div>
      </div>
    </div>
  );
}
