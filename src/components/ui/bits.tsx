import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { CountUp } from "@/components/ui/count-up";

/** Quiet chip for stack items and filters. 12 mono on the raised surface. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-6 items-center rounded-xs bg-raised px-2 font-mono text-meta text-ink-2", className)}>
      {children}
    </span>
  );
}

/** Status dot: the only place categories get colour in the chrome. */
export function Dot({ color = "var(--color-accent)", className }: { color?: string; className?: string }) {
  return <span aria-hidden className={cn("inline-block size-2 shrink-0 rounded-full", className)} style={{ background: color }} />;
}

/** Keycap for shortcuts. */
export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded-[4px] border border-line-strong bg-page px-1 font-mono text-[11px] text-ink-2 shadow-hair", className)}>
      {children}
    </kbd>
  );
}

/**
 * Text link. Internal links get a right arrow, external ones an up-right arrow.
 * The arrow nudges 2px on hover; nothing else moves.
 */
export function TextLink({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const isExternal = external ?? /^(https?:|mailto:)/.test(href);
  const Icon = isExternal ? ArrowUpRight : ArrowRight;
  const cls = cn(
    "group inline-flex items-center gap-1 text-body font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-ink",
    className,
  );
  const inner = (
    <>
      {children}
      <Icon
        aria-hidden
        size={16}
        strokeWidth={1.5}
        className="text-ink-3 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-ink"
      />
    </>
  );
  return isExternal ? (
    <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** A figure with its label. Numbers only, no decoration. */
export function Stat({ value, label, className }: { value: string; label: string; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="tabular text-h3 font-[450] tracking-[-0.01em] text-ink md:text-[2rem] md:leading-[2.25rem]">
        <CountUp value={value} />
      </span>
      <span className="text-caption text-ink-3">{label}</span>
    </div>
  );
}

/** Plain panel: the surface every interactive module sits on. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-lg border border-line bg-page", className)}>{children}</div>;
}

/** HTTP method badge for API playgrounds. */
export function Method({ method }: { method: string }) {
  const tone: Record<string, string> = {
    GET: "text-positive",
    POST: "text-accent-ink",
    PATCH: "text-caution",
    PUT: "text-caution",
    DELETE: "text-negative",
  };
  return <span className={cn("w-12 shrink-0 font-mono text-meta font-medium", tone[method] ?? "text-ink-2")}>{method}</span>;
}
