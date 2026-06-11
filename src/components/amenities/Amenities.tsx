"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/content";
import { cn } from "@/lib/utils";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/ui/SplitWords";
import RippleCanvas from "./RippleCanvas";

function Overlay({ kind, hint }: { kind: string; hint: string }) {
  if (kind === "ripple") {
    return (
      <>
        <RippleCanvas className="absolute inset-0 h-full w-full" />
        <span className="absolute bottom-6 left-6 text-[0.62rem] uppercase tracking-luxury text-ivory/70">
          {hint}
        </span>
      </>
    );
  }
  if (kind === "breathe") {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="animate-[breathe_6s_ease-in-out_infinite] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(228,207,160,0.5),transparent_70%)] blur-md" />
        <div className="absolute h-24 w-24 rounded-full border border-champagne/40 animate-[breathe_6s_ease-in-out_infinite]" />
      </div>
    );
  }
  if (kind === "energy") {
    return (
      <div className="absolute inset-0 flex items-end justify-center gap-2 p-12">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className="w-1.5 rounded-full bg-gradient-to-t from-champagne-deep to-champagne-light"
            animate={{ height: ["12%", "70%", "28%", "90%", "20%"] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.08,
            }}
            style={{ height: "20%" }}
          />
        ))}
      </div>
    );
  }
  if (kind === "float") {
    return (
      <div className="absolute inset-0">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-champagne-light"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
            animate={{ y: [0, -24, 0], opacity: [0.2, 1, 0.2] }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    );
  }
  // reveal
  return (
    <motion.div
      className="absolute inset-0 bg-champagne"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "top" }}
    />
  );
}

export default function Amenities() {
  const { t } = useI18n();
  const s = t.s.amenities;
  const amenities = t.amenities;
  const [active, setActive] = useState(0);
  const current = amenities[active];

  return (
    <section id="amenities" className="relative bg-charcoal py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <SectionLabel className="mb-8">{s.label}</SectionLabel>
        <h2 className="mb-16 font-display text-5xl font-light leading-[1.02] text-ivory md:text-7xl lg:text-8xl">
          <SplitWords key={s.h1} text={s.h1} className="block" />
          <SplitWords key={s.h2} text={s.h2} className="text-gold" delay={0.1} />
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr]">
          {/* List */}
          <div className="flex flex-col">
            {amenities.map((a, i) => (
              <button
                key={a.id}
                data-cursor="hover"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group flex items-center justify-between border-b border-white/10 py-7 text-left transition-colors duration-500",
                  active === i ? "text-ivory" : "text-mist hover:text-ivory/80",
                )}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={cn(
                      "font-display text-base transition-colors",
                      active === i ? "text-champagne" : "text-mist/50",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span className="font-display text-3xl font-light md:text-5xl">
                    {a.name}
                  </span>
                </div>
                <motion.span
                  animate={{ x: active === i ? 0 : -8, opacity: active === i ? 1 : 0 }}
                  className="text-champagne"
                >
                  →
                </motion.span>
              </button>
            ))}
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="mt-8 max-w-sm text-base leading-relaxed text-mist"
              >
                {current.desc}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Stage */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${current.image})` }}
                />
                <div className="absolute inset-0 bg-obsidian/30" />
                <Overlay kind={current.kind} hint={s.ripple} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
