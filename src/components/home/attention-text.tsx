"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/*
 * "Read me like a model would": hover or tap a word and the words it belongs with light up.
 * The links are annotated by hand, not computed, and the caption says so.
 */
const GROUPS: Record<string, string[]> = {
  craft: ["after", "effects", "2020", "motion", "deadlines", "timeline", "frames", "late", "timing", "client", "tidy", "result"],
  build: ["engineering", "shipped", "institutional", "systems", "department", "executive", "board", "frontend", "full-stack", "team", "reviews", "code", "real", "things"],
  ml: ["phishing", "model", "chatbot", "deployed", "browser", "extension", "ml", "engineering,"],
  school: ["ugm", "gpa", "3.86", "study", "software", "technology"],
  plan: ["plan", "backwards", "keep", "files", "notice", "internship", "january", "2027", "4–5", "month", "full-time"],
};

const norm = (w: string) => w.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
const groupOf = (w: string) => Object.keys(GROUPS).find((g) => GROUPS[g].includes(norm(w)) || GROUPS[g].includes(w.toLowerCase()));

export function AttentionText({ paragraphs }: { paragraphs: string[] }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div onMouseLeave={() => setActive(null)}>
      <div className="flex flex-col gap-4">
        {paragraphs.map((p, pi) => (
          <p key={pi} className="text-[1.0625rem] leading-[1.75rem] text-ink-2">
            {p.split(" ").map((w, i) => {
              const g = groupOf(w);
              const on = g && active === g;
              return (
                <span key={i}>
                  <span
                    onMouseEnter={() => setActive(g ?? null)}
                    onClick={() => setActive((a) => (g && a !== g ? g : null))}
                    className={cn(
                      "rounded-[3px] transition-[background-color,color] duration-200 ease-[var(--ease-ios)]",
                      g && "cursor-default",
                      on && "bg-accent-soft text-accent-ink",
                      active && g && !on && "text-ink-3",
                      active && !g && "text-ink-3",
                    )}
                  >
                    {w}
                  </span>{" "}
                </span>
              );
            })}
          </p>
        ))}
      </div>
      <p className="mt-4 text-caption text-ink-3">Hover a word to see what it connects to. The links are annotated by hand, not computed.</p>
    </div>
  );
}
