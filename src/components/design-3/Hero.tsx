"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { wedding, formatWeddingDate } from "@/config/wedding";
import { ensoPath } from "./InkDefs";

const EASE = [0.22, 1, 0.36, 1] as const;

const STROKES = [
  { d: ensoPath(196, -58, 302, 0.012), w: 30, o: 0.96 },
  { d: ensoPath(202, -56, 334, 0.018), w: 15, o: 0.9 },
  { d: ensoPath(186, -60, 344, 0.02), w: 4, o: 0.55 },
  { d: ensoPath(212, -54, 348, 0.016), w: 3, o: 0.45 },
  { d: ensoPath(194, -62, 352, 0.022), w: 2, o: 0.5 },
];

const SPLATTER = [
  [418, 120, 7],
  [436, 104, 3.5],
  [404, 96, 2.5],
  [446, 136, 2],
  [92, 352, 4],
  [70, 372, 2],
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [a, b] = wedding.partners;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ensoScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const ensoRotate = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden" aria-label="Save the date">
      {/* Masthead */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 2.4 }}
        className="absolute inset-x-0 top-0 z-10 flex items-start justify-between px-5 pt-6 sm:px-12 sm:pt-10"
      >
        <p className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.5em] text-ink-soft sm:text-[11px]">
          Save the Date
        </p>
        <p className="font-[family-name:var(--font-oldmincho)] text-sm leading-[1.8] tracking-[0.35em] text-ink [writing-mode:vertical-rl] sm:text-base">
          日輪刀 · 二振り
        </p>
      </motion.header>

      <motion.div className="absolute inset-0 flex items-center justify-center" style={{ opacity: fade }}>
        <motion.div className="relative aspect-square w-[min(122vw,64svh)] sm:w-[min(92vw,80svh)]" style={{ scale: ensoScale, rotate: ensoRotate }}>
          <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <g filter="url(#d3-brush)" fill="none" stroke="#121010" strokeLinecap="round">
              {STROKES.map((s, i) => (
                <motion.path
                  key={i}
                  d={s.d}
                  strokeWidth={s.w}
                  opacity={s.o}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.1, ease: [0.55, 0.05, 0.25, 1], delay: 0.3 + i * 0.04 }}
                />
              ))}
            </g>
            <g fill="#121010" filter="url(#d3-brush-fine)">
              {SPLATTER.map(([x, y, r], i) => (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={r}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.25, delay: i < 4 ? 0.32 : 2.25 }}
                />
              ))}
            </g>
          </svg>
        </motion.div>
      </motion.div>

      {/* Names inside the circle */}
      <motion.div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" style={{ opacity: fade }}>
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.55em" }}
          transition={{ duration: 2, ease: EASE, delay: 1.6 }}
          className="mb-4 font-[family-name:var(--font-zen)] text-[10px] uppercase text-vermilion sm:text-xs"
        >
          Two blades · One oath
        </motion.p>
        <h1 className="font-[family-name:var(--font-bodoni)] leading-[0.9] text-ink">
          <motion.span
            className="block text-[clamp(3.4rem,11vw,8.5rem)] italic"
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: EASE, delay: 1.2 }}
          >
            {a}
          </motion.span>
          <motion.span
            className="my-2 block font-[family-name:var(--font-oldmincho)] text-2xl text-vermilion sm:text-3xl"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 1.7 }}
          >
            <span aria-hidden>と</span>
            <span className="sr-only">and</span>
          </motion.span>
          <motion.span
            className="block text-[clamp(3.4rem,11vw,8.5rem)] italic"
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: EASE, delay: 1.45 }}
          >
            {b}
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 2.2 }}
          className="mt-6 font-[family-name:var(--font-bodoni)] text-lg tracking-[0.3em] text-ink sm:text-2xl"
        >
          {formatWeddingDate().toUpperCase()}
        </motion.p>

        {/* Hanko */}
        <motion.span
          aria-hidden
          initial={{ opacity: 0, scale: 1.8, rotate: -24 }}
          animate={{ opacity: 0.92, scale: 1, rotate: -7 }}
          transition={{ duration: 0.3, delay: 2.7, ease: [0.5, 0, 0.75, 0] }}
          className="absolute bottom-[14%] right-[8%] grid h-14 w-14 place-items-center rounded-md border-[3px] border-vermilion font-[family-name:var(--font-oldmincho)] text-2xl font-black text-vermilion sm:bottom-[18%] sm:right-[calc(50%-min(46vw,40svh))] sm:h-20 sm:w-20 sm:text-4xl"
        >
          誓
        </motion.span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 1.2 }}
        aria-hidden
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-[family-name:var(--font-zen)] text-[9px] uppercase tracking-[0.5em] text-ink-soft">Scroll to draw</span>
        <span className="h-10 w-px animate-[d3-drip_2.6s_ease-in-out_infinite] bg-ink" />
      </motion.div>
    </section>
  );
}
