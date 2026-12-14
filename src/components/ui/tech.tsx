import { Activity, Braces, Database, HeartPulse, Image as ImageIcon, KeyRound } from "lucide-react";
import { ICONS, TECH_ICON } from "@/lib/tech-icons";
import { cn } from "@/lib/cn";
import { Tag } from "./bits";

const GLYPHS = { Activity, Braces, Database, HeartPulse, Image: ImageIcon, KeyRound };

/** A technology's mark at 14px: its brand logo, its parent's logo, or a neutral glyph. Server-only, so the paths never ship to the browser. */
export function TechIcon({ name, className }: { name: string; className?: string }) {
  const key = TECH_ICON[name];
  if (!key) return null;
  if (key.startsWith("lucide:")) {
    const Glyph = GLYPHS[key.slice(7) as keyof typeof GLYPHS];
    return Glyph ? <Glyph aria-hidden size={14} strokeWidth={1.75} className={cn("shrink-0 text-ink-3", className)} /> : null;
  }
  if (key.startsWith("img:")) {
    // Adobe has no public mark in simple-icons; these are the app icons from Rizwan's motion site
    // eslint-disable-next-line @next/next/no-img-element
    return <img aria-hidden src={key.slice(4)} alt="" width={14} height={14} className={cn("size-3.5 shrink-0 rounded-[3px]", className)} />;
  }
  if (key.startsWith("mono:")) {
    // No public mark for Adobe apps, so a quiet two-letter badge stands in
    return (
      <span aria-hidden className={cn("grid size-3.5 shrink-0 place-items-center rounded-[3px] bg-ink text-[7.5px] leading-none font-semibold tracking-[-0.02em] text-white", className)}>
        {key.slice(5)}
      </span>
    );
  }
  const icon = ICONS[key];
  if (!icon) return null;
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("size-3.5 shrink-0", className)} fill={`#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}

export function TechTag({ name, className }: { name: string; className?: string }) {
  return (
    <Tag className={cn("gap-1.5", className)}>
      <TechIcon name={name} />
      {name}
    </Tag>
  );
}
