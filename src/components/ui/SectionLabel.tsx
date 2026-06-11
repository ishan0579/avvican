"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Small tracked-out gold kicker with a drawing hairline — the section "chapter mark". */
export default function SectionLabel({
  children,
  className,
  align = "left",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      className={cn(
        "flex items-center gap-4",
        align === "center" && "justify-center",
        className,
      )}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8 }}
    >
      <motion.span
        className="block h-px bg-champagne/60"
        initial={{ width: 0 }}
        whileInView={{ width: 40 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.65, 0.05, 0, 1] }}
      />
      <span className="text-[0.7rem] uppercase tracking-luxury text-champagne">
        {children}
      </span>
      {align === "center" && (
        <motion.span
          className="block h-px bg-champagne/60"
          initial={{ width: 0 }}
          whileInView={{ width: 40 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.65, 0.05, 0, 1] }}
        />
      )}
    </motion.div>
  );
}
