"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin champagne progress bar pinned to the very top edge of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-0.5 origin-left bg-gradient-to-r from-champagne-deep via-champagne-light to-champagne"
    />
  );
}
