"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { useMediaQuery, markAppReady } from "@/lib/hooks";
import { useI18n } from "@/lib/content";

const LETTERS = "AVVICAN".split("");

export default function Preloader() {
  const { t } = useI18n();
  const p = t.s.preloader;
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  // Drive the % counter + hold the curtain, lock scroll while loading.
  useEffect(() => {
    const html = document.documentElement;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);

    // Count up (fast for reduced-motion users), then lift the curtain.
    const controls = animate(0, 100, {
      duration: reduce ? 0.3 : 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setCount(Math.round(v)),
    });
    const t = setTimeout(() => setLoading(false), reduce ? 600 : 2600);
    // Safety net: never strand the heavy work if the exit callback is missed.
    const fallback = setTimeout(markAppReady, reduce ? 1200 : 4200);
    return () => {
      controls.stop();
      clearTimeout(t);
      clearTimeout(fallback);
    };
  }, [reduce]);

  // Release scroll the moment the curtain begins to lift.
  useEffect(() => {
    if (!loading) document.documentElement.style.overflow = "";
  }, [loading]);

  return (
    <AnimatePresence onExitComplete={markAppReady}>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-obsidian"
          style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: reduce ? 0.3 : 1, ease: [0.83, 0, 0.17, 1] }}
        >
          {/* Ambient glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,169,106,0.12),transparent_65%)]" />

          {/* Top label */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="absolute left-6 top-6 text-[0.6rem] uppercase tracking-luxury text-champagne md:left-12 md:top-10"
          >
            {p.top}
          </motion.span>

          {/* Brand wordmark — letters rise from a clip */}
          <h1 className="relative flex font-display text-[clamp(3rem,14vw,9rem)] font-light leading-none text-ivory">
            {LETTERS.map((l, i) => (
              <span key={i} className="overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 0.25 + i * 0.07,
                    duration: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="mt-4 text-xs uppercase tracking-luxury text-mist"
          >
            {p.tagline}
          </motion.p>

          {/* Progress line synced to the counter */}
          <div className="mt-10 h-px w-[min(72vw,340px)] overflow-hidden bg-white/10">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-champagne-deep to-champagne-light"
              style={{ scaleX: count / 100 }}
            />
          </div>

          {/* Counter */}
          <div className="absolute bottom-6 right-6 flex items-end gap-1 md:bottom-10 md:right-12">
            <span className="font-display text-6xl font-light leading-none text-gold md:text-8xl">
              {count}
            </span>
            <span className="mb-1 text-xl text-champagne md:mb-2">%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
