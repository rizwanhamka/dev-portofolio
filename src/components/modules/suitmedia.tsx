"use client";

import { useState } from "react";
import { GlassTabs } from "@/components/liquid-glass";
import { Json } from "@/components/ui/json";
import { Meta } from "@/components/ui/type";
import { cn } from "@/lib/cn";

type SizeOption = "10" | "20" | "50" | "99";
type SortOption = "-published_at" | "published_at";
type PagePreset = "1" | "6" | "99";
export type LabLocale = "en" | "id";

export function SuitmediaBffLab({ locale = "en" }: { locale?: LabLocale }) {
  const isId = locale === "id";
  const [size, setSize] = useState<SizeOption>("10");
  const [sort, setSort] = useState<SortOption>("-published_at");
  const [pagePreset, setPagePreset] = useState<PagePreset>("1");
  const [stripContent, setStripContent] = useState(true);

  const sizeTabs = [
    { value: "10", label: "10" },
    { value: "20", label: "20" },
    { value: "50", label: "50" },
    { value: "99", label: isId ? "99 (tidak valid)" : "99 (invalid)" },
  ];

  const sortTabs = [
    { value: "-published_at", label: isId ? "Terbaru" : "Newest" },
    { value: "published_at", label: isId ? "Terlama" : "Oldest" },
  ];

  const pageTabs = [
    { value: "1", label: isId ? "Hal 1" : "Page 1" },
    { value: "6", label: isId ? "Hal 6" : "Page 6" },
    { value: "99", label: isId ? "Hal 99 (clamp)" : "Page 99 (clamp)" },
  ];

  const isInvalid = size === "99";
  const numericSize = Number(size);
  const requestedPage = Number(pagePreset);
  const lastPage = isInvalid ? 1 : Math.ceil(274 / numericSize);
  const clampedPage = isInvalid ? requestedPage : Math.min(requestedPage, lastPage);
  const wasClamped = !isInvalid && requestedPage > lastPage;
  const from = (clampedPage - 1) * numericSize + 1;
  const to = Math.min(clampedPage * numericSize, 274);

  const payloadKb = isInvalid
    ? "0.3"
    : stripContent
      ? (numericSize * 0.36).toFixed(1)
      : (numericSize * 4.24).toFixed(1);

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
          ...(wasClamped ? { requested_page: requestedPage, clamped: true } : {}),
          from,
          to,
          last_page: lastPage,
          per_page: numericSize,
          total: 274,
          sort,
        },
        data: [
          {
            id: sort === "-published_at" ? 279 : 1,
            slug:
              sort === "-published_at"
                ? "balanced-scorecard-pengertian-manfaat-dan-perspektif"
                : "kenapa-bisnis-anda-perlu-website",
            title:
              sort === "-published_at"
                ? "Balanced Scorecard: Pengertian, Manfaat dan Perspektif"
                : "Kenapa (bisnis) anda perlu website?",
            published_at: sort === "-published_at" ? "2023-07-14 12:00:00" : "2012-12-19 10:00:00",
            ...(stripContent ? {} : { content: "<p>...4.1 KB raw HTML omitted when projected...</p>" }),
          },
        ],
      };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <GlassTabs
            aria-label={isId ? "Jumlah per halaman" : "Page size"}
            value={size}
            onValueChange={(v) => v && setSize(v as SizeOption)}
            options={sizeTabs}
          />
          <GlassTabs
            aria-label={isId ? "Urutan" : "Sort order"}
            value={sort}
            onValueChange={(v) => v && setSort(v as SortOption)}
            options={sortTabs}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <GlassTabs
            aria-label={isId ? "Nomor halaman" : "Page number"}
            value={pagePreset}
            onValueChange={(v) => v && setPagePreset(v as PagePreset)}
            options={pageTabs}
          />
          <GlassTabs
            aria-label={isId ? "Proyeksi payload" : "Payload projection"}
            value={stripContent ? "projected" : "raw"}
            onValueChange={(v) => v && setStripContent(v === "projected")}
            options={[
              { value: "projected", label: isId ? "Proyeksi (-91%)" : "Projected (-91%)" },
              { value: "raw", label: "Raw HTML" },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-sm border border-line bg-wash p-3">
          <Meta>{isId ? "Status HTTP" : "HTTP status"}</Meta>
          <div className={cn("mt-1 font-mono text-title font-semibold tabular", isInvalid ? "text-negative" : "text-positive")}>
            {isInvalid ? "400" : "200"}
          </div>
        </div>
        <div className="rounded-sm border border-line bg-wash p-3">
          <Meta>{isId ? "Total halaman" : "Total pages"}</Meta>
          <div className="mt-1 font-mono text-title font-semibold text-ink tabular">
            {isInvalid ? "—" : lastPage}
          </div>
        </div>
        <div className="rounded-sm border border-line bg-wash p-3">
          <Meta>{isId ? "Ukuran payload" : "Payload size"}</Meta>
          <div className="mt-1 font-mono text-title font-semibold text-accent-ink tabular">
            {payloadKb} KB
          </div>
        </div>
        <div className="rounded-sm border border-line bg-wash p-3">
          <Meta>{isId ? "Kebijakan cache" : "Cache policy"}</Meta>
          <div className="mt-1 font-mono text-caption font-medium text-ink">SWR 60s / 300s</div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-sm border border-line bg-wash p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-meta text-ink-3">
          <span>
            GET /api/ideas?page={requestedPage}&amp;size={size}&amp;sort={sort}
          </span>
          {wasClamped && (
            <span className="rounded-xs bg-accent-soft px-2 py-0.5 text-accent-ink">
              {isId ? `Auto-clamp ke hal ${clampedPage}` : `Auto-clamped to page ${clampedPage}`}
            </span>
          )}
        </div>
        <Json value={responsePayload} />
      </div>
    </div>
  );
}

