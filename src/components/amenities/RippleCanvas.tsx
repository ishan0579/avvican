"use client";

import { useEffect, useRef } from "react";

type Ripple = { x: number; y: number; r: number; a: number };

/** Lightweight pointer-driven water ripple — expanding champagne rings over a stage. */
export default function RippleCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let ripples: Ripple[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let last = 0;
    const add = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 60) return;
      last = now;
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 4,
        a: 0.5,
      });
      if (ripples.length > 40) ripples.shift();
    };
    canvas.addEventListener("pointermove", add);

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      ripples = ripples.filter((rp) => rp.a > 0.01);
      for (const rp of ripples) {
        rp.r += 1.6;
        rp.a *= 0.96;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(228, 207, 160, ${rp.a})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(200, 169, 106, ${rp.a * 0.5})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", add);
    };
  }, []);

  return <canvas ref={ref} className={className} />;
}
