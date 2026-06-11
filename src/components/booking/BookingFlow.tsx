"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n, localeOf } from "@/lib/content";
import { useBooking, setBooking } from "@/lib/booking";
import { cn, formatCurrency, unsplash } from "@/lib/utils";
import SectionLabel from "@/components/ui/SectionLabel";
import Select from "@/components/ui/Select";
import DateField from "@/components/ui/DateField";

const CLEANING_FEE = 75;
const TAX_RATE = 0.07; // IGIC — Impuesto General Indirecto Canario

const slide = {
  enter: { opacity: 0, x: 40, filter: "blur(8px)" },
  center: { opacity: 1, x: 0, filter: "blur(0px)" },
  exit: { opacity: 0, x: -40, filter: "blur(8px)" },
};

export default function BookingFlow() {
  const { t, lang } = useI18n();
  const b = t.s.booking;
  const rooms = t.rooms;
  const destinations = t.destinations;
  const locale = localeOf(lang);

  const { destIndex, checkin, checkout, guests, roomId } = useBooking();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const room = rooms.find((r) => r.id === roomId) ?? rooms[0];
  const destination = destinations[destIndex] ?? destinations[0];

  const nights = useMemo(() => {
    if (!checkin || !checkout) return 0;
    const d = (new Date(checkout).getTime() - new Date(checkin).getTime()) / 86400000;
    return d > 0 ? Math.round(d) : 0;
  }, [checkin, checkout]);

  const subtotal = nights * room.price;
  const tax = Math.round((subtotal + CLEANING_FEE) * TAX_RATE);
  const total = nights > 0 ? subtotal + CLEANING_FEE + tax : 0;

  const canNext = step === 0 ? !!checkin && !!checkout && nights > 0 : true;
  const nightWord = (n: number) => (n === 1 ? b.nightSingular : b.nightPlural);

  return (
    <section id="reservar" className="relative overflow-hidden bg-obsidian py-28 md:py-40">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${unsplash("1582719508461-905c673771fd", 2000)})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/80 to-obsidian" />

      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 gap-16 px-6 md:px-12 lg:grid-cols-[1fr_1.1fr]">
        {/* Editorial side */}
        <div className="flex flex-col justify-center">
          <SectionLabel className="mb-8">{b.label}</SectionLabel>
          <h2 className="font-display text-5xl font-light leading-[1.02] text-ivory md:text-7xl lg:text-8xl">
            {b.h} <span className="text-gold">{b.hGold}</span>
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed text-mist">{b.intro}</p>

          <div className="mt-12 space-y-5">
            {b.benefits.map(([title, desc]) => (
              <div key={title} className="flex items-start gap-4">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-champagne/40 text-[0.6rem] text-champagne">
                  ✓
                </span>
                <div>
                  <p className="text-sm text-ivory">{title}</p>
                  <p className="text-xs text-mist">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form card */}
        <div className="rounded-[32px] glass-dark p-7 md:p-10">
          {/* Progress */}
          <div className="mb-10 flex items-center gap-3">
            {b.steps.map((label, i) => (
              <div key={label} className="flex flex-1 flex-col gap-2">
                <div className="h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full bg-champagne"
                    initial={false}
                    animate={{ width: i <= step ? "100%" : "0%" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span
                  className={cn(
                    "text-[0.62rem] uppercase tracking-luxury transition-colors",
                    i <= step ? "text-champagne" : "text-mist/60",
                  )}
                >
                  {`0${i + 1} · ${label}`}
                </span>
              </div>
            ))}
          </div>

          <div className="relative min-h-[20rem]">
            <AnimatePresence mode="wait">
              {/* STEP 1 */}
              {step === 0 && (
                <motion.div
                  key="s1"
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <Field label={b.destination}>
                    <Select
                      value={destIndex}
                      options={destinations.map((d, i) => ({ value: i, label: d }))}
                      onChange={(v) => setBooking({ destIndex: Number(v) })}
                      ariaLabel={b.destination}
                      className="text-base"
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label={b.arrival}>
                      <DateField
                        value={checkin}
                        onChange={(v) => setBooking({ checkin: v })}
                        placeholder={b.arrival}
                        locale={locale}
                        className="text-base"
                      />
                    </Field>
                    <Field label={b.departure}>
                      <DateField
                        value={checkout}
                        min={checkin || undefined}
                        onChange={(v) => setBooking({ checkout: v })}
                        placeholder={b.departure}
                        locale={locale}
                        className="text-base"
                      />
                    </Field>
                  </div>
                  <Field label={b.guests}>
                    <div className="flex items-center justify-between">
                      <span className="text-base text-ivory">
                        {guests} {guests === 1 ? b.guestSingular : b.guestPlural}
                      </span>
                      <div className="flex items-center gap-3">
                        <Stepper onClick={() => setBooking({ guests: Math.max(1, guests - 1) })}>
                          −
                        </Stepper>
                        <Stepper onClick={() => setBooking({ guests: Math.min(8, guests + 1) })}>
                          +
                        </Stepper>
                      </div>
                    </div>
                  </Field>
                </motion.div>
              )}

              {/* STEP 2 */}
              {step === 1 && (
                <motion.div
                  key="s2"
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  {rooms.map((r) => (
                    <button
                      key={r.id}
                      data-cursor="hover"
                      onClick={() => setBooking({ roomId: r.id })}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-2xl border p-3 text-left transition-all duration-400",
                        roomId === r.id
                          ? "border-champagne/70 bg-white/[0.05]"
                          : "border-white/10 hover:border-white/25",
                      )}
                    >
                      <div
                        className="h-16 w-20 shrink-0 rounded-xl bg-cover bg-center"
                        style={{ backgroundImage: `url(${r.image})` }}
                      />
                      <div className="flex-1">
                        <p className="font-display text-xl text-ivory">{r.name}</p>
                        <p className="text-xs text-mist">
                          {r.size} · {r.guests}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-gold">{formatCurrency(r.price)}</p>
                        <p className="text-[0.6rem] uppercase tracking-luxury text-mist">
                          {b.perNight}
                        </p>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}

              {/* STEP 3 */}
              {step === 2 && (
                <motion.div
                  key="s3"
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label={b.fullName}>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={b.namePh}
                        className="w-full bg-transparent text-base text-ivory outline-none placeholder:text-mist/40"
                      />
                    </Field>
                    <Field label={b.email}>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={b.emailPh}
                        className="w-full bg-transparent text-base text-ivory outline-none placeholder:text-mist/40"
                      />
                    </Field>
                  </div>

                  <div className="rounded-2xl border border-white/10 p-5">
                    <Summary label={room.name} value={destination} />
                    <Summary
                      label={`${formatCurrency(room.price)} × ${nights} ${nightWord(nights)}`}
                      value={formatCurrency(subtotal)}
                    />
                    <Summary label={b.cleaning} value={formatCurrency(CLEANING_FEE)} />
                    <Summary label={b.tax} value={formatCurrency(tax)} />
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-sm uppercase tracking-luxury text-mist">
                        {b.total}
                      </span>
                      <AnimatePresence mode="popLayout">
                        <motion.span
                          key={total}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="font-display text-3xl text-gold"
                        >
                          {formatCurrency(total)}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer / live price + nav */}
          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
            <div>
              <p className="text-[0.62rem] uppercase tracking-luxury text-mist">
                {nights > 0
                  ? `${nights} ${nightWord(nights)} · ${b.approx}`
                  : b.pickDates}
              </p>
              <p className="font-display text-2xl text-ivory">
                {formatCurrency(total)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {step > 0 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  data-cursor="hover"
                  className="rounded-full px-5 py-3 text-xs uppercase tracking-luxury text-mist transition-colors hover:text-ivory"
                >
                  {b.back}
                </button>
              )}
              <button
                onClick={() => (step < 2 ? setStep((s) => s + 1) : null)}
                disabled={!canNext}
                data-cursor="hover"
                className={cn(
                  "rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-luxury transition-all duration-500",
                  canNext
                    ? "bg-champagne text-obsidian hover:bg-champagne-light"
                    : "cursor-not-allowed bg-white/10 text-mist",
                )}
              >
                {step < 2 ? b.cont : b.confirm}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block rounded-2xl border border-white/10 px-5 py-4 transition-colors focus-within:border-champagne/60">
      <span className="mb-1.5 block text-[0.6rem] uppercase tracking-luxury text-champagne">
        {label}
      </span>
      {children}
    </label>
  );
}

function Stepper({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor="hover"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-ivory transition-colors hover:border-champagne hover:text-champagne"
    >
      {children}
    </button>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 text-sm">
      <span className="text-mist">{label}</span>
      <span className="text-ivory">{value}</span>
    </div>
  );
}
