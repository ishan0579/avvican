"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 48 },
  down: { y: -48 },
  left: { x: 48 },
  right: { x: -48 },
  none: {},
};

/** Generic on-enter reveal with a luxury ease and optional blur-up. */
export default function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  blur = true,
  amount = 0.3,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  delay?: number;
  blur?: boolean;
  amount?: number;
  once?: boolean;
}) {
  const variants: Variants = {
    hidden: {
      opacity: 0,
      ...offset[direction],
      filter: blur ? "blur(10px)" : "blur(0px)",
    },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay },
    },
  };

  return (
    <motion.div
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}
