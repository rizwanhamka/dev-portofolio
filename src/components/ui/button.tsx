"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { GlassButton } from "@/components/liquid-glass";
import { cn } from "@/lib/cn";

/*
 * Buttons are Liquid Glass. On a flat white page clear glass reads as a grey pill,
 * so every button here is tinted glass that takes a colour from the ramp.
 *
 *   primary    ink fill, white text: one per view
 *   secondary  raised fill, ink text
 *   accent     cobalt fill: reserved for "run" actions inside demos
 *
 * Sizes follow the kit's row heights: md 40, lg 48. One size per row.
 */

export type ButtonVariant = "primary" | "secondary" | "accent";

export const buttonTone: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white",
  secondary: "bg-raised text-ink",
  accent: "bg-accent text-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "lg",
  icon,
  className,
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  icon?: ReactNode;
  className?: string;
  download?: boolean;
}) {
  const external = /^(https?:|mailto:)/.test(href) || download;
  return (
    <GlassButton material="tinted" size={size} icon={icon} className={cn(buttonTone[variant], className)} asChild>
      {external ? (
        <a href={href} {...(download ? { download: "" } : { target: href.startsWith("mailto:") ? undefined : "_blank", rel: "noreferrer" })}>
          {children}
        </a>
      ) : (
        <Link href={href}>{children}</Link>
      )}
    </GlassButton>
  );
}
