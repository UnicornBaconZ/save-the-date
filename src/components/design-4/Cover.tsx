"use client";

import { motion } from "motion/react";
import { wedding, formatWeddingDate } from "@/config/wedding";
import { focusLines, MangaBlade } from "@/components/manga/Art";

const LINES = focusLines(7, 620, 430, 230, 170);
const SLAM = [0.2, 1.4, 0.4, 1] as const;

/** Volume-one cover: series title, focus lines, a blade mid-swing, and the names. */
export function Cover() {
  const [a, b] = wedding.partners;
  return (
    <section className="relative h-[100svh] min-h-[640px] p-3 sm:p-5" aria-label="Save the date">
      <motion.div
        className="relative flex h-full overflow-hidden border-[4px] border-manga-ink bg-white"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.18, 1] }}
      >
        {/* Series spine */}
        <div className="relative z-10 flex w-[22vw] max-w-[180px] shrink-0 flex-col items-center justify-between bg-manga-ink py-6 text-white sm:w-[15vw]">
          <span className="font-[family-name:var(--font-anton)] text-sm tracking-[0.2em] sm:text-lg">VOL.1</span>
          <motion.h2
            className="font-[family-name:var(--font-dela)] text-[min(15vw,11svh)] leading-[1.02] [writing-mode:vertical-rl] sm:text-[min(8vw,12svh)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            結びの刃
          </motion.h2>
          <span className="hidden font-[family-name:var(--font-anton)] text-xs tracking-[0.35em] [writing-mode:vertical-rl] sm:block">
            BLADE OF BINDING
          </span>
        </div>

        {/* Artwork */}
        <div className="relative flex-1 overflow-hidden">
          <motion.svg
            viewBox="0 0 1240 860"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            aria-hidden
            initial={{ scale: 1.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect width="1240" height="860" fill="url(#mg-tone)" mask="url(#mg-mask-vignette)" opacity="0.6" />
            <path d={LINES} fill="#0d0d0d" />
            <circle cx="620" cy="430" r="210" fill="#fff" />
            <circle cx="620" cy="430" r="210" fill="url(#mg-tone-l)" mask="url(#mg-mask-down)" opacity="0.35" />
            <circle cx="620" cy="430" r="210" fill="none" stroke="#0d0d0d" strokeWidth="5" />
          </motion.svg>

          {/* Blade mid-swing through the moon */}
          <motion.div
            className="absolute left-1/2 top-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 sm:w-[86%]"
            initial={{ x: "40%", rotate: -38, opacity: 0 }}
            animate={{ x: "0%", rotate: -18, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.25, ease: [0.9, 0, 0.1, 1] }}
          >
            <MangaBlade className="h-auto w-full drop-shadow-[6px_6px_0_rgba(13,13,13,1)]" />
          </motion.div>

          {/* SFX */}
          <motion.span
            aria-hidden
            className="absolute left-[4%] top-[11%] font-[family-name:var(--font-dela)] text-[min(22vw,20svh)] leading-none text-white [-webkit-text-stroke:3px_#0d0d0d] [paint-order:stroke_fill] sm:left-[6%] sm:top-[6%]"
            initial={{ scale: 2.4, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: -10 }}
            transition={{ duration: 0.35, delay: 1.7, ease: SLAM }}
          >
            ドン
          </motion.span>

          {/* Chapter strip */}
          <motion.p
            className="absolute right-0 top-[5%] bg-manga-ink px-3 py-2 font-[family-name:var(--font-anton)] text-xs tracking-[0.2em] text-white sm:px-5 sm:text-base"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.5, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
          >
            第一話 · CHAPTER 1: SAVE THE DATE
          </motion.p>

          {/* Names */}
          <div className="absolute inset-x-0 bottom-[16%] flex flex-col items-center px-3 sm:bottom-[10%] sm:items-end sm:pr-[6%]">
            <h1 className="text-center font-[family-name:var(--font-anton)] uppercase leading-[0.86] text-manga-ink [-webkit-text-stroke:0.06em_#fff] [paint-order:stroke_fill] sm:text-right">
              <motion.span
                className="block text-[clamp(3.6rem,13vw,11rem)]"
                initial={{ scale: 1.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 2.4, ease: SLAM }}
              >
                {a}
              </motion.span>
              <motion.span
                className="block text-[clamp(2rem,6vw,4.5rem)] text-manga-red"
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: -8 }}
                transition={{ duration: 0.3, delay: 2.7, ease: SLAM }}
              >
                &amp;
              </motion.span>
              <motion.span
                className="block text-[clamp(3.6rem,13vw,11rem)]"
                initial={{ scale: 1.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 2.9, ease: SLAM }}
              >
                {b}
              </motion.span>
            </h1>
          </div>

          {/* Date tag */}
          <motion.div
            className="absolute bottom-[5%] left-[5%] rotate-[-4deg] border-[3px] border-manga-ink bg-manga-red px-4 py-2 shadow-[5px_5px_0_#0d0d0d] sm:px-6"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, delay: 3.2, ease: SLAM }}
          >
            <p className="font-[family-name:var(--font-anton)] text-2xl tracking-[0.06em] text-white sm:text-4xl">
              {formatWeddingDate().toUpperCase()}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
