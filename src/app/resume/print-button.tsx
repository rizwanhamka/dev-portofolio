"use client";

import { Printer } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass";

export function PrintButton() {
  return (
    <GlassButton material="tinted" size="md" className="bg-ink text-white" onClick={() => window.print()}>
      <Printer size={16} strokeWidth={1.5} />
      Print or save as PDF
    </GlassButton>
  );
}
