"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** SSR-safe "are we on the client yet" — false during SSR, true after hydration. */
export function useIsClient() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

/** SSR-safe media-query subscription with no setState-in-effect. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/* App-ready signal: flips true once the preloader curtain has fully lifted, so
   heavy work (the R3F particle field) doesn't compete with the reveal. */
let appReady = false;
const readyListeners = new Set<() => void>();

export function markAppReady() {
  if (appReady) return;
  appReady = true;
  readyListeners.forEach((fn) => fn());
}

export function useAppReady() {
  return useSyncExternalStore(
    (cb) => {
      readyListeners.add(cb);
      return () => readyListeners.delete(cb);
    },
    () => appReady,
    () => false,
  );
}

/** Deterministic PRNG (mulberry32) — pure, lint-safe replacement for Math.random in render. */
export function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
