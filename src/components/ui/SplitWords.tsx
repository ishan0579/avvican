"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

const container: Variants = {
  hidden: {},
  show: (custom: { delay: number; stagger: number }) => ({
    transition: {
      delayChildren: custom.delay,
      staggerChildren: custom.stagger,
    },
  }),
};

const word: Variants = {
  hidden: { y: "115%", opacity: 0, rotateZ: 4, filter: "blur(6px)" },
  show: {
    y: "0%",
    opacity: 1,
    rotateZ: 0,
    filter: "blur(0px)",
    transition: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
  },
};

/** Reveals each word from a clipped baseline with a blur-up — the hero signature. */
export default function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.08,
  once = true,
  as = "span",
}: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={cn("inline-block", className)}
      variants={container}
      custom={{ delay, stagger }}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.4 }}
      aria-label={text}
    >
      {text.split(" ").map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}
          aria-hidden
        >
          <motion.span variants={word} className="inline-block will-change-transform">
            {w}
            {i < text.split(" ").length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
