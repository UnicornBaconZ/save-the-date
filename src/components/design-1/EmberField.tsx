"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface Ember {
  x: number;
  y: number;
  vy: number;
  sway: number;
  phase: number;
  size: number;
  life: number;
  ttl: number;
  ash: boolean;
}

/** Rising embers and drifting ash — a single fixed canvas, sprite-blitted for speed. */
export function EmberField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Pre-rendered glow sprite.
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sctx = sprite.getContext("2d")!;
    const g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,236,200,1)");
    g.addColorStop(0.18, "rgba(255,160,70,0.95)");
    g.addColorStop(0.45, "rgba(220,70,30,0.35)");
    g.addColorStop(1, "rgba(200,40,20,0)");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 64, 64);

    let w = 0;
    let h = 0;
    let embers: Ember[] = [];
    let raf = 0;
    let last = performance.now();

    const spawn = (initial: boolean): Ember => {
      const ash = Math.random() < 0.3;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 20,
        vy: ash ? 8 + Math.random() * 14 : 18 + Math.random() * 46,
        sway: 10 + Math.random() * 30,
        phase: Math.random() * Math.PI * 2,
        size: ash ? 1 + Math.random() * 1.6 : 4 + Math.random() * 9,
        life: 0,
        ttl: 6 + Math.random() * 10,
        ash,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(70, Math.round((w * h) / 22000));
      embers = Array.from({ length: target }, () => spawn(true));
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i]!;
        e.life += dt;
        e.y -= e.vy * dt;
        const x = e.x + Math.sin(e.phase + e.life * 1.3) * e.sway;
        const fade = Math.min(1, e.life / 1.2) * Math.max(0, 1 - e.life / e.ttl);
        if (e.y < -30 || e.life > e.ttl) {
          embers[i] = spawn(false);
          continue;
        }
        if (e.ash) {
          ctx.globalAlpha = 0.35 * fade;
          ctx.fillStyle = "#d9cfc0";
          ctx.fillRect(x, e.y, e.size, e.size);
        } else {
          const flicker = 0.65 + 0.35 * Math.sin(e.life * 9 + e.phase);
          ctx.globalAlpha = fade * flicker;
          ctx.drawImage(sprite, x - e.size, e.y - e.size, e.size * 2, e.size * 2);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 h-full w-full opacity-80 mix-blend-screen"
    />
  );
}
