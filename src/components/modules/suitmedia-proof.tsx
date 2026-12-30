import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";

export type ProofVisualKey = "header" | "banner" | "list" | "api" | "deliverable";

export interface RequirementProofItem {
  id: ProofVisualKey;
  number: string;
  title: string;
  status: "done" | "pending";
  statusLabel: string;
  bullets: Array<{ requirement: string; visualAnswer: string }>;
  path: string;
  code: string;
}

function VisualDiagram({ kind }: { kind: ProofVisualKey }) {
  switch (kind) {
    case "header":
      return (
        <div className="grid grid-cols-1 gap-2 rounded-lg border border-line bg-page p-3 sm:grid-cols-3">
          <div className="rounded-sm bg-[#ff6700] p-2.5 text-white">
            <div className="font-mono text-[10px] opacity-85">scrollY = 0</div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-medium">
              <img src="/gallery/suitmedia-logo.webp" alt="Suitmedia" className="h-3.5 w-auto brightness-0 invert" />
              <span className="border-b border-white">Ideas</span>
            </div>
          </div>
          <div className="rounded-sm border border-dashed border-line-strong bg-wash p-2.5 text-ink-2">
            <div className="font-mono text-[10px] text-ink-3">Scroll down</div>
            <div className="mt-1.5 font-mono text-[11px] font-medium text-ink">translateY(-100%)</div>
          </div>
          <div className="rounded-sm bg-[#ff6700]/85 p-2.5 text-white backdrop-blur-xs">
            <div className="font-mono text-[10px] opacity-90">Scroll up</div>
            <div className="mt-1.5 font-mono text-[11px] font-medium">85% + backdrop-blur</div>
          </div>
        </div>
      );
    case "banner":
      return (
        <div className="relative h-28 overflow-hidden rounded-lg border border-line bg-[#404347] text-white">
          <img src="/gallery/suitmedia-banner.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-85" />
          <div className="absolute inset-0 bg-black/25" />
          <div className="relative z-10 flex h-full flex-wrap items-center justify-between gap-2 px-4 pb-4">
            <div>
              <div className="text-sm font-semibold">Ideas</div>
              <div className="text-[11px] text-white/90">Where all our great things begin</div>
            </div>
            <div className="rounded-xs bg-black/60 px-2.5 py-1 font-mono text-[10px]">
              img +0.60y · text -0.25y
            </div>
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute bottom-0 left-0 z-20 h-6 w-full" aria-hidden>
            <polygon points="0,100 100,0 100,100" fill="#ffffff" />
          </svg>
        </div>
      );
    case "list":
      return (
        <div className="rounded-lg border border-line bg-page p-3">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-2">
            <span className="font-mono font-medium text-ink">Showing 21 - 40 of 274</span>
            <span className="rounded-xs bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent-ink">
              ?page=2&amp;size=20&amp;sort=published_at
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { src: "/gallery/suitmedia-card-phone.webp", date: "7 JULY 2015", title: "Tips Mengembangkan Aplikasi Seluler…" },
              { src: "/gallery/suitmedia-card-camera.webp", date: "19 JUNE 2015", title: "Strategi Konten Digital yang Terukur…" },
              { src: "/gallery/suitmedia-card-phone.webp", date: "12 JUNE 2015", title: "Kenali Tingkatan Influencers…" },
              { src: "/gallery/suitmedia-card-camera.webp", date: "4 JUNE 2015", title: "Jangan Asal Pilih Influencer…" },
            ].map((card, idx) => (
              <div key={idx} className="overflow-hidden rounded-xs border border-line bg-wash">
                <img src={card.src} alt="" className="aspect-[3/2] w-full object-cover" />
                <div className="p-1.5">
                  <div className="font-mono text-[8px] text-ink-3">{card.date}</div>
                  <div className="mt-0.5 line-clamp-2 text-[10px] leading-tight font-medium text-ink">
                    {card.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "api":
      return (
        <div className="grid grid-cols-1 gap-2 rounded-lg border border-line bg-page p-3 font-mono text-[11px] sm:grid-cols-3">
          <div className="rounded-xs border border-line bg-wash px-3 py-2">
            <div className="text-[10px] text-ink-3">01 · Client</div>
            <div className="mt-0.5 font-medium text-ink">Browser URL state</div>
          </div>
          <div className="rounded-xs border border-accent/30 bg-accent-soft px-3 py-2">
            <div className="text-[10px] text-accent-ink">02 · Next.js BFF</div>
            <div className="mt-0.5 font-medium text-accent-ink">/api/ideas · Zod · SWR</div>
          </div>
          <div className="rounded-xs border border-line bg-wash px-3 py-2">
            <div className="text-[10px] text-ink-3">03 · Upstream API</div>
            <div className="mt-0.5 break-all font-medium text-ink">suitmedia-backend.suitdev.com</div>
          </div>
        </div>
      );
    case "deliverable":
      return (
        <div className="flex flex-col gap-2 rounded-lg border border-line bg-page p-3">
          {[
            {
              label: "GitLab repository",
              display: "gitlab.com/rizwanhamka/project-test-ahmad-rizwan",
              href: "https://gitlab.com/rizwanhamka/project-test-ahmad-rizwan",
            },
            {
              label: "Vercel deployment",
              display: "project-test-ahmad-rizwan.vercel.app",
              href: "https://project-test-ahmad-rizwan.vercel.app/",
            },
            {
              label: "Custom domain",
              display: "suitmedia-ideas.rizwanworks.site",
              href: "https://suitmedia-ideas.rizwanworks.site/",
            },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-wrap items-center justify-between gap-2 rounded-sm border border-accent/25 bg-accent-soft/60 px-3.5 py-2.5 transition-colors hover:border-accent hover:bg-accent-soft"
            >
              <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wide text-ink-3">
                  {link.label}
                </span>
                <span className="font-mono text-[11px] font-semibold text-accent-ink underline decoration-accent/40 underline-offset-4 break-all group-hover:decoration-accent">
                  {link.display}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-medium text-white transition-opacity group-hover:opacity-90">
                Open
                <ArrowUpRight size={11} />
              </span>
            </a>
          ))}
        </div>
      );
  }
}

export function RequirementProofList({ items }: { items: RequirementProofItem[] }) {
  return (
    <div className="mt-6 flex flex-col gap-6">
      {items.map((item) => (
        <div key={item.id} className="min-w-0 overflow-hidden rounded-xl border border-line bg-wash">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-page px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-meta text-ink-3">{item.number}</span>
              <span className="text-body font-semibold text-ink">{item.title}</span>
            </div>
            <span
              className={[
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium",
                item.status === "done"
                  ? "bg-positive-soft text-positive"
                  : "bg-caution-soft text-caution",
              ].join(" ")}
            >
              {item.status === "done" ? <CheckCircle2 size={12} /> : <Clock size={12} />}
              {item.statusLabel}
            </span>
          </div>

          <div className="flex flex-col gap-4 p-4 sm:p-5">
            {/* Visual proof */}
            <VisualDiagram kind={item.id} />

            {/* Requirement -> Visual answer bullets */}
            <ul className="flex flex-col gap-2.5">
              {item.bullets.map((b) => (
                <li
                  key={b.requirement}
                  className="flex gap-3 border-t border-line pt-2.5 text-caption first:border-t-0 first:pt-0"
                >
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rotate-45 rounded-[1px] bg-accent" />
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-semibold text-ink">{b.requirement}</span>
                    <span className="text-ink-2">{b.visualAnswer}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Code excerpt — clean wrapping so desktop/mobile never overflow */}
            <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-page">
              <div className="border-b border-line bg-wash px-3.5 py-2 font-mono text-[11px] text-ink-3">
                {item.path}
              </div>
              <pre className="overflow-x-auto p-3.5 font-mono text-[12px] leading-[1.6] text-ink-2 whitespace-pre-wrap break-words">
                <code>{item.code}</code>
              </pre>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
