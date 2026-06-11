"use client";

import { useEffect, useRef } from "react";
import { useI18n } from "@/lib/content";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Pinned cinematic story rail. CSS-sticky handles pinning; a single GSAP
 * ScrollTrigger scrubs a timeline that cross-fades stacked scenes while each
 * incoming image settles from depth (scale 1.25 → 1). Captions parallax-drift.
 */
export default function StoryRail() {
  const { t } = useI18n();
  const scenes = t.scenes;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>(".scene-layer");

      // Initial states: first scene visible, rest hidden + zoomed in.
      layers.forEach((layer, i) => {
        const img = layer.querySelector(".scene-img");
        const caption = layer.querySelector(".scene-caption");
        gsap.set(layer, { autoAlpha: i === 0 ? 1 : 0 });
        gsap.set(img, { scale: i === 0 ? 1 : 1.25 });
        if (i !== 0) gsap.set(caption, { yPercent: 8, autoAlpha: 0 });
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      // First caption fades in at the very start.
      tl.fromTo(
        layers[0].querySelector(".scene-caption"),
        { yPercent: 8, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.3 },
        0,
      );

      for (let i = 1; i < layers.length; i++) {
        const prev = layers[i - 1];
        const cur = layers[i];
        const img = cur.querySelector(".scene-img");
        const prevCaption = prev.querySelector(".scene-caption");
        const caption = cur.querySelector(".scene-caption");
        const at = i;

        tl.to(prevCaption, { yPercent: -8, autoAlpha: 0, duration: 0.35 }, at - 0.35)
          .to(prev, { autoAlpha: 0, duration: 0.5 }, at)
          .to(cur, { autoAlpha: 1, duration: 0.5 }, at)
          .fromTo(img, { scale: 1.25 }, { scale: 1, duration: 0.9, ease: "power2.out" }, at)
          .fromTo(
            caption,
            { yPercent: 8, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 0.4 },
            at + 0.2,
          );
      }

      // Journey progress rail
      gsap.fromTo(
        ".rail-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    }, section);

    // Recompute once images/fonts settle.
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experiencias"
      className="relative"
      style={{ height: `${scenes.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {scenes.map((scene) => (
          <div key={scene.id} className="scene-layer absolute inset-0">
            {/* Image with depth settle */}
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="scene-img absolute inset-[-6%] bg-cover bg-center"
                style={{ backgroundImage: `url(${scene.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/60" />
              <div className="absolute inset-0 vignette" />
            </div>

            {/* Caption */}
            <div className="scene-caption absolute inset-0 flex items-center">
              <div className="mx-auto w-full max-w-[1500px] px-6 md:px-12">
                <div className="max-w-2xl">
                  <div className="mb-6 flex items-center gap-4">
                    <span className="font-display text-6xl text-champagne/40">
                      {scene.index}
                    </span>
                    <span className="text-[0.7rem] uppercase tracking-luxury text-champagne">
                      {scene.kicker}
                    </span>
                  </div>
                  <h3 className="font-display text-5xl font-light leading-[1.05] text-ivory md:text-7xl lg:text-8xl">
                    {scene.title}
                  </h3>
                  <p className="mt-8 max-w-md text-base leading-relaxed text-mist md:text-lg">
                    {scene.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Journey progress rail */}
        <div className="absolute right-6 top-1/2 z-30 hidden h-44 w-px -translate-y-1/2 bg-white/10 md:block">
          <div className="rail-fill absolute inset-x-0 top-0 h-full w-px origin-top bg-champagne" />
        </div>

        {/* Counter */}
        <div className="absolute bottom-10 left-6 z-30 flex items-center gap-3 md:left-12">
          <span className="text-xs uppercase tracking-luxury text-mist">
            {t.s.story.journey}
          </span>
          <span className="h-px w-12 bg-champagne/40" />
          <span className="text-xs text-champagne">
            {scenes.length} {t.s.story.chapters}
          </span>
        </div>
      </div>
    </section>
  );
}
