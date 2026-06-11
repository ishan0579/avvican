"use client";

import { useI18n } from "@/lib/content";
import { properties } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/ui/SplitWords";
import Reveal from "@/components/ui/Reveal";
import PropertyTiltCard from "./PropertyTiltCard";

/**
 * The full, real AVVICAN catalogue — all 27 vacation rentals with their
 * actual Avaibook photos and specs, shown in the cinematic tilt-card design.
 * Each card opens the live booking engine (bookonline.pro).
 */
export default function PropertiesGrid() {
  const { t } = useI18n();
  const s = t.s.homes;

  return (
    <section id="viviendas" className="relative bg-obsidian py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel className="mb-8">{s.label}</SectionLabel>
            <h2 className="font-display text-5xl font-light leading-[1.02] text-ivory md:text-7xl lg:text-8xl">
              <SplitWords key={s.h1} text={s.h1} className="block" />
              <SplitWords key={s.h2} text={s.h2} className="text-gold" delay={0.1} />
            </h2>
          </div>
          <Reveal direction="up" delay={0.2} className="max-w-sm">
            <p className="text-base leading-relaxed text-mist">{s.intro}</p>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p, i) => (
            <PropertyTiltCard key={p.id} p={p} tag={s.tag} book={s.book} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
