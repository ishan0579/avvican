"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useIsClient, useMediaQuery, useAppReady, mulberry32 } from "@/lib/hooks";

function Particles({ count = 900 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  // Random positions + per-particle drift seeds
  const { positions, seeds } = useMemo(() => {
    const rand = mulberry32(0x9e37);
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 14;
      positions[i * 3 + 1] = (rand() - 0.5) * 9;
      positions[i * 3 + 2] = (rand() - 0.5) * 6;
      seeds[i] = rand() * Math.PI * 2;
    }
    return { positions, seeds };
  }, [count]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state) => {
    const pts = ref.current;
    if (!pts) return;
    const t = state.clock.elapsedTime;
    const pos = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += Math.sin(t * 0.35 + seeds[i]) * 0.0016;
      arr[i * 3] += Math.cos(t * 0.25 + seeds[i]) * 0.0012;
    }
    pos.needsUpdate = true;

    // Gentle parallax toward cursor
    pts.rotation.y = THREE.MathUtils.lerp(pts.rotation.y, mouse.current.x * 0.18, 0.04);
    pts.rotation.x = THREE.MathUtils.lerp(pts.rotation.x, -mouse.current.y * 0.12, 0.04);
    pts.position.x = THREE.MathUtils.lerp(pts.position.x, mouse.current.x * viewport.width * 0.02, 0.05);
  });

  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,244,214,1)");
    g.addColorStop(0.3, "rgba(228,207,160,0.7)");
    g.addColorStop(1, "rgba(200,169,106,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }, []);

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        map={texture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        opacity={0.85}
      />
    </points>
  );
}

export default function ParticleField() {
  const isClient = useIsClient();
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const ready = useAppReady();

  // R3F Canvas is client-only; skip for reduced-motion users; and wait until the
  // preloader curtain has lifted so the GPU isn't busy during the reveal.
  if (!isClient || reduce || !ready) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
