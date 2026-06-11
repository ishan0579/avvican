"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { usePopover } from "@/lib/usePopover";
import { useIsClient } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromISO = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);

// Jan 1 2024 was a Monday → build Monday-first weekday labels for the locale.
const weekdayLabels = (locale: string) =>
  Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { weekday: "short" }).format(new Date(2024, 0, 1 + i)),
  );

export default function DateField({
  value,
  onChange,
  min,
  placeholder,
  locale = "es-ES",
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  min?: string;
  placeholder: string;
  locale?: string;
  className?: string;
}) {
  const isClient = useIsClient();
  const { triggerRef, popupRef, open, setOpen, openWith, pos } = usePopover(380, 300);
  const [view, setView] = useState(() => startOfMonth(value ? fromISO(value) : new Date()));

  const year = view.getFullYear();
  const month = view.getMonth();
  const startDow = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [];
  for (let i = 0; i < startDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const todayISO = toISO(new Date());
  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(view);
  const display = value
    ? new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short", year: "numeric" }).format(fromISO(value))
    : placeholder;

  const openCalendar = () => {
    if (open) {
      setOpen(false);
      return;
    }
    setView(startOfMonth(value ? fromISO(value) : new Date()));
    openWith();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-cursor="hover"
        aria-label={placeholder}
        onClick={openCalendar}
        className={cn(
          "flex w-full items-center justify-between gap-2 text-sm",
          value ? "text-ivory/90" : "text-mist/70",
          className,
        )}
      >
        <span className="truncate">{display}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0 text-champagne">
          <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && pos && (
              <motion.div
                ref={popupRef}
                initial={{ opacity: 0, y: pos.up ? 8 : -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: pos.up ? 8 : -8, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "fixed",
                  left: pos.left,
                  width: 300,
                  ...(pos.up ? { bottom: pos.bottom + 8 } : { top: pos.top + 8 }),
                }}
                className="z-[95] rounded-3xl glass-solid p-4 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)]"
              >
                {/* Header */}
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="font-display text-lg capitalize text-ivory">{monthLabel}</span>
                  <div className="flex gap-1">
                    <CalNav onClick={() => setView(new Date(year, month - 1, 1))} label="‹" />
                    <CalNav onClick={() => setView(new Date(year, month + 1, 1))} label="›" />
                  </div>
                </div>

                {/* Weekday row */}
                <div className="grid grid-cols-7 gap-1 px-1">
                  {weekdayLabels(locale).map((w, i) => (
                    <span key={i} className="py-1 text-center text-[0.6rem] uppercase tracking-wider text-mist/60">
                      {w.slice(0, 2)}
                    </span>
                  ))}
                </div>

                {/* Days */}
                <div className="grid grid-cols-7 gap-1 p-1">
                  {cells.map((d, i) => {
                    if (!d) return <span key={`e${i}`} />;
                    const iso = toISO(d);
                    const selected = iso === value;
                    const disabled = !!min && iso < min;
                    const isToday = iso === todayISO;
                    return (
                      <button
                        key={iso}
                        type="button"
                        disabled={disabled}
                        data-cursor={disabled ? undefined : "hover"}
                        onClick={() => {
                          onChange(iso);
                          setOpen(false);
                        }}
                        className={cn(
                          "flex h-9 items-center justify-center rounded-full text-sm transition-colors duration-150",
                          disabled && "cursor-not-allowed text-mist/25",
                          !disabled && !selected && "text-ivory/80 hover:bg-white/8 hover:text-ivory",
                          selected && "bg-champagne font-medium text-obsidian",
                          isToday && !selected && "text-champagne",
                        )}
                      >
                        {d.getDate()}
                      </button>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="mt-2 flex items-center justify-between border-t border-white/10 px-2 pt-3">
                  <button
                    type="button"
                    data-cursor="hover"
                    onClick={() => {
                      onChange("");
                      setOpen(false);
                    }}
                    className="text-xs uppercase tracking-luxury text-mist transition-colors hover:text-ivory"
                  >
                    {locale.startsWith("es") ? "Borrar" : "Clear"}
                  </button>
                  <button
                    type="button"
                    data-cursor="hover"
                    onClick={() => {
                      const t = todayISO;
                      if (!min || t >= min) {
                        onChange(t);
                        setOpen(false);
                      } else {
                        setView(startOfMonth(new Date()));
                      }
                    }}
                    className="text-xs uppercase tracking-luxury text-champagne transition-colors hover:text-champagne-light"
                  >
                    {locale.startsWith("es") ? "Hoy" : "Today"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

function CalNav({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      data-cursor="hover"
      onClick={onClick}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-ivory/80 transition-colors hover:border-champagne hover:text-champagne"
    >
      {label}
    </button>
  );
}
