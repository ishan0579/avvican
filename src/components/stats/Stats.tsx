"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/content";
import Counter from "./Counter";

export default function Stats() {
  const { t } = useI18n();
  const stats = t.stats;
  return (
    <section className="relative overflow-hidden bg-obsidian py-28 md:py-36">
      {/* Ambient gold glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,169,106,0.08),transparent_65%)]" />

      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="grid grid-cols-2 gap-y-14 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.9,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col items-center text-center"
            >
              <span className="font-display text-5xl font-light text-gold drop-shadow-[0_0_24px_rgba(200,169,106,0.25)] md:text-7xl">
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  decimals={"decimals" in s ? (s.decimals as number) : 0}
                />
              </span>
              <motion.span
                className="mt-4 h-px bg-champagne/50"
                initial={{ width: 0 }}
                whileInView={{ width: 36 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4 + i * 0.08 }}
              />
              <span className="mt-4 text-xs uppercase tracking-luxury text-mist">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
