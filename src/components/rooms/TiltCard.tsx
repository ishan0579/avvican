"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useI18n, type Content } from "@/lib/content";
import { setBooking } from "@/lib/booking";
import { scrollToId } from "@/lib/scroll";
import { formatCurrency } from "@/lib/utils";

type Room = Content["rooms"][number];

export default function TiltCard({ room, index }: { room: Room; index: number }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [9, -9]), {
    stiffness: 150,
    damping: 18,
  });
  const ry = useSpring(useTransform(px, [0, 1], [-9, 9]), {
    stiffness: 150,
    damping: 18,
  });

  // Glare follows the cursor
  const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(py, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(40% 60% at ${glareX} ${glareY}, rgba(228,207,160,0.35), transparent 70%)`;

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    setHover(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay: (index % 2) * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
      className="group relative"
    >
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={reset}
        onClick={() => {
          setBooking({ roomId: room.id });
          scrollToId("#reservar");
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            setBooking({ roomId: room.id });
            scrollToId("#reservar");
          }
        }}
        data-cursor="hover"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] cursor-pointer overflow-hidden rounded-[28px] border border-white/10 bg-charcoal"
      >
        {/* Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
          style={{ backgroundImage: `url(${room.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />

        {/* Cursor glare */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glare }}
        />

        {/* Top meta */}
        <div
          style={{ transform: "translateZ(40px)" }}
          className="absolute left-6 right-6 top-6 flex items-start justify-between"
        >
          <span className="rounded-full glass px-4 py-1.5 text-[0.62rem] uppercase tracking-luxury text-ivory/90">
            ◆ {room.location}
          </span>
          <span className="rounded-full glass px-4 py-1.5 text-[0.62rem] uppercase tracking-luxury text-champagne">
            {room.bed}
          </span>
        </div>

        {/* Content */}
        <div
          style={{ transform: "translateZ(60px)" }}
          className="absolute inset-x-0 bottom-0 p-7"
        >
          <p className="text-[0.7rem] uppercase tracking-luxury text-champagne">
            {room.tagline}
          </p>
          <h3 className="mt-2 font-display text-3xl font-light text-ivory">
            {room.name}
          </h3>

          {/* Amenities reveal */}
          <motion.div
            initial={false}
            animate={{ height: hover ? "auto" : 0, opacity: hover ? 1 : 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {room.amenities.map((a, i) => (
                <motion.li
                  key={a}
                  initial={{ opacity: 0, x: -10 }}
                  animate={hover ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: hover ? 0.1 + i * 0.06 : 0 }}
                  className="flex items-center gap-2 text-xs text-mist"
                >
                  <span className="h-1 w-1 rounded-full bg-champagne" />
                  {a}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <div className="mt-5 flex items-end justify-between">
            <div>
              <span className="text-[0.62rem] uppercase tracking-luxury text-mist">
                {t.s.rooms.from}
              </span>
              <p className="font-display text-2xl text-gold">
                {formatCurrency(room.price)}
                <span className="ml-1 text-sm text-mist">{t.s.rooms.perNight}</span>
              </p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-all duration-500 group-hover:bg-champagne group-hover:text-obsidian">
              →
            </span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
