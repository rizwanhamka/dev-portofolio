"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Copy, Download, ExternalLink, FileText, Search } from "lucide-react";
import { toast } from "@/components/liquid-glass/glass-toast";
import { profile } from "@/lib/content/profile";
import { cn } from "@/lib/cn";
import { showRole } from "@/lib/role-filter";

export type PaletteProject = { slug: string; title: string; kind: string; tracks: string; stack: string };

type Item = { id: string; group: string; label: string; hint?: string; keywords: string; icon: "go" | "copy" | "file" | "out" | "down"; run: () => void };

const ICON = { go: ArrowRight, copy: Copy, file: FileText, out: ExternalLink, down: Download };

/** Jump anywhere: projects, pages, filters for a role, and the contact actions recruiters reach for. */
export function Palette({ open, onClose, projects }: { open: boolean; onClose: () => void; projects: PaletteProject[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const restore = useRef<Element | null>(null);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    const role = (r: string) => () => showRole(r, (h) => router.push(h));
    return [
      { id: "copy-email", group: "Contact", label: "Copy email address", hint: profile.email, keywords: "email contact mail hire", icon: "copy", run: () => navigator.clipboard.writeText(profile.email).then(() => toast.success("Email copied")) },
      { id: "cv", group: "Contact", label: "Download CV (PDF)", keywords: "cv resume pdf download", icon: "down", run: () => window.open(profile.cv, "_blank") },
      { id: "resume", group: "Contact", label: "Open the one-page résumé", keywords: "resume cv print summary", icon: "file", run: go("/resume") },
      ...profile.links.map((l) => ({ id: l.href, group: "Contact", label: `Open ${l.label}`, keywords: l.label.toLowerCase(), icon: "out" as const, run: () => window.open(l.href, "_blank", "noopener") })),
      { id: "role-fe", group: "Hiring for", label: "Frontend work", keywords: "frontend react next ui", icon: "go", run: role("frontend") },
      { id: "role-fs", group: "Hiring for", label: "Full-stack work", keywords: "fullstack backend laravel database", icon: "go", run: role("fullstack") },
      { id: "role-ml", group: "Hiring for", label: "ML & AI work", keywords: "ml ai machine learning data model", icon: "go", run: role("ml") },
      { id: "role-mo", group: "Hiring for", label: "Motion work", keywords: "motion animation video after effects", icon: "go", run: go("/motion") },
      ...projects.map((p) => ({ id: p.slug, group: "Projects", label: p.title, hint: p.kind, keywords: `${p.kind} ${p.tracks} ${p.stack}`.toLowerCase(), icon: "go" as const, run: go(`/work/${p.slug}`) })),
      { id: "lab", group: "Pages", label: "ML lab", hint: "Train classifiers in the browser", keywords: "lab ml classification regression clustering", icon: "go", run: go("/lab") },
      { id: "motion", group: "Pages", label: "Motion", hint: "Reel and client work", keywords: "motion reel video", icon: "go", run: go("/motion") },
      { id: "system", group: "Pages", label: "Design system", hint: "Tokens, type and components", keywords: "design system tokens components", icon: "go", run: go("/system") },
      { id: "about", group: "Pages", label: "About and experience", keywords: "about education experience skills awards", icon: "go", run: go("/#about") },
      { id: "contact", group: "Pages", label: "Contact", keywords: "contact email phone", icon: "go", run: go("/#contact") },
    ];
  }, [projects, router]);

  const shown = useMemo(() => {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return items;
    return items.filter((it) => terms.every((t) => `${it.label} ${it.hint ?? ""} ${it.keywords}`.toLowerCase().includes(t)));
  }, [items, q]);
  const active = Math.min(sel, Math.max(0, shown.length - 1));

  // Focus in on open, back to where it was on close
  useEffect(() => {
    if (open) {
      restore.current = document.activeElement;
      requestAnimationFrame(() => input.current?.select());
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      (restore.current as HTMLElement | null)?.focus?.();
    }
  }, [open]);

  useEffect(() => {
    list.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  // Every close starts the next open from an empty search
  const close = () => {
    setQ("");
    setSel(0);
    onClose();
  };
  const run = (it?: Item) => {
    if (!it) return;
    close();
    it.run();
  };

  let lastGroup = "";
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/20 px-4 pt-[12vh] backdrop-blur-[2px]" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="animate-rise flex max-h-[70vh] w-full max-w-[560px] flex-col overflow-hidden rounded-lg bg-page shadow-float ring-1 ring-line"
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
          else if (e.key === "ArrowDown") {
            e.preventDefault();
            setSel((active + 1) % Math.max(1, shown.length));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSel((active - 1 + shown.length) % Math.max(1, shown.length));
          } else if (e.key === "Enter") {
            e.preventDefault();
            run(shown[active]);
          } else if (e.key === "Tab") e.preventDefault();
        }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} strokeWidth={1.5} className="text-ink-3" />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            placeholder="Search projects, skills or pages"
            aria-label="Search"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={shown[active] ? `pal-${shown[active].id}` : undefined}
            className="h-14 min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-ink-3"
          />
          <kbd className="rounded-[4px] border border-line-strong px-1.5 font-mono text-[11px] text-ink-3">esc</kbd>
        </div>
        <ul ref={list} id="palette-list" role="listbox" className="overflow-y-auto p-2">
          {shown.length === 0 && <li className="px-3 py-10 text-center text-caption text-ink-3">Nothing matches “{q}”. Try a skill, like Laravel or scikit-learn</li>}
          {shown.map((it, i) => {
            const Icon = ICON[it.icon];
            const header = it.group !== lastGroup;
            lastGroup = it.group;
            return (
              <li key={it.id} role="presentation">
                {header && <div className="px-3 pt-3 pb-1 text-meta text-ink-3">{it.group}</div>}
                <div
                  id={`pal-${it.id}`}
                  data-i={i}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setSel(i)}
                  onClick={() => run(it)}
                  className={cn("flex min-h-11 cursor-pointer items-center gap-3 rounded-sm px-3 text-caption", i === active ? "bg-raised text-ink" : "text-ink-2")}
                >
                  <Icon size={16} strokeWidth={1.5} className="shrink-0 text-ink-3" />
                  <span className="min-w-0 flex-1 truncate">{it.label}</span>
                  {it.hint && <span className="hidden max-w-[45%] truncate text-meta text-ink-3 sm:block">{it.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex gap-4 border-t border-line px-4 py-2 font-mono text-[11px] text-ink-3">
          <span>↑↓ move</span>
          <span>↵ open</span>
          <span>/ or ⌘K anywhere</span>
        </div>
      </div>
    </div>
  );
}
