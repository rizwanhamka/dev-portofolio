"use client";

import { GlassToaster } from "@/components/liquid-glass/glass-toast";

/** One toaster for the whole site, top right. Call `toast()` from any client component. */
export function Toaster() {
  return <GlassToaster />;
}
