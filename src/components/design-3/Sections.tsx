"use client";

import { AnimatePresence, motion } from "motion/react";
import { wedding, formatWeddingDate, formatWeddingDateJa } from "@/config/wedding";
import { COUNTDOWN_UNITS, pad, useCountdown } from "@/components/shared/Countdown";
import { seeded, range, r2 } from "@/lib/random";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── Countdown, written in ink ───────────────────────────────────────── */

export function InkCountdown() {
  const state = useCountdown();
  if (state.status === "unconfigured" || state.status === "arrived") return null;
  const parts = state.status === "counting" ? state.parts : null;

  return (
    <section className="relative px-5 py-28 sm:py-40" aria-labelledby="d3-countdown">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <p className="font-[family-name:var(--font-oldmincho)] text-lg text-vermilion">誓いの日まで</p>
          <h2 id="d3-countdown" className="mt-3 font-[family-name:var(--font-bodoni)] text-4xl italic text-ink sm:text-6xl">
            Until the oath
          </h2>
        </div>

        <motion.div
          className="mt-16 grid grid-cols-2 gap-y-14 sm:mt-24 sm:grid-cols-4"
          role="timer"
          aria-live="off"
          style={{ visibility: parts ? "visible" : "hidden" }}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
        >
          {COUNTDOWN_UNITS.map((u, i) => {
            const value = parts ? (u.key === "days" ? String(parts.days) : pad(parts[u.key])) : "00";
            return (
              <motion.div
                key={u.key}
                className="relative flex items-start justify-center gap-3 sm:border-l sm:border-ink/15 sm:first:border-l-0"
                variants={{ hidden: { opacity: 0, y: 30 }, shown: { opacity: 1, y: 0 } }}
                transition={{ duration: 1.2, ease: EASE, delay: i * 0.12 }}
              >
                <span className="relative block h-[1em] overflow-hidden font-[family-name:var(--font-bodoni)] text-[clamp(3.6rem,10vw,7rem)] leading-none text-ink tabular-nums">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={value}
                      className="block"
                      initial={{ y: "70%", opacity: 0, filter: "blur(6px)" }}
                      animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
                      transition={{ duration: 0.6, ease: EASE }}
                    >
                      {value}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="flex flex-col items-center gap-2 pt-2">
                  <span className="font-[family-name:var(--font-oldmincho)] text-xl font-black text-vermilion">{u.kanji}</span>
                  <span className="font-[family-name:var(--font-zen)] text-[9px] uppercase tracking-[0.35em] text-ink-soft [writing-mode:vertical-rl]">
                    {u.label}
                  </span>
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ── Closing: a single banner stroke of ink ──────────────────────────── */

const BAND = (() => {
  const rand = seeded(31);
  const top: string[] = [];
  const bottom: string[] = [];
  for (let x = 0; x <= 1000; x += 20) {
    const taper = x > 860 ? (x - 860) / 140 : 0;
    top.push(`${x} ${r2(24 + range(rand, -5, 5) + taper * 44)}`);
    bottom.push(`${x} ${r2(176 + range(rand, -5, 5) - taper * 36)}`);
  }
  const streaks = Array.from({ length: 9 }, () => {
    const y = range(rand, 40, 160);
    const x0 = range(rand, 900, 950);
    return `M${r2(x0)} ${r2(y)}L${r2(x0 + range(rand, 40, 90))} ${r2(y + range(rand, -3, 3))}`;
  });
  return { d: `M${top.join("L")}L${bottom.reverse().join("L")}Z`, streaks };
})();

export function Closing() {
  const [a, b] = wedding.partners;
  return (
    <section className="relative overflow-hidden pb-14 pt-10" aria-labelledby="d3-details">
      <motion.div
        className="relative mx-auto w-[min(1200px,104vw)]"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.svg
          viewBox="0 0 1000 200"
          preserveAspectRatio="none"
          className="block h-[clamp(11rem,24vw,17rem)] w-full"
          aria-hidden
          variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)" } }}
          transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1] }}
        >
          <g filter="url(#d3-brush)">
            <path d={BAND.d} fill="#121010" />
          </g>
          <g stroke="#f3ede1" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
            {BAND.streaks.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </motion.svg>
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center"
          variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <p className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.5em] text-paper/70 sm:text-xs">
            続 · To be continued
          </p>
          <h2 id="d3-details" className="mt-3 font-[family-name:var(--font-bodoni)] text-[clamp(1.9rem,5vw,3.8rem)] italic leading-tight text-paper">
            {wedding.detailsNote}
          </h2>
        </motion.div>
      </motion.div>

      <p className="mx-auto mt-12 max-w-md px-6 text-center font-[family-name:var(--font-bodoni)] text-lg leading-relaxed text-ink-soft">
        Our story continues, and we would love you to be part of it. Keep the date; the rest will follow.
      </p>
      {wedding.details.length > 0 && (
        <dl className="mx-auto mt-8 grid max-w-sm gap-2 px-6 font-[family-name:var(--font-bodoni)] text-ink">
          {wedding.details.map((d) => (
            <div key={d.label} className="flex justify-between gap-6 border-b border-ink/15 pb-2">
              <dt className="text-ink-soft">{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <footer className="mx-auto mt-28 flex max-w-6xl flex-col items-center justify-between gap-5 border-t border-ink/15 px-6 pt-8 sm:flex-row">
        <p className="font-[family-name:var(--font-bodoni)] text-2xl italic text-ink">
          {a} <span className="font-[family-name:var(--font-oldmincho)] not-italic text-vermilion">と</span> {b}
        </p>
        <p className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.45em] text-ink-soft">
          {formatWeddingDate()} · {formatWeddingDateJa()}
        </p>
      </footer>
    </section>
  );
}
