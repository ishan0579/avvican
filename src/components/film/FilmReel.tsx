"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useI18n } from "@/lib/content";
import { media } from "@/lib/data";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitWords from "@/components/ui/SplitWords";
import Reveal from "@/components/ui/Reveal";

/**
 * Destination film — the Gran Canaria 4K drone reel, framed in the house
 * glass aesthetic. It autoplays muted on loop as a silent ambient film
 * (no play button); the player only mounts once scrolled into view, so it
 * never loads or plays offscreen. A discreet corner control lets visitors
 * opt into sound.
 */
export default function FilmReel() {
  const { t } = useI18n();
  const f = t.s.film;

  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(frameRef, { once: true, amount: 0.3 });
  const [loaded, setLoaded] = useState(false);
  const [muted, setMuted] = useState(true);

  const src =
    `https://www.youtube-nocookie.com/embed/${media.filmId}` +
    `?autoplay=1&mute=${muted ? 1 : 0}&loop=1&playlist=${media.filmId}` +
    `&controls=0&modestbranding=1&playsinline=1&rel=0&disablekb=1&fs=0&iv_load_policy=3`;

  return (
    <section id="destino" className="relative overflow-hidden bg-obsidian py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <SectionLabel className="mb-8">{f.label}</SectionLabel>
        <h2 className="mb-12 font-display text-5xl font-light leading-[1.02] text-ivory md:text-7xl lg:text-8xl">
          <SplitWords key={f.h1} text={f.h1} className="block" />
          <SplitWords key={f.h2} text={f.h2} className="text-gold" delay={0.1} />
        </h2>

        <Reveal>
          <div
            ref={frameRef}
            className="group relative aspect-video w-full overflow-hidden rounded-[28px] border border-champagne/15 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]"
          >
            {/* Poster — keeps the frame filled until the player fades in. */}
            <img
              src={media.filmPoster}
              alt="Gran Canaria"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/30 to-transparent" />

            {inView && (
              <motion.div
                key={muted ? "muted" : "sound"}
                initial={{ opacity: 0 }}
                animate={{ opacity: loaded ? 1 : 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                {/* Overscan + non-interactive: crops YouTube's title bar, logo
                    and controls so the film blends as a clean 16:9 backdrop. */}
                <iframe
                  src={src}
                  title="Gran Canaria 4K — AVVICAN"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  loading="lazy"
                  onLoad={() => setLoaded(true)}
                  className="absolute inset-0 h-full w-full scale-[1.25]"
                />
              </motion.div>
            )}

            {/* Sound toggle (muted autoplay → optional opt-in audio). */}
            {inView && (
              <button
                type="button"
                data-cursor="hover"
                onClick={() => {
                  setLoaded(false);
                  setMuted((m) => !m);
                }}
                aria-label={muted ? "Unmute film" : "Mute film"}
                className="absolute bottom-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full glass text-champagne transition-colors hover:text-champagne-light"
              >
                {muted ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                    <path d="M17 9l4 4m0-4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                    <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
