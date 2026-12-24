"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Caption, Meta } from "@/components/ui/type";
import type { StackMapData } from "@/lib/stack-map";

const TRACKS = [
  ["all", "All"],
  ["frontend", "Frontend"],
  ["fullstack", "Full-stack"],
  ["ml", "ML & AI"],
] as const;
const TRACK_TAG: Record<string, string> = { frontend: "FE", fullstack: "FS", ml: "ML", motion: "MO" };
const TRACK_NAME: Record<string, string> = { frontend: "Frontend", fullstack: "Full-stack", ml: "ML & AI", motion: "Motion" };

/** Which tools each project shares with the others, drawn as a heatmap. Hover a cell, row or column to read it. */
export function StackMap({ data }: { data: StackMapData }) {
  const { columns, rows, similarity } = data;
  const [row, setRow] = useState<number | null>(null);
  const [col, setCol] = useState<number | null>(null);
  const [track, setTrack] = useState<string>("all");
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const inTrack = (i: number) => track === "all" || rows[i].track === track;
  const visible = (i: number) => inTrack(i);
  const rowHot = (i: number) => (row === null && col === null) || row === i || (col !== null && rows[i].cells[col] && row === null);
  const maxCount = Math.max(...columns.map((c) => c.count));

  // What the caption under the grid says
  let info: React.ReactNode;
  if (row !== null) {
    const near = rows
      .map((r, j) => ({ r, s: similarity[row][j], j }))
      .filter((x) => x.j !== row && x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 3);
    info = (
      <>
        <span className="text-ink">{rows[row].title}</span> · {TRACK_NAME[rows[row].track]} · {rows[row].year} · {rows[row].count} of {columns.length} tool families.{" "}
        {near.length ? (
          <>
            Closest stacks: {near.map((n) => `${n.r.title} (${Math.round(n.s * 100)}% overlap)`).join(", ")}.
          </>
        ) : (
          "Shares no tool family with another project."
        )}
      </>
    );
  } else if (col !== null) {
    const used = rows.filter((r) => r.cells[col]);
    info = (
      <>
        <span className="text-ink">{columns[col].name}</span> appears in {used.length} of {rows.length} projects: {used.map((r) => r.title).join(", ")}.
      </>
    );
  } else {
    const top = [...columns].sort((a, b) => b.count - a.count)[0];
    info = (
      <>
        {rows.length} projects across {columns.length} tool families. The most reused is <span className="text-ink">{top.name}</span>, in {top.count} projects. Hover a cell, a row or a
        column.
      </>
    );
  }

  return (
    <div ref={ref} className="mt-20 border-t border-line pt-10" data-on={on || undefined}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Meta>Stack map</Meta>
          <p className="mt-2 max-w-[34rem] text-body text-ink-2">Every project against the tools it uses, read straight from the case studies. A filled cell means the project uses that tool family.</p>
        </div>
        <div role="group" aria-label="Filter by track" className="flex gap-1.5">
          {TRACKS.map(([v, l]) => (
            <button
              key={v}
              type="button"
              aria-pressed={track === v}
              onClick={() => (setTrack(v), setRow(null))}
              className={cn(
                "press inline-flex h-8 items-center rounded-full px-3 text-caption transition-colors duration-150",
                track === v ? "bg-ink text-white" : "bg-raised text-ink-2 hover:bg-sunken hover:text-ink",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="-mx-6 mt-8 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0" onMouseLeave={() => (setRow(null), setCol(null))}>
        <div className="min-w-[760px]" style={{ ["--cols" as string]: columns.length }}>
          {/* column labels with their totals */}
          <div className="grid items-end gap-x-1" style={{ gridTemplateColumns: `200px repeat(${columns.length}, minmax(0, 1fr))` }}>
            <span />
            {columns.map((c, j) => (
              <button
                key={c.name}
                type="button"
                onMouseEnter={() => (setCol(j), setRow(null))}
                onFocus={() => (setCol(j), setRow(null))}
                className={cn("flex h-32 flex-col items-center justify-end gap-2 pb-1 text-meta transition-colors duration-150", col === j ? "text-accent-ink" : "text-ink-3")}
              >
                <span className="font-mono tabular">{c.count}</span>
                <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap">{c.name}</span>
              </button>
            ))}
          </div>

          {rows.map((r, i) => {
            const shown = visible(i);
            const hot = rowHot(i);
            return (
              <div
                key={r.slug}
                className={cn("grid items-center gap-x-1 transition-opacity duration-300 ease-[var(--ease-ios)]", !shown ? "hidden" : !hot && "opacity-30")}
                style={{ gridTemplateColumns: `200px repeat(${columns.length}, minmax(0, 1fr))` }}
                onMouseEnter={() => (setRow(i), setCol(null))}
              >
                <Link
                  href={`/work/${r.slug}`}
                  className={cn("flex h-8 items-center gap-2 truncate pr-3 text-caption transition-colors duration-150", row === i ? "text-accent-ink" : "text-ink-2 hover:text-ink")}
                >
                  <span aria-hidden className="w-6 shrink-0 font-mono text-meta text-ink-3">
                    {TRACK_TAG[r.track]}
                  </span>
                  <span className="truncate">{r.title}</span>
                </Link>
                {r.cells.map((c, j) => (
                  <button
                    key={j}
                    type="button"
                    aria-label={`${r.title}: ${columns[j].name} ${c ? "used" : "not used"}`}
                    onMouseEnter={() => (setRow(i), setCol(j))}
                    onFocus={() => (setRow(i), setCol(j))}
                    onClick={() => (setRow(i), setCol(j))}
                    className="grid h-8 place-items-center"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "sm-cell h-5 w-full max-w-7 rounded-[5px] transition-colors duration-150",
                        c ? (row === i && col === j ? "bg-accent" : col === j || row === i ? "bg-accent-ink" : "bg-ink") : col === j ? "bg-accent-soft" : "bg-raised",
                      )}
                      style={{ animationDelay: `${i * 28 + j * 14}ms` }}
                    />
                  </button>
                ))}
              </div>
            );
          })}

          {/* how often each family is reused */}
          <div className="mt-3 grid items-end gap-x-1 border-t border-line pt-3" style={{ gridTemplateColumns: `200px repeat(${columns.length}, minmax(0, 1fr))` }}>
            <Meta className="self-center">Reuse</Meta>
            {columns.map((c, j) => (
              <div key={c.name} className="flex h-10 items-end justify-center">
                <span className={cn("sm-bar w-full max-w-7 rounded-[3px]", col === j ? "bg-accent" : "bg-line-strong")} style={{ height: `${Math.max(12, (c.count / maxCount) * 100)}%`, transitionDelay: `${j * 30}ms` }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Caption className="mt-5 min-h-12 max-w-[52rem]" aria-live="polite">
        {info}
      </Caption>
    </div>
  );
}
