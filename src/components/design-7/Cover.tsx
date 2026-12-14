"use client";

import { useMemo, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { wedding, formatWeddingDate } from "@/config/wedding";
import { focusLines } from "@/components/manga/Art";
import { r2 } from "@/lib/random";
import { Blade } from "./Katana";
import { MangaCrow } from "./MangaCrow";

const LINES = focusLines(7, 620, 430, 230, 170);
const SLAM = [0.2, 1.4, 0.4, 1] as const;

// Timeline (seconds)
const SWING = 1.25;
const IMPACT = SWING + 0.36;

// The blade pivots at its pommel and swings from pointing up to its resting
// angle — steeper on a tall phone screen so it still cuts across the moon.
const FROM = -95;
const REST_WIDE = -18;
const REST_TALL = -32;

const WIDE = "(min-width: 640px)";
const subscribeWide = (cb: () => void) => {
  const mql = window.matchMedia(WIDE);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

/** Speed arcs around the pivot (pivot at 0,500 in a 1000×1000 box). */
function arcs(rest: number) {
  return [
    [985, 6],
    [945, 11],
    [890, 4],
    [820, 8],
    [730, 3],
    [610, 2],
  ].map(([r, w]) => {
    const p = (deg: number) => {
      const a = (deg * Math.PI) / 180;
      return `${r2(r! * Math.cos(a))} ${r2(500 + r! * Math.sin(a))}`;
    };
    return { d: `M${p(FROM)} A${r} ${r} 0 0 1 ${p(rest)}`, w: w! };
  });
}

/** Volume-one cover: series title, focus lines, a full sword swing, and the names. */
export function Cover() {
  const [a, b] = wedding.partners;
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => true);
  const REST = wide ? REST_WIDE : REST_TALL;
  const ARCS = useMemo(() => arcs(REST), [REST]);
  return (
    <section className="relative h-[100svh] min-h-[640px] px-5 pb-5 pt-[9svh] sm:px-10 sm:pb-8 sm:pt-[12svh]" aria-label="Save the date">
      <motion.div
        className="relative flex h-full overflow-hidden border-[4px] border-manga-ink bg-white"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.18, 1] }}
      >
        {/* Series spine */}
        <div className="relative z-10 flex w-[22vw] max-w-[180px] shrink-0 flex-col items-center justify-between bg-manga-ink py-6 text-white sm:w-[15vw]">
          <span className="font-[family-name:var(--font-anton)] text-sm tracking-[0.2em] sm:text-lg">VOL.1</span>
          <motion.h2
            className="font-[family-name:var(--font-dela)] text-[min(15vw,11svh)] leading-[1.02] [writing-mode:vertical-rl] sm:text-[min(8vw,12svh)]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            結びの刃
          </motion.h2>
          <span className="hidden font-[family-name:var(--font-anton)] text-xs tracking-[0.35em] [writing-mode:vertical-rl] sm:block">
            BLADE OF BINDING
          </span>
        </div>

        {/* Artwork — shakes once when the blade lands */}
        <motion.div
          className="relative flex-1 overflow-hidden"
          animate={{ x: [0, 0, -10, 8, -5, 2, 0], y: [0, 0, 6, -4, 2, 0, 0] }}
          transition={{ duration: 0.4, delay: IMPACT, times: [0, 0.01, 0.2, 0.4, 0.6, 0.8, 1] }}
        >
          <motion.svg
            viewBox="0 0 1240 860"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            aria-hidden
            initial={{ scale: 1.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect width="1240" height="860" fill="url(#mg-tone)" mask="url(#mg-mask-vignette)" opacity="0.6" />
            <path d={LINES} fill="#0d0d0d" />
            <circle cx="620" cy="430" r="210" fill="#fff" />
            <circle cx="620" cy="430" r="210" fill="url(#mg-tone-l)" mask="url(#mg-mask-down)" opacity="0.35" />
            <circle cx="620" cy="430" r="210" fill="none" stroke="#0d0d0d" strokeWidth="5" />
          </motion.svg>

          {/* The crow crosses the moon with its news */}
          <motion.div
            aria-hidden
            className="absolute left-full top-[30%] w-[26%] sm:top-[34%] sm:w-[13%]"
            initial={{ x: "0%", y: "0%" }}
            animate={{ x: ["0%", "-420%", "-900%"], y: ["0%", "-30%", "10%"] }}
            transition={{ duration: 3.4, delay: 3.6, ease: "linear" }}
          >
            <MangaCrow className="h-auto w-full drop-shadow-[0_0_1.5px_#fff]" />
          </motion.div>

          {/* Sword: pivot at the pommel, bottom-left of the moon */}
          <div className="absolute left-[-6%] top-[68%] aspect-square w-[118%] -translate-y-1/2 sm:left-[5%] sm:top-[64%] sm:w-[74%]">
            <svg viewBox="0 0 1000 1000" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
              {ARCS.map((arc, i) => (
                <g key={i}>
                  <motion.path
                    d={arc.d}
                    fill="none"
                    stroke="#0d0d0d"
                    strokeWidth={arc.w + 6}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: [1, 1, 0] }}
                    transition={{
                      pathLength: { duration: 0.34, delay: SWING, ease: "easeIn" },
                      opacity: { duration: 0.95, delay: SWING, times: [0, 0.45, 1] },
                    }}
                  />
                  <motion.path
                    d={arc.d}
                    fill="none"
                    stroke="#fff"
                    strokeWidth={arc.w}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: [1, 1, 0] }}
                    transition={{
                      pathLength: { duration: 0.34, delay: SWING, ease: "easeIn" },
                      opacity: { duration: 0.95, delay: SWING, times: [0, 0.45, 1] },
                    }}
                  />
                </g>
              ))}
            </svg>
            <motion.div
              className="absolute left-0 top-1/2 w-full origin-left -translate-y-1/2"
              initial={{ rotate: FROM, opacity: 0 }}
              animate={{ rotate: [FROM, REST + 6, REST], opacity: 1 }}
              transition={{
                rotate: { duration: 0.42, delay: SWING, times: [0, 0.82, 1], ease: ["easeIn", "easeOut"] },
                opacity: { duration: 0.04, delay: SWING },
              }}
            >
              <Blade className="h-auto w-full drop-shadow-[6px_6px_0_rgba(13,13,13,1)]" glint glintDelay={IMPACT + 0.8} glintRepeat={4.5} />
            </motion.div>
          </div>

          {/* SFX */}
          <motion.span
            aria-hidden
            className="absolute left-[4%] top-[11%] font-[family-name:var(--font-dela)] text-[min(22vw,20svh)] leading-none text-white [-webkit-text-stroke:3px_#0d0d0d] [paint-order:stroke_fill] sm:left-[6%] sm:top-[6%]"
            initial={{ scale: 2.6, opacity: 0, rotate: -22 }}
            animate={{ scale: 1, opacity: 1, rotate: -10 }}
            transition={{ duration: 0.3, delay: IMPACT, ease: SLAM }}
          >
            ドン
          </motion.span>

          {/* Chapter strip */}
          <motion.p
            className="absolute right-0 top-[5%] bg-manga-ink px-3 py-2 font-[family-name:var(--font-anton)] text-xs tracking-[0.2em] text-white sm:px-5 sm:text-base"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.45, delay: IMPACT + 0.35, ease: [0.22, 1, 0.36, 1] }}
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
                transition={{ duration: 0.3, delay: IMPACT + 0.6, ease: SLAM }}
              >
                {a}
              </motion.span>
              <motion.span
                className="block text-[clamp(2rem,6vw,4.5rem)] text-manga-red"
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: -8 }}
                transition={{ duration: 0.28, delay: IMPACT + 0.85, ease: SLAM }}
              >
                &amp;
              </motion.span>
              <motion.span
                className="block text-[clamp(3.6rem,13vw,11rem)]"
                initial={{ scale: 1.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: IMPACT + 1.0, ease: SLAM }}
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
            transition={{ duration: 0.4, delay: IMPACT + 1.35, ease: SLAM }}
          >
            <p className="font-[family-name:var(--font-anton)] text-2xl tracking-[0.06em] text-white sm:text-4xl">
              {formatWeddingDate().toUpperCase()}
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
