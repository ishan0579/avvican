"use client";

import type Lenis from "lenis";

let lenisRef: Lenis | null = null;

/** Registered by SmoothScroll so programmatic scrolls use the same inertia engine. */
export function setLenis(l: Lenis | null) {
  lenisRef = l;
}

/** Smoothly scroll to a section by id (e.g. "#reservar" or "reservar"). */
export function scrollToId(id: string) {
  const sel = id.startsWith("#") ? id : `#${id}`;
  const el = document.querySelector(sel);
  if (!el) return;
  if (lenisRef) {
    lenisRef.scrollTo(el as HTMLElement, { offset: 0, duration: 1.5 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
