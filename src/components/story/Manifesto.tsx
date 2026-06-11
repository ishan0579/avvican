"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useI18n } from "@/lib/content";
import SectionLabel from "@/components/ui/SectionLabel";

function withGold(line: string, word: string) {
  if (!word || !line.includes(word)) return line;
  const i = line.indexOf(word);
  return (
    <>
      {line.slice(0, i)}
      <span className="text-gold">{word}</span>
      {line.slice(i + word.length)}
    </>
  );
}

export default function Manifesto() {
  const { t } = useI18n();
  const m = t.s.manifesto;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);

  return (
    <section className="relative bg-obsidian py-40 md:py-56">
      <div ref={ref} className="mx-auto max-w-5xl px-6 text-center">
        <SectionLabel align="center" className="mb-12">
          {m.label}
        </SectionLabel>

        <motion.h2
          className="font-display text-4xl font-light leading-[1.15] text-ivory md:text-6xl lg:text-7xl"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {m.lines.map((line) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "110%" },
                  show: {
                    y: "0%",
                    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                {withGold(line, m.goldWord)}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <motion.div
          className="mx-auto mt-16 h-px bg-gradient-to-r from-transparent via-champagne to-transparent"
          style={{ width: lineWidth }}
        />
      </div>
    </section>
  );
}
