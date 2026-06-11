"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "ghost";
  strength?: number;
};

/** A button/link that magnetically drifts toward the cursor with a gold sheen. */
export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  variant = "solid",
  strength = 0.4,
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 15, mass: 0.4 });
  const y = useSpring(my, { stiffness: 200, damping: 15, mass: 0.4 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * strength);
    my.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const base =
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 text-xs font-medium uppercase tracking-luxury transition-colors duration-500";
  const variants = {
    solid: "bg-champagne text-obsidian hover:bg-champagne-light",
    outline:
      "border border-champagne/40 text-ivory hover:border-champagne hover:text-champagne-light",
    ghost: "text-ivory/80 hover:text-champagne-light",
  };

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-3">{children}</span>
      {variant === "solid" && (
        <span className="absolute inset-0 z-0 translate-y-full bg-gradient-to-t from-champagne-deep to-champagne-light transition-transform duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] group-hover:translate-y-0" />
      )}
    </>
  );

  const style = { x, y } as const;
  const cls = cn(base, variants[variant], className);

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={cls}
        style={style}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        onClick={onClick}
        data-cursor="hover"
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={cls}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      data-cursor="hover"
    >
      {inner}
    </motion.button>
  );
}
