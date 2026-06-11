"use client";

import { useSyncExternalStore } from "react";

export type Lang = "es" | "en" | "fr" | "de" | "it";

export const LANGS: readonly Lang[] = ["es", "en", "fr", "de", "it"];

const KEY = "avvican-lang";
const listeners = new Set<() => void>();

function read(): Lang {
  if (typeof window === "undefined") return "es";
  const v = localStorage.getItem(KEY);
  return v && (LANGS as readonly string[]).includes(v) ? (v as Lang) : "es";
}

export function setLang(l: Lang) {
  if (typeof window !== "undefined") {
    localStorage.setItem(KEY, l);
    document.documentElement.lang = l;
  }
  listeners.forEach((fn) => fn());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (typeof window !== "undefined") window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    if (typeof window !== "undefined") window.removeEventListener("storage", cb);
  };
}

/**
 * Reads the active language. Uses useSyncExternalStore so SSR renders "es" and
 * the client reconciles to the stored value WITHOUT a hydration mismatch.
 */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "es");
}
