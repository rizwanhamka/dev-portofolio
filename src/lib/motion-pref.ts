import { useSyncExternalStore } from "react";

/**
 * The /motion page's "Motion: full / calm" switch.
 * Defaults to calm when the system asks for reduced motion; a choice made on the page is remembered.
 * Sets html[data-motion] so CSS can stand the scroll animations down.
 */
export type MotionPref = "full" | "calm";

const KEY = "motion-pref";
const EVENT = "motion-pref";
const QUERY = "(prefers-reduced-motion: reduce)";

function read(): MotionPref {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "full" || v === "calm") return v;
  } catch {}
  return window.matchMedia(QUERY).matches ? "calm" : "full";
}

function subscribe(cb: () => void) {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    m.removeEventListener("change", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export function setMotionPref(v: MotionPref) {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  document.documentElement.dataset.motion = v;
  window.dispatchEvent(new Event(EVENT));
}

export function useMotionPref(): MotionPref {
  return useSyncExternalStore(subscribe, read, () => "full");
}
