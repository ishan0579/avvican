"use client";

import { motion } from "framer-motion";
import { useI18n, localeOf } from "@/lib/content";
import { useBooking, setBooking } from "@/lib/booking";
import { scrollToId } from "@/lib/scroll";
import Select from "@/components/ui/Select";
import DateField from "@/components/ui/DateField";

export default function BookingWidget() {
  const { t, lang } = useI18n();
  const w = t.s.widget;
  const b = t.s.booking;
  const locale = localeOf(lang);
  const { destIndex, checkin, checkout, guests } = useBooking();

  const cell =
    "group relative flex flex-col items-start gap-1.5 px-6 py-4 text-left transition-colors duration-300 hover:bg-white/[0.05]";
  const label = "text-[0.62rem] uppercase tracking-luxury text-champagne";

  const destinationOptions = t.destinations.map((d, i) => ({ value: i, label: d }));
  const guestOptions = Array.from({ length: 8 }, (_, i) => ({
    value: i + 1,
    label: `${i + 1} ${i + 1 === 1 ? b.guestSingular : b.guestPlural}`,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, filter: "blur(14px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.2, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-4xl rounded-[28px] glass p-2 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]"
    >
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
        <div className={cell}>
          <span className={label}>{w.destination}</span>
          <Select
            value={destIndex}
            options={destinationOptions}
            onChange={(v) => setBooking({ destIndex: Number(v) })}
            ariaLabel={w.destination}
          />
        </div>

        <div className={cell}>
          <span className={label}>{w.checkin}</span>
          <DateField
            value={checkin}
            onChange={(v) => setBooking({ checkin: v })}
            placeholder={w.addDate}
            locale={locale}
          />
        </div>

        <div className={cell}>
          <span className={label}>{w.checkout}</span>
          <DateField
            value={checkout}
            min={checkin || undefined}
            onChange={(v) => setBooking({ checkout: v })}
            placeholder={w.addDate}
            locale={locale}
          />
        </div>

        <div className={cell}>
          <span className={label}>{w.guests}</span>
          <Select
            value={guests}
            options={guestOptions}
            onChange={(v) => setBooking({ guests: Number(v) })}
            ariaLabel={w.guests}
          />
        </div>

        {/* Search */}
        <div className="col-span-2 flex items-stretch p-2 md:col-span-4 lg:col-span-1">
          <button
            type="button"
            onClick={() => scrollToId("#reservar")}
            data-cursor="hover"
            className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-champagne px-8 py-4 text-xs font-semibold uppercase tracking-luxury text-obsidian transition-colors duration-500 hover:bg-champagne-light"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              className="transition-transform duration-500 group-hover:rotate-12"
            >
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M21 21l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {w.search}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
