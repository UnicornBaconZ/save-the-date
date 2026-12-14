"use client";

import { AnimatePresence, motion } from "motion/react";
import { wedding, formatWeddingDate, formatWeddingDateJa } from "@/config/wedding";
import { COUNTDOWN_UNITS, pad, useCountdown } from "@/components/shared/Countdown";
import { MangaCrow } from "./MangaCrow";

const POP = [0.2, 1.4, 0.4, 1] as const;

/* ── Next chapter preview: the countdown ─────────────────────────────── */

export function NextChapter() {
  const state = useCountdown();
  if (state.status === "unconfigured" || state.status === "arrived") return null;
  const parts = state.status === "counting" ? state.parts : null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-6" aria-labelledby="d7-next">
      <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        className="relative overflow-hidden border-[3px] border-manga-ink bg-manga-ink px-5 py-12 text-white sm:px-12 sm:py-16"
        variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)" } }}
        transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      >
        <svg className="absolute inset-0 h-full w-full opacity-25" aria-hidden>
          <rect width="100%" height="100%" fill="url(#mg-hatch)" style={{ filter: "invert(1)" }} />
        </svg>
        <div className="relative">
          <p className="font-[family-name:var(--font-dela)] text-xl text-manga-red sm:text-2xl">次回予告</p>
          <h2 id="d7-next" className="mt-2 font-[family-name:var(--font-anton)] text-[clamp(2.4rem,7vw,5.5rem)] uppercase leading-[0.9]">
            Next chapter: <span className="text-manga-red">the wedding</span>
          </h2>
          <p className="mt-3 font-[family-name:var(--font-maru)] text-sm font-bold text-white/70 sm:text-base">
            Arriving {formatWeddingDate()}. Don&apos;t miss it!
          </p>

          <motion.div
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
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
                  variants={{
                    hidden: { scale: 0.5, opacity: 0, rotate: -8, y: 30 },
                    shown: { scale: 1, opacity: 1, rotate: i % 2 ? 1.5 : -1.5, y: 0 },
                  }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1, ease: POP }}
                >
                  <div className="relative border-[3px] border-white bg-white px-3 pb-3 pt-4 text-manga-ink shadow-[6px_6px_0_#d7261e]">
                    <span className="absolute right-2 top-1 font-[family-name:var(--font-dela)] text-lg text-manga-red">{u.kanji}</span>
                    <span className="relative block h-[1em] overflow-hidden text-center font-[family-name:var(--font-anton)] text-[clamp(3.4rem,9vw,6rem)] leading-none tabular-nums">
                      <AnimatePresence initial={false} mode="popLayout">
                        <motion.span
                          key={value}
                          className="block"
                          initial={{ y: "-100%" }}
                          animate={{ y: "0%" }}
                          exit={{ y: "100%" }}
                          transition={{ duration: 0.34, ease: [0.3, 1.35, 0.5, 1] }}
                        >
                          {value}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <span className="mt-1 block text-center font-[family-name:var(--font-maru)] text-[11px] font-black uppercase tracking-[0.3em]">
                      {u.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
      </motion.div>
    </section>
  );
}

/* ── Taisho Secret & end card ─────────────────────────────────────────── */

export function TaishoSecret() {
  const [a, b] = wedding.partners;
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-6" aria-labelledby="d7-details">
      <motion.div
        className="relative grid gap-6 rounded-[28px] border-[3px] border-dashed border-manga-ink bg-white p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 sm:p-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative mx-auto w-48 sm:w-60">
          <MangaCrow pose="perch" letter className="h-auto w-full" />
          <motion.span
            aria-hidden
            className="absolute -top-2 right-0 font-[family-name:var(--font-maru)] text-sm font-black text-manga-ink/70 sm:text-base"
            animate={{ opacity: [0, 1, 1, 0], y: [4, 0, 0, -4] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 1.5, times: [0, 0.15, 0.8, 1] }}
          >
            ヒソヒソ…
          </motion.span>
        </div>
        <div>
          <p className="font-[family-name:var(--font-dela)] text-lg text-manga-red sm:text-xl">大正コソコソ噂話</p>
          <p className="font-[family-name:var(--font-anton)] text-sm tracking-[0.25em] text-manga-ink/70">TAISHO SECRET</p>
          <h2 id="d7-details" className="mt-4 font-[family-name:var(--font-anton)] text-[clamp(2rem,5vw,3.6rem)] uppercase leading-[0.95] text-manga-ink">
            {wedding.detailsNote}
          </h2>
          <p className="mt-4 max-w-xl font-[family-name:var(--font-maru)] text-base font-bold leading-relaxed text-manga-ink/80">
            Word around the Corps is that the full mission isn&apos;t written yet. Keep an eye on the sky — the crow will bring it
            when it&apos;s ready.
          </p>
          {wedding.details.length > 0 && (
            <dl className="mt-6 grid gap-2 font-[family-name:var(--font-maru)] font-bold text-manga-ink">
              {wedding.details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <dt className="text-manga-red">{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        className="mt-20 flex items-center justify-end gap-4"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.6 }}
      >
        <motion.span
          className="font-[family-name:var(--font-dela)] text-[clamp(4rem,14vw,9rem)] leading-none text-manga-ink"
          variants={{ hidden: { opacity: 0, x: 60 }, shown: { opacity: 1, x: 0 } }}
          transition={{ duration: 0.45, ease: POP }}
        >
          つづく
        </motion.span>
        {/* Brush arrow drawn in one stroke */}
        <svg viewBox="0 0 120 80" className="w-[clamp(4rem,12vw,8rem)]">
          <motion.path
            d="M6 44 C34 40 62 40 96 40"
            fill="none"
            stroke="#d7261e"
            strokeWidth="13"
            strokeLinecap="round"
            variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
            transition={{ duration: 0.35, delay: 0.4, ease: "easeIn" }}
          />
          <motion.path
            d="M74 14 L110 40 L74 66"
            fill="none"
            stroke="#d7261e"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
            transition={{ duration: 0.25, delay: 0.72, ease: "easeOut" }}
          />
        </svg>
      </motion.div>

      <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t-[3px] border-manga-ink pt-6 sm:flex-row">
        <p className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-manga-ink">
          {a} <span className="text-manga-red">&amp;</span> {b}
        </p>
        <p className="font-[family-name:var(--font-maru)] text-xs font-black tracking-[0.3em] text-manga-ink/60">
          {formatWeddingDate().toUpperCase()} · {formatWeddingDateJa()}
        </p>
      </footer>
    </section>
  );
}
