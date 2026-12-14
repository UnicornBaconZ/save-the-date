"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface Petal {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  rot: number;
  vr: number;
  flip: number;
  vf: number;
  color: string;
}

interface Mote {
  x: number;
  y: number;
  phase: number;
  speed: number;
  r: number;
}

const COLORS = ["#c8a2c8", "#e9ddf5", "#9b72cf", "#e8c7dc", "#b896dd"];

/** Drifting wisteria petals and soft fireflies, with a breeze that follows the cursor. */
export function PetalField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const glow = document.createElement("canvas");
    glow.width = glow.height = 48;
    const g = glow.getContext("2d")!;
    const grad = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    grad.addColorStop(0, "rgba(255,249,240,1)");
    grad.addColorStop(0.2, "rgba(216,190,136,0.8)");
    grad.addColorStop(1, "rgba(216,190,136,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 48, 48);

    let w = 0;
    let h = 0;
    let petals: Petal[] = [];
    let motes: Mote[] = [];
    let raf = 0;
    let last = performance.now();
    let wind = 0;
    let pointerX = 0.5;

    const spawn = (initial: boolean): Petal => ({
      x: Math.random() * w * 1.2 - w * 0.1,
      y: initial ? Math.random() * h : -20,
      vy: 14 + Math.random() * 26,
      vx: -6 + Math.random() * 12,
      size: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 1.6,
      flip: Math.random() * Math.PI * 2,
      vf: 1.5 + Math.random() * 2.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = (w * h) / 1e6;
      petals = Array.from({ length: Math.min(46, Math.round(16 + area * 22)) }, () => spawn(true));
      motes = Array.from({ length: Math.min(26, Math.round(8 + area * 12)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        phase: Math.random() * Math.PI * 2,
        speed: 0.15 + Math.random() * 0.35,
        r: 6 + Math.random() * 10,
      }));
    };

    const onPointer = (e: PointerEvent) => {
      pointerX = e.clientX / Math.max(1, w);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      // Gentle gusts, nudged towards the side the cursor sits on.
      const targetWind = Math.sin(t * 0.25) * 14 + (pointerX - 0.5) * 30;
      wind += (targetWind - wind) * 0.02;

      ctx.clearRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";
      for (const m of motes) {
        const x = m.x + Math.sin(t * m.speed + m.phase) * 40;
        const y = m.y + Math.cos(t * m.speed * 0.8 + m.phase) * 30;
        ctx.globalAlpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.4 + m.phase * 3));
        ctx.drawImage(glow, x - m.r, y - m.r, m.r * 2, m.r * 2);
      }

      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i]!;
        p.y += p.vy * dt;
        p.x += (p.vx + wind + Math.sin(t + p.flip) * 8) * dt;
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;
        if (p.y > h + 20 || p.x < -60 || p.x > w + 60) {
          petals[i] = spawn(false);
          continue;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.cos(p.flip), 1);
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.quadraticCurveTo(p.size * 0.9, -p.size * 0.2, 0, p.size);
        ctx.quadraticCurveTo(-p.size * 0.9, -p.size * 0.2, 0, -p.size);
        ctx.fill();
        ctx.restore();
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
    window.addEventListener("pointermove", onPointer);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
