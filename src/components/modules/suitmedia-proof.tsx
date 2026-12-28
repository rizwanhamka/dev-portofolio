import { CheckCircle2, Clock } from "lucide-react";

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
        <div className="grid grid-cols-3 gap-2 rounded-lg border border-line bg-page p-3">
          <div className="rounded-sm bg-[#ff6700] p-2 text-white">
            <div className="text-[10px] opacity-80">scrollY = 0</div>
            <div className="mt-1 flex items-center justify-between text-[11px] font-medium">
              <span>suitmedia</span>
              <span className="border-b border-white">Ideas</span>
            </div>
          </div>
          <div className="rounded-sm border border-dashed border-line-strong bg-wash p-2 text-ink-3">
            <div className="text-[10px]">Scroll down</div>
            <div className="mt-1 font-mono text-[11px]">translateY(-100%)</div>
          </div>
          <div className="rounded-sm bg-[#ff6700]/85 p-2 text-white backdrop-blur-xs">
            <div className="text-[10px] opacity-85">Scroll up</div>
            <div className="mt-1 font-mono text-[11px]">85% + blur</div>
          </div>
        </div>
      );
    case "banner":
      return (
        <div className="relative h-24 overflow-hidden rounded-lg border border-line bg-[#404347] text-white">
          <img src="/gallery/suitmedia-banner.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />
          <div className="relative z-10 flex h-full items-center justify-between px-4 pb-3">
            <div>
              <div className="text-sm font-semibold">Ideas</div>
              <div className="text-[11px] text-white/85">Where all our great things begin</div>
            </div>
            <div className="rounded-xs bg-black/55 px-2 py-1 font-mono text-[10px]">
              img +0.60y · text -0.25y
            </div>
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute bottom-0 left-0 z-20 h-5 w-full" aria-hidden>
            <polygon points="0,100 100,0 100,100" fill="#ffffff" />
          </svg>
        </div>
      );
    case "list":
      return (
        <div className="rounded-lg border border-line bg-page p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-ink-2">
            <span className="font-mono">Showing 1 - 10 of 274</span>
            <span className="font-mono text-accent-ink">?page=2&amp;size=20&amp;sort=published_at</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {["/gallery/suitmedia-card-phone.webp", "/gallery/suitmedia-card-camera.webp", "/gallery/suitmedia-card-phone.webp", "/gallery/suitmedia-card-camera.webp"].map(
              (src, idx) => (
                <div key={idx} className="overflow-hidden rounded-xs border border-line bg-wash">
                  <img src={src} alt="" className="aspect-[3/2] w-full object-cover" />
                  <div className="p-1.5">
                    <div className="text-[8px] text-ink-3">14 JULY 2023</div>
                    <div className="line-clamp-2 text-[9px] font-medium text-ink">Title capped at 3 lines…</div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      );
    case "api":
      return (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-page p-3 font-mono text-[11px]">
          <span className="rounded-xs border border-line bg-wash px-2 py-1 text-ink">Browser</span>
          <span className="text-ink-3">→</span>
          <span className="rounded-xs border border-accent/30 bg-accent-soft px-2 py-1 text-accent-ink">
            /api/ideas (Zod + SWR + 90 req/m)
          </span>
          <span className="text-ink-3">→</span>
          <span className="rounded-xs border border-line bg-wash px-2 py-1 text-ink">suitmedia-backend.suitdev.com</span>
        </div>
      );
    case "deliverable":
      return (
        <div className="grid grid-cols-1 gap-2 rounded-lg border border-line bg-page p-3 sm:grid-cols-2">
          <a
            href="https://gitlab.com/rizwanhamka/project-test-ahmad-rizwan"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xs border border-line bg-wash px-3 py-2 transition-colors hover:border-accent"
          >
            <div className="text-[10px] text-ink-3">GitLab repository</div>
            <div className="mt-0.5 truncate font-mono text-[11px] text-accent-ink">
              gitlab.com/rizwanhamka/project-test-ahmad-rizwan
            </div>
          </a>
          <a
            href="https://project-test-ahmad-rizwan.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xs border border-line bg-wash px-3 py-2 transition-colors hover:border-accent"
          >
            <div className="text-[10px] text-ink-3">Cloud deployment (Vercel)</div>
            <div className="mt-0.5 truncate font-mono text-[11px] text-accent-ink">
              project-test-ahmad-rizwan.vercel.app
            </div>
          </a>
        </div>
      );
  }
}

export function RequirementProofList({ items }: { items: RequirementProofItem[] }) {
  return (
    <div className="mt-6 flex flex-col gap-6">
      {items.map((item) => (
        <div key={item.id} className="overflow-hidden rounded-xl border border-line bg-wash">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-page px-5 py-3.5">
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

          <div className="flex flex-col gap-4 p-5">
            {/* Visual proof */}
            <VisualDiagram kind={item.id} />

            {/* Requirement -> Visual answer bullets */}
            <ul className="flex flex-col gap-2">
              {item.bullets.map((b) => (
                <li key={b.requirement} className="flex flex-col gap-0.5 border-t border-line pt-2 text-caption first:border-t-0 first:pt-0">
                  <span className="font-medium text-ink">{b.requirement}</span>
                  <span className="text-ink-2">{b.visualAnswer}</span>
                </li>
              ))}
            </ul>

            {/* Code excerpt */}
            <div className="overflow-hidden rounded-lg border border-line bg-page">
              <div className="border-b border-line bg-wash px-3.5 py-2 font-mono text-[11px] text-ink-3">
                {item.path}
              </div>
              <pre className="overflow-x-auto p-3.5 font-mono text-[12px] leading-[1.55] text-ink-2">
                <code>{item.code}</code>
              </pre>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
