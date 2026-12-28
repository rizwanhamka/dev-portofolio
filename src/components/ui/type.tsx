import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Type roles. Hierarchy comes from size and colour, never from heavy weights.
 *
 *   Display  64 / 68, mobile 40   hero statement
 *   H2       40 / 44, mobile 28   section titles
 *   H3       28 / 34, mobile 22   case-study chapters
 *   Title    22 / 28              card titles, module titles
 *   Lead     18 / 28              intros, subheads (ink-2)
 *   Body     15 / 24              running text (ink-2)
 *   Caption  13 / 20              captions, helper text (ink-3)
 *   Meta     12 / 16 mono         timecodes, years, counts (ink-3)
 */

type Props<T extends ElementType> = { as?: T; className?: string; children: ReactNode } & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "className" | "children"
>;

function make<D extends ElementType>(defaultTag: D, base: string) {
  return function TypeRole<T extends ElementType = D>({ as, className, children, ...rest }: Props<T>) {
    const Tag = (as ?? defaultTag) as ElementType;
    return (
      <Tag className={cn(base, className)} {...rest}>
        {children}
      </Tag>
    );
  };
}

export const Display = make("h1", "text-[2.5rem] leading-[2.75rem] tracking-[-0.025em] md:text-display font-semibold text-ink");
export const H2 = make("h2", "text-h3 md:text-h2 font-semibold text-ink");
export const H3 = make("h3", "text-title md:text-h3 font-semibold tracking-[-0.01em] text-ink");
export const Title = make("h3", "text-title font-semibold text-ink");
export const Lead = make("p", "text-lead text-ink-2 max-w-[36rem]");
export const Body = make("p", "text-body text-ink-2");
export const Caption = make("p", "text-caption text-ink-3");
export const Meta = make("span", "font-mono text-meta text-ink-3 tabular");
