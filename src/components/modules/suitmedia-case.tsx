"use client";

import { useState, type ReactNode } from "react";
import { GlassTabs } from "@/components/liquid-glass";

export type Locale = "en" | "id";

export function LanguageSwitchBar({
  locale,
  onChange,
}: {
  locale: Locale;
  onChange: (next: Locale) => void;
}) {
  return (
    <GlassTabs
      aria-label="Case study language"
      value={locale}
      onValueChange={(v) => v && onChange(v as Locale)}
      options={[
        { value: "en", label: "EN" },
        { value: "id", label: "ID" },
      ]}
    />
  );
}

export function BilingualCaseShell({
  enView,
  idView,
}: {
  enView: ReactNode;
  idView: ReactNode;
}) {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <div>
      <div className="mb-4 flex items-center justify-end">
        <LanguageSwitchBar locale={locale} onChange={setLocale} />
      </div>
      {locale === "id" ? idView : enView}
    </div>
  );
}