export function SuitmediaUiLab({ locale = "en" }: { locale?: LabLocale }) {
  const isId = locale === "id";
  const [scrollY, setScrollY] = useState(0);
  const [scrollingUp, setScrollingUp] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const headerState =
    scrollY <= 72
      ? isId
        ? "Solid (#FF6700)"
        : "Solid (#FF6700)"
      : scrollingUp
        ? isId
          ? "Transparan 85% + blur"
          : "Transparent 85% + blur"
        : isId
          ? "Tersembunyi (-100% Y)"
          : "Hidden (-100% Y)";

  // Exact production formula from IdeasBanner.tsx: +0.60y background vs -0.25y text
  const imgOffset = reducedMotion ? 0 : Math.round(scrollY * 0.6);
  const textOffset = reducedMotion ? 0 : -Math.round(scrollY * 0.25);

  // Scaled proportionally for the 220px miniature preview stage
  const previewImgY = Math.round(imgOffset * 0.28);
  const previewTextY = Math.round(textOffset * 0.35);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0 flex-1 select-none">
          <div className="mb-2 flex items-center justify-between">
            <Meta>{isId ? "Simulasi scrollY" : "Simulated scrollY"}</Meta>
            <span className="font-mono text-meta font-medium text-ink tabular">{scrollY} px</span>
          </div>
          <input
            type="range"
            aria-label={isId ? "Posisi scroll" : "Scroll position"}
            min={0}
            max={400}
            step={8}
            value={scrollY}
            onChange={(e) => setScrollY(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-accent"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <GlassTabs
            aria-label={isId ? "Arah scroll" : "Scroll direction"}
            value={scrollingUp ? "up" : "down"}
            onValueChange={(v) => v && setScrollingUp(v === "up")}
            options={[
              { value: "up", label: isId ? "Scroll atas" : "Scroll up" },
              { value: "down", label: isId ? "Scroll bawah" : "Scroll down" },
            ]}
          />
          <GlassTabs
            aria-label="Reduced motion"
            value={reducedMotion ? "reduce" : "full"}
            onValueChange={(v) => v && setReducedMotion(v === "reduce")}
            options={[
              { value: "full", label: isId ? "Parallax aktif" : "Parallax on" },
              { value: "reduce", label: isId ? "Kurangi gerak" : "Reduced motion" },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {/* Live miniature header + slanted parallax preview */}
        <div className="relative h-[220px] overflow-hidden rounded-sm border border-line bg-[#404347] text-white select-none">
          <div
            className="absolute inset-x-0 top-0 z-20 flex h-10 items-center justify-between px-4 text-xs transition-transform duration-200"
            style={{
              backgroundColor: scrollY <= 12 ? "#ff6700" : "rgba(255, 103, 0, 0.85)",
              backdropFilter: scrollY > 12 ? "blur(6px)" : "none",
              transform: scrollY > 72 && !scrollingUp ? "translateY(-100%)" : "translateY(0)",
            }}
          >
            <img
              src="/gallery/suitmedia-logo.webp"
              alt="Suitmedia"
              className="h-4 w-auto brightness-0 invert"
            />
            <span className="border-b-2 border-white pb-0.5 font-medium">Ideas</span>
          </div>

          <div
            className="absolute -top-12 inset-x-0 -bottom-6 transition-transform duration-75"
            style={{ transform: `translate3d(0, ${previewImgY}px, 0)` }}
          >
            <img
              src="/gallery/suitmedia-banner.webp"
              alt=""
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>

          <div
            className="relative z-10 flex h-full flex-col items-center justify-center pt-6 text-center transition-transform duration-75"
            style={{ transform: `translate3d(0, ${previewTextY}px, 0)` }}
          >
            <div className="text-xl font-medium">Ideas</div>
            <div className="text-xs text-white/85">Where all our great things begin</div>
          </div>

          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute bottom-0 left-0 z-10 h-10 w-full" aria-hidden>
            <polygon points="0,100 100,0 100,100" fill="#ffffff" />
          </svg>
        </div>

        {/* Telemetry */}
        <div className="flex flex-col justify-between gap-3 rounded-sm border border-line bg-wash p-4">
          <div>
            <Meta>{isId ? "Status header" : "Header state"}</Meta>
            <div className="mt-1 font-mono text-body font-semibold text-ink">{headerState}</div>
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-line pt-3">
            <div>
              <Meta>{isId ? "Gambar Y" : "Image Y"}</Meta>
              <div className="mt-1 font-mono text-caption font-medium text-accent-ink tabular">
                +{imgOffset}px
              </div>
            </div>
            <div>
              <Meta>{isId ? "Teks Y" : "Text Y"}</Meta>
              <div className="mt-1 font-mono text-caption font-medium text-ink tabular">
                {textOffset}px
              </div>
            </div>
            <div>
              <Meta>{isId ? "Mode gerak" : "Motion"}</Meta>
              <div className="mt-1 font-mono text-caption text-ink">
                {reducedMotion ? "0×" : "translate3d"}
              </div>
            </div>
          </div>
          <div className="border-t border-line pt-3 font-mono text-meta text-ink-3">
            {isId ? "Potongan miring: SVG polygon(0,100 100,0 100,100)" : "Slanted cut: SVG polygon(0,100 100,0 100,100)"}
          </div>
        </div>
      </div>
    </div>
  );
}
