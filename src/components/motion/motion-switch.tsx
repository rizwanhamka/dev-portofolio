"use client";

import { useEffect } from "react";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { setMotionPref, useMotionPref } from "@/lib/motion-pref";

/**
 * "Motion" on/off for the /motion page. While on, scrolling is smoothed with Lenis
 * (loaded only here, ~4 KB) and the scroll-linked animations run; off stands all of it down.
 */
export function MotionSwitch() {
  const pref = useMotionPref();

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.motion = pref;
    if (pref !== "full" || matchMedia("(pointer: coarse)").matches) return;

    let stop = false;
    let destroy = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (stop) return;
      const lenis = new Lenis({ lerp: 0.1, anchors: true, prevent: (node: HTMLElement) => !!node.closest("[role=dialog], [data-lenis-prevent]") });
      let raf = requestAnimationFrame(function loop(t) {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      });
      destroy = () => {
        cancelAnimationFrame(raf);
        lenis.destroy();
      };
    });
    return () => {
      stop = true;
      destroy();
    };
  }, [pref]);

  // Leaving /motion: the rest of the site does not use the attribute
  useEffect(() => () => void delete document.documentElement.dataset.motion, []);

  return <Switch label="Motion" checked={pref === "full"} onChange={(v: boolean) => setMotionPref(v ? "full" : "calm")} size="sm" color="#2547f4" labelSide="left" />;
}
