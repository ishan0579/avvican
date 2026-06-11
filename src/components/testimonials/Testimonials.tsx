"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/content";
import { cn } from "@/lib/utils";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Testimonials() {
  const { t: content } = useI18n();
  const testimonials = content.testimonials;
  const s = content.s.testimonials;
  const n = testimonials.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((p) => (p + 1) % n), [n]);
  const prev = () => setIndex((p) => (p - 1 + n) % n);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5200);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <section className="relative overflow-hidden bg-charcoal py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="flex flex-col items-center text-center">
          <SectionLabel align="center" className="mb-8">
            {s.label}
          </SectionLabel>
          <h2 className="mb-20 font-display text-5xl font-light leading-[1.02] text-ivory md:text-7xl">
            {s.h} <span className="text-gold">{s.hGold}</span>
          </h2>
        </div>

        {/* Deck */}
        <div
          className="relative mx-auto h-[26rem] max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {testimonials.map((t, i) => {
            const pos = (i - index + n) % n;
            const visible = pos < 3;
            return (
              <motion.figure
                key={t.name}
                drag={pos === 0 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -90) next();
                  else if (info.offset.x > 90) prev();
                }}
                animate={{
                  y: pos * 22,
                  scale: 1 - pos * 0.06,
                  opacity: visible ? 1 - pos * 0.22 : 0,
                  zIndex: n - pos,
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "absolute inset-x-0 top-0 mx-auto h-full max-w-2xl rounded-[28px] border border-white/10 bg-[#131316] p-10 shadow-[0_30px_90px_-50px_rgba(0,0,0,0.95)] md:p-14",
                  pos === 0 ? "cursor-grab active:cursor-grabbing" : "pointer-events-none",
                )}
                data-cursor={pos === 0 ? "hover" : undefined}
              >
                <motion.div
                  className="flex h-full flex-col justify-between"
                  animate={{ opacity: pos === 0 ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                <span className="font-display text-7xl leading-none text-champagne/50">
                  &ldquo;
                </span>
                <blockquote className="-mt-6 font-display text-2xl font-light leading-snug text-ivory md:text-3xl">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm text-ivory">{t.name}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-champagne">
                      {t.title}
                    </p>
                  </div>
                </figcaption>
                </motion.div>
              </motion.figure>
            );
          })}
        </div>

        {/* Controls */}
        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            data-cursor="hover"
            aria-label="Previous"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            ←
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === index ? "w-8 bg-champagne" : "w-1.5 bg-white/25",
                )}
              />
            ))}
          </div>
          <button
            onClick={next}
            data-cursor="hover"
            aria-label="Next"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
