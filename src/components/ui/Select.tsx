"use client";

import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { usePopover } from "@/lib/usePopover";
import { useIsClient } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export type Option = { value: number | string; label: string };

export default function Select({
  value,
  options,
  onChange,
  ariaLabel,
  className,
}: {
  value: number | string;
  options: Option[];
  onChange: (v: number | string) => void;
  ariaLabel?: string;
  className?: string;
}) {
  const isClient = useIsClient();
  const estH = Math.min(options.length * 44 + 14, 304);
  const { triggerRef, popupRef, open, setOpen, openWith, pos } = usePopover(estH, 220);
  const selected = options.find((o) => String(o.value) === String(value));

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-cursor="hover"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => (open ? setOpen(false) : openWith())}
        className={cn(
          "flex w-full items-center justify-between gap-2 text-sm text-ivory/90",
          className,
        )}
      >
        <span className="truncate">{selected?.label}</span>
        <motion.svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0 text-champagne"
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && pos && (
              <motion.div
                ref={popupRef}
                role="listbox"
                initial={{ opacity: 0, y: pos.up ? 8 : -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: pos.up ? 8 : -8, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "fixed",
                  left: pos.left,
                  width: pos.width,
                  ...(pos.up ? { bottom: pos.bottom + 8 } : { top: pos.top + 8 }),
                }}
                className="z-[95] max-h-[304px] origin-top overflow-auto rounded-2xl glass-solid p-1.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.95)]"
              >
                {options.map((o) => {
                  const active = String(o.value) === String(value);
                  return (
                    <button
                      key={o.value}
                      type="button"
                      role="option"
                      aria-selected={active}
                      data-cursor="hover"
                      onClick={() => {
                        onChange(o.value);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-sm transition-colors duration-200",
                        active
                          ? "bg-white/10 text-champagne-light"
                          : "text-ivory/80 hover:bg-white/5 hover:text-ivory",
                      )}
                    >
                      <span className="truncate">{o.label}</span>
                      {active && <span className="text-champagne">✓</span>}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
