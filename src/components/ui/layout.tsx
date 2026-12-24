import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { H2, Lead, Meta } from "./type";

/** Page width: 1200 content, 24 / 32 page edges. */
export function Container({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <div id={id} className={cn("mx-auto w-full max-w-[1248px] px-6 md:px-8", className)}>
      {children}
    </div>
  );
}

/**
 * A page section. The eyebrow is a timecode, the site's signature:
 * every section is a marker on the timeline the dock scrubs through.
 */
export function Section({
  id,
  timecode,
  label,
  title,
  intro,
  aside,
  className,
  children,
}: {
  id?: string;
  timecode?: string;
  label?: string;
  title?: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} data-marker={label} className={cn("scroll-mt-24 py-20 md:py-32", className)}>
      <Container>
        {(title || label) && (
          <header className="scroll-in mb-10 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              {label && <SectionLabel timecode={timecode} label={label} />}
              {title && <H2 className="mt-4">{title}</H2>}
              {intro && <Lead className="mt-4">{intro}</Lead>}
            </div>
            {aside && <div className="md:col-span-4 md:justify-self-end">{aside}</div>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}

export function SectionLabel({ timecode, label }: { timecode?: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="size-2 rotate-45 rounded-[1px] bg-accent" />
      {timecode && <Meta>{timecode}</Meta>}
      <span className="text-caption text-ink-2">{label}</span>
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-line", className)} />;
}
