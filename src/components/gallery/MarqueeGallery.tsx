"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { galleryTop, galleryBottom } from "@/lib/data";
import { useI18n } from "@/lib/content";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/ui/SplitWords";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function Row({
  images,
  baseVelocity,
  onOpen,
}: {
  images: string[];
  baseVelocity: number;
  onOpen: (src: string) => void;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const directionFactor = useRef(1);

  useAnimationFrame((_t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  const doubled = [...images, ...images];

  return (
    <div className="overflow-hidden">
      <motion.div className="flex gap-5 will-change-transform" style={{ x }}>
        {doubled.map((src, i) => (
          <motion.button
            key={i}
            data-cursor="hover"
            onClick={() => onOpen(src)}
            className="group relative h-[34vh] w-[clamp(260px,30vw,440px)] shrink-0 overflow-hidden rounded-2xl"
            whileHover={{ scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img
              layoutId={`gallery-${src}-${i}`}
              src={src}
              alt="Avanté gallery"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-obsidian/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="flex h-12 w-12 items-center justify-center rounded-full glass text-champagne">
                +
              </span>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}

export default function MarqueeGallery() {
  const { t } = useI18n();
  const s = t.s.gallery;
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="galeria" className="relative overflow-hidden bg-obsidian py-28 md:py-36">
      <div className="mx-auto mb-16 max-w-[1500px] px-6 md:px-12">
        <SectionLabel className="mb-8">{s.label}</SectionLabel>
        <h2 className="font-display text-5xl font-light leading-[1.02] text-ivory md:text-7xl lg:text-8xl">
          <SplitWords key={s.h1} text={s.h1} className="block" />
          <SplitWords key={s.h2} text={s.h2} className="text-gold" delay={0.1} />
        </h2>
      </div>

      <div className="flex flex-col gap-5">
        <Row images={galleryTop} baseVelocity={-2.2} onOpen={setActive} />
        <Row images={galleryBottom} baseVelocity={2.2} onOpen={setActive} />
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/90 p-6 backdrop-blur-xl"
          >
            <motion.img
              src={active}
              alt="Avanté"
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
            />
            <button
              onClick={() => setActive(null)}
              className="absolute right-8 top-8 flex h-12 w-12 items-center justify-center rounded-full glass text-xl text-ivory"
              aria-label="Close"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
