"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { PaletteProject } from "./palette";

// The palette's code loads on first open, so it costs nothing until someone presses ⌘K
const Palette = dynamic(() => import("./palette").then((m) => m.Palette), { ssr: false });

const EVENT = "palette:open";
export const openPalette = () => window.dispatchEvent(new Event(EVENT));

export function PaletteTrigger({ projects }: { projects: PaletteProject[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const show = () => {
      setMounted(true);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setMounted(true);
        setOpen((o) => !o);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener(EVENT, show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(EVENT, show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return mounted ? <Palette open={open} onClose={() => setOpen(false)} projects={projects} /> : null;
}
