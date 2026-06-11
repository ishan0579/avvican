"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { unsplash } from "@/lib/utils";
import { useI18n } from "@/lib/content";
import SplitWords from "@/components/ui/SplitWords";
import MagneticButton from "@/components/ui/MagneticButton";
import BookingWidget from "./BookingWidget";
import ParticleField from "./ParticleField";

export default function Hero() {
  const { t } = useI18n();
  const h = t.s.hero;
  const ref = useRef<HTMLElement>(null);

  // Scroll-driven parallax for the cinematic backdrop
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.32]);
  // Content drifts UP (never over the widget below) and fades out.
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Cursor-driven ambient light
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const lx = useSpring(mx, { stiffness: 60, damping: 20 });
  const ly = useSpring(my, { stiffness: 60, damping: 20 });
  const light = useTransform(
    [lx, ly],
    ([x, y]) =>
      `radial-gradient(60% 60% at ${x}% ${y}%, rgba(200,169,106,0.22), transparent 70%)`,
  );

  const onMove = (e: React.MouseEvent) => {
    mx.set((e.clientX / window.innerWidth) * 100);
    my.set((e.clientY / window.innerHeight) * 100);
  };

  return (
    <section
      ref={ref}
      id="top"
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      {/* ── Cinematic backdrop (Ken-Burns; drop a <video> source here for live footage) ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <div
          className="ken-burns absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${unsplash("1582719478250-c89cae4dc85b", 2400)})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/30 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/40" />
        <div className="absolute inset-0 vignette" />
      </motion.div>

      {/* Cursor light */}
      <motion.div className="absolute inset-0 z-10" style={{ background: light }} />

      {/* Gold particles */}
      <ParticleField />

      {/* ── Foreground content (flex-1, centered, never collides with the widget) ── */}
      <motion.div
        className="relative z-30 flex flex-1 flex-col items-center justify-center px-6 pb-6 pt-28 text-center sm:pt-32"
        style={{ y: contentY, opacity: fade }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mb-5 flex items-center gap-3 sm:mb-8 sm:gap-4"
        >
          <span className="h-px w-6 bg-champagne/60 sm:w-10" />
          <span className="text-[0.6rem] uppercase tracking-luxury text-champagne sm:text-[0.7rem]">
            {h.kicker}
          </span>
          <span className="h-px w-6 bg-champagne/60 sm:w-10" />
        </motion.div>

        <h1 className="font-display text-[clamp(2.75rem,12vw,9.5rem)] font-light leading-[0.92] tracking-tight text-ivory">
          <SplitWords key={h.l1} text={h.l1} delay={0.5} className="block" />
          <span className="block">
            <SplitWords key={h.l2a} text={h.l2a} delay={0.75} className="text-gold" />{" "}
            <SplitWords key={h.l2b} text={h.l2b} delay={1.0} className="text-gold" />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, filter: "blur(8px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 1.3, duration: 1.2 }}
          className="mt-5 max-w-md text-balance text-sm leading-relaxed text-mist sm:mt-8 sm:max-w-xl sm:text-base md:text-lg"
        >
          {h.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8 flex flex-col items-center gap-3 sm:mt-11 sm:flex-row sm:gap-4"
        >
          <MagneticButton href="#reservar">{h.cta1}</MagneticButton>
          <MagneticButton href="#experiencias" variant="ghost">
            <span className="flex items-center gap-3">
              {h.cta2}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 text-champagne">
                ↓
              </span>
            </span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Booking widget — in normal flow at the bottom, so it can never overlap content */}
      <div className="relative z-40 w-full px-4 pb-6 sm:px-6 sm:pb-10">
        <div className="mx-auto flex max-w-4xl justify-center">
          <BookingWidget />
        </div>
      </div>
    </section>
  );
}
