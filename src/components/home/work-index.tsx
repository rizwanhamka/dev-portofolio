"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { GlassTabs } from "@/components/liquid-glass";
import { TRACKS, TRACK_LABEL, type Track } from "@/lib/content/projects";
import { cn } from "@/lib/cn";
import { ROLE_EVENT } from "@/lib/role-filter";

export type WorkItem = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  role: string;
  summary: string;
  tracks: Track[];
  isPrivate: boolean;
};

// Column spans out of 12, repeated: a wide card, a narrow one, then the reverse, then thirds.
const RHYTHM = [7, 5, 5, 7, 4, 4, 4];

// ?role=ml in the URL filters the grid, so a recruiter can share the view they found
const VALID = new Set(TRACKS.map((t) => t.value as string));
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(ROLE_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(ROLE_EVENT, cb);
  };
};
const roleFromUrl = () => {
  const r = new URLSearchParams(window.location.search).get("role") ?? "all";
  return VALID.has(r) ? r : "all";
};

export function WorkIndex({ items, covers }: { items: WorkItem[]; covers: Record<string, ReactNode> }) {
  const fromUrl = useSyncExternalStore(subscribe, roleFromUrl, () => "all");
  const [picked, setPicked] = useState<{ value: string; url: string } | null>(null);
  // A pick made here wins until the URL's role changes again
  const filter = picked && picked.url === fromUrl ? picked.value : fromUrl;
  const setFilter = (v: string) => {
    setPicked({ value: v, url: fromUrl });
    const url = new URL(window.location.href);
    if (v === "all") url.searchParams.delete("role");
    else url.searchParams.set("role", v);
    window.history.replaceState(window.history.state, "", url);
  };
  const shown = items.filter((p) => filter === "all" || p.tracks.includes(filter as Track));

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <GlassTabs aria-label="Filter work" value={filter} onValueChange={(v) => v && setFilter(v)} options={TRACKS} />
        <span className="font-mono text-meta text-ink-3 tabular">
          {shown.length} of {items.length} projects
        </span>
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12">
        {shown.map((p, i) => {
          const span = RHYTHM[i % RHYTHM.length];
          return (
            <li key={p.slug} className={cn(span === 7 ? "md:col-span-7" : span === 5 ? "md:col-span-5" : "md:col-span-4")}>
              <Link href={`/work/${p.slug}`} className="group press block">
                <div
                  className={cn(
                    "flex items-center justify-center rounded-xl bg-wash transition-colors duration-200 group-hover:bg-raised",
                    span === 4 ? "p-5 md:h-[300px]" : "p-6 md:h-[440px] md:p-10",
                  )}
                >
                  <div className={cn("w-full", span === 4 ? "md:max-w-[416px]" : "md:max-w-[576px]")}>{covers[p.slug]}</div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-2 text-title font-medium text-ink">
                      {p.title}
                      {p.isPrivate && <Lock size={14} strokeWidth={1.5} className="text-ink-3" aria-label="Private codebase" />}
                    </h3>
                    <p className="mt-1 text-caption text-ink-2">{p.summary}</p>
                  </div>
                  <ArrowUpRight size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-ink-3 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-meta text-ink-3">
                  <span>{p.year}</span>
                  <span aria-hidden>·</span>
                  <span>{p.role}</span>
                  <span aria-hidden>·</span>
                  <span>{p.tracks.map((t) => TRACK_LABEL[t]).join(", ")}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
