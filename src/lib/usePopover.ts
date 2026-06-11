"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type PopoverPos = {
  top: number;
  bottom: number;
  left: number;
  width: number;
  up: boolean;
};

/**
 * Anchors a portal popover to a trigger with fixed positioning, so it escapes
 * any `overflow:hidden` ancestor. Flips upward when there isn't room below.
 * All setState happens inside event callbacks (lint-safe, no effect-body setState).
 */
export function usePopover(estHeight = 320, minWidth = 220) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<PopoverPos | null>(null);

  const measure = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const up = spaceBelow < estHeight + 24 && r.top > spaceBelow;
    const width = Math.max(r.width, minWidth);
    let left = r.left;
    if (left + width > window.innerWidth - 12) left = window.innerWidth - 12 - width;
    if (left < 12) left = 12;
    setPos({
      top: r.bottom,
      bottom: window.innerHeight - r.top,
      left,
      width,
      up,
    });
  }, [estHeight, minWidth]);

  const openWith = useCallback(() => {
    measure();
    setOpen(true);
  }, [measure]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const reposition = () => measure();
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t) || popupRef.current?.contains(t)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, measure]);

  return { triggerRef, popupRef, open, setOpen, openWith, close, pos };
}
