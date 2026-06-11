"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { type Property } from "@/lib/data";

const MotionLink = motion.create(Link);

/**
 * The original cinematic card design (3D tilt + cursor glare + glass pills),
 * adapted to a real AVVICAN property. The whole card links to the property's
 * own page on AVVICAN (/property/[id]) via client-side routing — no third party.
 */
export default function PropertyTiltCard({
  p,
  tag,
  book,
  index,
}: {
  p: Property;
  tag: string;
  book: string;
  index: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hover, setHover] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [9, -9]), {
    stiffness: 150,
    damping: 18,
  });
  const ry = useSpring(useTransform(px, [0, 1], [-9, 9]), {
    stiffness: 150,
    damping: 18,
  });

  // Glare follows the cursor
  const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(py, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(40% 60% at ${glareX} ${glareY}, rgba(228,207,160,0.35), transparent 70%)`;

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    setHover(false);
  };

  const topRight =
    typeof p.size === "number"
      ? `${p.size} m²`
      : typeof p.guests === "number"
        ? `${p.guests} ✦`
        : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
      className="group relative"
    >
      <MotionLink
        ref={ref}
        href={`/property/${p.id}`}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={reset}
        data-cursor="hover"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative block aspect-[4/5] cursor-pointer overflow-hidden rounded-[28px] border border-white/10 bg-charcoal"
      >
        {/* Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
          style={{ backgroundImage: `url(${p.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />

        {/* Cursor glare */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glare }}
        />

        {/* Top meta */}
        <div
          style={{ transform: "translateZ(40px)" }}
          className="absolute left-6 right-6 top-6 flex items-start justify-between gap-3"
        >
          <span className="rounded-full glass px-4 py-1.5 text-[0.62rem] uppercase tracking-luxury text-ivory/90">
            ◆ {p.town}
          </span>
          {topRight && (
            <span className="shrink-0 rounded-full glass px-4 py-1.5 text-[0.62rem] uppercase tracking-luxury text-champagne">
              {topRight}
            </span>
          )}
        </div>

        {/* Content */}
        <div
          style={{ transform: "translateZ(60px)" }}
          className="absolute inset-x-0 bottom-0 p-7"
        >
          <p className="text-[0.7rem] uppercase tracking-luxury text-champagne">
            {tag}
          </p>
          <h3 className="mt-2 font-display text-3xl font-light leading-tight text-ivory">
            {p.name}
          </h3>

          {/* Specs reveal on hover */}
          <motion.div
            initial={false}
            animate={{ height: hover ? "auto" : 0, opacity: hover ? 1 : 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              {typeof p.guests === "number" && (
                <Spec icon={<UserIcon />} value={p.guests} />
              )}
              {typeof p.beds === "number" && (
                <Spec icon={<BedIcon />} value={p.beds} />
              )}
              {typeof p.baths === "number" && (
                <Spec icon={<BathIcon />} value={p.baths} />
              )}
            </ul>
          </motion.div>

          <div className="mt-5 flex items-end justify-between">
            <span className="text-[0.7rem] uppercase tracking-luxury text-champagne transition-colors group-hover:text-champagne-light">
              {book}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-all duration-500 group-hover:bg-champagne group-hover:text-obsidian">
              →
            </span>
          </div>
        </div>
      </MotionLink>
    </motion.div>
  );
}

function Spec({ icon, value }: { icon: React.ReactNode; value: number }) {
  return (
    <li className="flex items-center gap-1.5 text-xs text-mist">
      <span className="text-champagne/70">{icon}</span>
      {value}
    </li>
  );
}

/* ── Inline spec icons (language-independent) ────────────────────── */

function UserIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BedIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 8v9M3 12h18v5M21 12v5M21 12a3 3 0 00-3-3h-5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 12h16v2a4 4 0 01-4 4H8a4 4 0 01-4-4v-2zM6 12V6a2 2 0 012-2c1 0 1.6.5 1.8 1.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
