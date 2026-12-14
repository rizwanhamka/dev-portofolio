"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { Kbd } from "@/components/ui/bits";
import { cn } from "@/lib/cn";
import { NAV } from "./nav";
import { openPalette } from "./palette-trigger";

export function HeaderNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
      {NAV.map((l) => {
        const active = l.match(pathname);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={cn("rounded-full px-3 py-1.5 text-caption transition-colors duration-150", active ? "bg-raised text-ink" : "text-ink-2 hover:text-ink")}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SearchButton() {
  return (
    <button
      type="button"
      onClick={openPalette}
      aria-label="Search projects and pages"
      aria-keyshortcuts="Control+K Meta+K"
      className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-caption text-ink-2 ring-1 ring-line transition-colors duration-150 hover:bg-wash hover:text-ink"
    >
      <Search size={16} strokeWidth={1.5} />
      <span className="hidden md:inline">Search</span>
      <span className="hidden md:inline-flex">
        <Kbd>⌘K</Kbd>
      </span>
    </button>
  );
}
