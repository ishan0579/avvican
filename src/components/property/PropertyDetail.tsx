"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/content";
import { brand, type Property } from "@/lib/data";
import { cn } from "@/lib/utils";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/layout/Cursor";
import Footer from "@/components/layout/Footer";
import Testimonials from "@/components/testimonials/Testimonials";
import LanguageToggle from "@/components/layout/LanguageToggle";
import SectionLabel from "@/components/ui/SectionLabel";

/**
 * On-site property detail page: real photo gallery (with lightbox), the
 * facts, and the shared testimonials — all on AVVICAN (no third-party
 * redirect). Booking routes to the on-site enquiry flow.
 */
export default function PropertyDetail({ property }: { property: Property }) {
  const { t } = useI18n();
  const d = t.s.detail;
  const tag = t.s.homes.tag;
  const imgs = property.images;
  const [lb, setLb] = useState<number | null>(null);

  const close = useCallback(() => setLb(null), []);
  const prev = useCallback(
    () => setLb((i) => (i === null ? i : (i - 1 + imgs.length) % imgs.length)),
    [imgs.length],
  );
  const next = useCallback(
    () => setLb((i) => (i === null ? i : (i + 1) % imgs.length)),
    [imgs.length],
  );

  const specs = [
    typeof property.guests === "number" && { icon: <UserIcon />, label: d.guests, value: property.guests },
    typeof property.beds === "number" && { icon: <BedIcon />, label: d.bedrooms, value: property.beds },
    typeof property.baths === "number" && { icon: <BathIcon />, label: d.bathrooms, value: property.baths },
    typeof property.size === "number" && { icon: <AreaIcon />, label: d.size, value: `${property.size} m²` },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string | number }[];

  return (
    <SmoothScroll>
      <Cursor />

      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
          <Link
            href="/"
            data-cursor="hover"
            className="font-display text-2xl tracking-[0.25em] text-ivory"
          >
            {brand.name}
          </Link>
          <div className="flex items-center gap-5">
            <LanguageToggle className="hidden md:flex" />
            <Link
              href="/#viviendas"
              data-cursor="hover"
              className="flex items-center gap-2 rounded-full glass px-5 py-2.5 text-[0.7rem] uppercase tracking-luxury text-ivory/85 transition-colors hover:text-champagne"
            >
              ← {d.back}
            </Link>
          </div>
        </div>
      </header>

      <main className="relative">
        {/* Title + gallery */}
        <section className="mx-auto max-w-[1500px] px-6 pt-28 md:px-12 md:pt-36">
          <p className="text-[0.7rem] uppercase tracking-luxury text-champagne">
            {tag} · {property.town}
          </p>
          <h1 className="mt-3 font-display text-5xl font-light leading-[1.03] text-ivory md:text-7xl">
            {property.name}
          </h1>

          {specs.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-mist">
              {specs.map((s) => (
                <span key={s.label} className="flex items-center gap-2">
                  <span className="text-champagne/70">{s.icon}</span>
                  <span className="text-ivory">{s.value}</span> {s.label}
                </span>
              ))}
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {imgs.map((src, i) => (
              <button
                key={i}
                data-cursor="hover"
                onClick={() => setLb(i)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl bg-charcoal",
                  i === 0 ? "aspect-[16/10] sm:col-span-3" : "aspect-[4/3]",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${property.name} — ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-obsidian/0 transition-colors duration-500 group-hover:bg-obsidian/20" />
              </button>
            ))}
          </div>
        </section>

        {/* Details + booking */}
        <section className="mx-auto grid max-w-[1500px] gap-12 px-6 py-20 md:grid-cols-[1.5fr_1fr] md:px-12 md:py-28">
          <div className="space-y-14">
            {/* Overview */}
            <div>
              <SectionLabel className="mb-6">{d.overview}</SectionLabel>
              <p className="max-w-2xl text-base leading-relaxed text-mist md:text-lg">
                {d.overviewLead}{" "}
                <span className="text-ivory">{property.town}</span>, Gran Canaria. {d.overviewTail}
              </p>
            </div>

            {/* Facts */}
            {specs.length > 0 && (
              <div>
                <SectionLabel className="mb-6">{d.details}</SectionLabel>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {specs.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                    >
                      <span className="text-champagne">{s.icon}</span>
                      <p className="mt-3 font-display text-2xl text-ivory">{s.value}</p>
                      <p className="text-[0.6rem] uppercase tracking-luxury text-mist">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Included */}
            <div>
              <SectionLabel className="mb-6">{d.includedLabel}</SectionLabel>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {d.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-sm text-ivory"
                  >
                    <span className="text-champagne">
                      <CheckIcon />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Location */}
            <div className="flex flex-wrap items-center gap-2 text-sm text-mist">
              <span className="text-champagne/70">
                <PinIcon />
              </span>
              <span className="text-[0.7rem] uppercase tracking-luxury text-champagne">
                {d.location}:
              </span>
              {property.town} · {brand.location}
            </div>
          </div>

          {/* Booking aside */}
          <aside className="h-fit rounded-[28px] glass-dark p-8 md:sticky md:top-24">
            <p className="text-[0.65rem] uppercase tracking-luxury text-champagne">{tag}</p>
            <h2 className="mt-2 font-display text-3xl font-light text-ivory">
              {property.name}
            </h2>
            <p className="mt-1 text-sm text-mist">{property.town}</p>

            {specs.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-y border-white/10 py-5 text-xs text-mist">
                {specs.map((s) => (
                  <span key={s.label} className="flex items-center gap-1.5">
                    <span className="text-champagne/70">{s.icon}</span>
                    <span className="text-ivory">{s.value}</span> {s.label}
                  </span>
                ))}
              </div>
            )}

            <Link
              href="/#reservar"
              data-cursor="hover"
              className="mt-6 flex w-full items-center justify-center rounded-full bg-champagne px-8 py-4 text-xs font-semibold uppercase tracking-luxury text-obsidian transition-colors hover:bg-champagne-light"
            >
              {d.book}
            </Link>
            <div className="mt-6 border-t border-white/10 pt-6 text-sm">
              <p className="text-mist">{d.contact}</p>
              <a
                href={brand.emailHref}
                data-cursor="hover"
                className="mt-2 block text-ivory transition-colors hover:text-champagne"
              >
                {brand.email}
              </a>
              <a
                href={brand.phoneHref}
                data-cursor="hover"
                className="block text-ivory transition-colors hover:text-champagne"
              >
                {brand.phone}
              </a>
            </div>
            <p className="mt-6 text-[0.58rem] uppercase tracking-luxury text-mist/60">
              {d.ref} · #{property.id}
            </p>
          </aside>
        </section>

        <Testimonials />
      </main>

      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {lb !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/95 p-6 backdrop-blur-xl"
          >
            <motion.img
              key={lb}
              src={imgs[lb]}
              alt={property.name}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
              className="absolute left-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full glass text-ivory"
            >
              ←
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
              className="absolute right-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full glass text-ivory"
            >
              →
            </button>
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full glass text-xl text-ivory"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </SmoothScroll>
  );
}

/* ── Inline icons ────────────────────────────────────────────────── */

function UserIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BedIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 8v9M3 12h18v5M21 12v5M21 12a3 3 0 00-3-3h-5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 12h16v2a4 4 0 01-4 4H8a4 4 0 01-4-4v-2zM6 12V6a2 2 0 012-2c1 0 1.6.5 1.8 1.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
      <path d="M8.5 12.2l2.3 2.3 4.7-4.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
