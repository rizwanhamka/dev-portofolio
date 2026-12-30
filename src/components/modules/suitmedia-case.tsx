"use client";

import { useState, type ReactNode } from "react";
import { GlassTabs } from "@/components/liquid-glass";
import { Container } from "@/components/ui/layout";

export type Locale = "en" | "id";

export function BilingualCaseShell({
  kickerEn,
  kickerId,
  title,
  enView,
  idView,
}: {
  kickerEn: string;
  kickerId: string;
  title: string;
  enView: ReactNode;
  idView: ReactNode;
}) {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <>
      <Container className="pt-10 md:pt-16">
        <div className="animate-rise flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="font-mono text-meta text-ink-3 tabular">
              {locale === "id" ? kickerId : kickerEn}
            </span>
            <h1 className="mt-4 text-[2.5rem] leading-[2.75rem] font-semibold tracking-[-0.025em] text-ink md:text-[4rem] md:leading-[4.25rem] md:tracking-[-0.03em]">
              {title}
            </h1>
          </div>
          <div className="shrink-0 pt-1">
            <GlassTabs
              aria-label={locale === "id" ? "Bahasa studi kasus" : "Case study language"}
              value={locale}
              onValueChange={(v) => v && setLocale(v as Locale)}
              options={[
                { value: "en", label: "EN" },
                { value: "id", label: "ID" },
              ]}
            />
          </div>
        </div>
      </Container>

      {locale === "id" ? idView : enView}
    </>
  );
}
