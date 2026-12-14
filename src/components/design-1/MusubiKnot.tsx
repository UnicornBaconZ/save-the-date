"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { r2 } from "@/lib/random";

/* ── Awaji-musubi geometry ────────────────────────────────────────────────
 * A trefoil projection opened at its lowest lobe, with two tails that cross
 * beneath — the knot tied on Japanese wedding envelopes, "never undone".
 */
const S = 62;
const CX = 310;
const CY = 205;
const DELTA = 0.35;

type Pt = [number, number];
const trefoil = (t: number): Pt => [Math.sin(t) + 2 * Math.sin(2 * t), 2 * Math.cos(2 * t) - Math.cos(t)];
const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
const quad = (p0: Pt, c: Pt, p1: Pt, s: number): Pt => {
  const m = 1 - s;
  return [m * m * p0[0] + 2 * m * s * c[0] + s * s * p1[0], m * m * p0[1] + 2 * m * s * c[1] + s * s * p1[1]];
};

function buildCenterline(): Pt[] {
  const t0 = Math.PI - DELTA;
  const t1 = -Math.PI + DELTA;
  const start = trefoil(t0);
  const end = trefoil(t1);
  const pts: Pt[] = [];

  // Left-hand tail arrives from below-right.
  const tailIn = add(start, [1.45, 2.35]);
  const ctrlIn = add(start, [0.62, 0.86]);
  for (let i = 0; i < 40; i++) pts.push(quad(tailIn, ctrlIn, start, i / 40));

  const N = 420;
  for (let i = 0; i <= N; i++) pts.push(trefoil(t0 + ((t1 - t0) * i) / N));

  // Right-hand tail leaves towards below-left.
  const tailOut = add(end, [-1.45, 2.35]);
  const ctrlOut = add(end, [-0.62, 0.86]);
  for (let i = 1; i <= 40; i++) pts.push(quad(end, ctrlOut, tailOut, i / 40));

  return pts.map(([x, y]) => [CX + x * S, CY + y * S]);
}

function offsetPath(pts: Pt[], offset: number): Pt[] {
  return pts.map((p, i) => {
    const prev = pts[Math.max(0, i - 1)]!;
    const next = pts[Math.min(pts.length - 1, i + 1)]!;
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    return [p[0] - (dy / len) * offset, p[1] + (dx / len) * offset];
  });
}

const CENTER = buildCenterline();
const CHUNKS = 9;
const STRANDS = [-6, -3, 0, 3, 6];

const segment = (pts: Pt[]) => "M" + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join("L");

/** The knot is split into chunks so later passes cleanly overlap earlier ones. */
const CHUNK_PATHS = Array.from({ length: CHUNKS }, (_, c) => {
  const from = Math.floor((CENTER.length * c) / CHUNKS);
  const to = Math.min(CENTER.length, Math.floor((CENTER.length * (c + 1)) / CHUNKS) + 1);
  return {
    under: segment(CENTER.slice(from, to)),
    strands: STRANDS.map((o) => segment(offsetPath(CENTER, o).slice(from, to))),
  };
});

function Chunk({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const draw = useTransform(progress, [index / CHUNKS, (index + 1) / CHUNKS], [0, 1]);
  const vis = useTransform(draw, (v) => (v > 0.001 ? 1 : 0));
  const chunk = CHUNK_PATHS[index]!;
  return (
    <g>
      <motion.path d={chunk.under} stroke="#09080a" strokeWidth="21" fill="none" strokeLinecap="butt" style={{ pathLength: draw, opacity: vis }} />
      {chunk.strands.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="url(#d1-knot-grad)"
          strokeWidth={i === 2 ? 2.6 : 2.2}
          strokeLinecap="round"
          style={{ pathLength: draw, opacity: vis }}
        />
      ))}
    </g>
  );
}

export function MusubiKnot() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.45"] });
  const glow = useTransform(scrollYProgress, [0.75, 1], [0, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-sumi px-5 py-24 sm:px-10 sm:py-36" aria-labelledby="d1-musubi">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <div className="relative">
          <motion.div
            aria-hidden
            className="absolute inset-[10%] rounded-full blur-3xl"
            style={{ opacity: glow, background: "radial-gradient(circle, rgba(77,155,224,0.25), rgba(199,54,43,0.18) 50%, transparent 70%)" }}
          />
          <svg viewBox="0 0 620 520" className="relative h-auto w-full" role="img" aria-label="An awaji knot of water and flame being tied">
            <defs>
              <linearGradient id="d1-knot-grad" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="500" y2="0">
                <stop offset="0" stopColor="#4d9be0" />
                <stop offset="0.42" stopColor="#d8ecff" />
                <stop offset="0.58" stopColor="#ffe2c4" />
                <stop offset="1" stopColor="#e2452f" />
              </linearGradient>
            </defs>
            {CHUNK_PATHS.map((_, i) => (
              <Chunk key={i} index={i} progress={scrollYProgress} />
            ))}
          </svg>
        </div>

        <div>
          <p className="font-[family-name:var(--font-brush)] text-6xl leading-none text-washi sm:text-7xl">結び</p>
          <h2 id="d1-musubi" className="mt-5 font-[family-name:var(--font-zen)] text-[11px] uppercase tracking-[0.55em] text-shu">
            Musubi · The Binding Form
          </h2>
          <p className="mt-7 font-[family-name:var(--font-shippori)] text-xl leading-relaxed text-washi/90 sm:text-2xl">
            Water and flame — two breaths, one path.
          </p>
          <p className="mt-5 max-w-md font-[family-name:var(--font-shippori)] text-base leading-relaxed text-washi-dim">
            Tied in the <em>awaji</em> style, the knot that crowns Japanese wedding envelopes: once bound, its
            cords can never come undone.
          </p>
        </div>
      </div>
    </section>
  );
}
