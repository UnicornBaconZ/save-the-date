"use client";

import { useMemo, useRef } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { wedding, formatWeddingDate } from "@/config/wedding";
import { COUNTDOWN_UNITS, pad, useCountdown } from "@/components/shared/Countdown";
import { layoutRacemes } from "./wisteria";
import { WisteriaLayer } from "./WisteriaLayer";
import { Canopy, StoneLantern } from "./Garden";
import { useWide } from "./useGardenMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 1.6, ease: EASE, delay },
});

function Flourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 24" className={className} aria-hidden>
      <g fill="none" stroke="#d8be88" strokeWidth="0.9" strokeLinecap="round">
        <path d="M4 12 H92" strokeOpacity="0.6" />
        <path d="M148 12 H236" strokeOpacity="0.6" />
        <path d="M92 12 C102 2 112 2 120 12 C128 22 138 22 148 12" />
        <path d="M92 12 C102 22 112 22 120 12 C128 2 138 2 148 12" strokeOpacity="0.6" />
      </g>
      <circle cx="120" cy="12" r="2.4" fill="#d8be88" />
    </svg>
  );
}

/* ── I. Beneath the blossoms ─────────────────────────────────────────── */

export function Beneath() {
  const ref = useRef<HTMLElement>(null);
  const wide = useWide();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const hangY = useTransform(scrollYProgress, [0, 1], ["-12%", "6%"]);
  const [a, b] = wedding.partners;

  const strands = useMemo(
    () =>
      layoutRacemes(21, wide ? 7 : 4, { minH: wide ? 46 : 28, maxH: wide ? 88 : 44, top: [-4, 0] }).map((h, i, arr) => ({
        ...h,
        left: wide ? 2 + (i / (arr.length - 1)) * 36 : 62 + (i / (arr.length - 1)) * 40,
      })),
    [wide],
  );

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-plum" aria-labelledby="d2-beneath">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_25%_20%,rgba(155,114,207,0.22),transparent_70%),radial-gradient(50%_50%_at_85%_80%,rgba(232,199,220,0.08),transparent_70%)]" />
      <motion.div aria-hidden className="absolute inset-0" style={{ y: hangY }}>
        <WisteriaLayer items={strands} kind="sharp" className="opacity-95" />
      </motion.div>

      <div className="relative mx-auto grid min-h-[90svh] max-w-6xl items-center px-6 py-28 md:grid-cols-12 md:py-40">
        <div className="md:col-span-7 md:col-start-6">
          <motion.p {...reveal()} className="flex items-center gap-4 font-[family-name:var(--font-dmsans)] text-[11px] uppercase tracking-[0.5em] text-gold">
            <span className="font-[family-name:var(--font-cormorant)] text-lg tracking-normal">藤の下で</span>
            <span className="h-px w-10 bg-gold/60" />
            Beneath the wisteria
          </motion.p>
          <motion.h2
            id="d2-beneath"
            {...reveal(0.15)}
            className="mt-8 max-w-[14ch] font-[family-name:var(--font-cormorant)] text-[clamp(2.6rem,6.4vw,5rem)] font-light italic leading-[1.02] text-ivory"
          >
            Where the wisteria falls like rain, two paths become one.
          </motion.h2>
          <motion.div {...reveal(0.3)} className="mt-10 max-w-md space-y-5 font-[family-name:var(--font-dmsans)] text-[15px] font-light leading-[1.9] text-lilac/85">
            <p>
              A new chapter begins beneath the blossoms. {a} and {b} are getting married — and before the
              invitations bloom, we wanted you to be the first to know.
            </p>
            <p>Our story continues, and we would love for you to be part of it.</p>
          </motion.div>
          <motion.div {...reveal(0.45)}>
            <Flourish className="mt-12 h-6 w-60" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── II. The moon gate countdown ─────────────────────────────────────── */

export function MoonGate() {
  const state = useCountdown();
  const wide = useWide();
  const fringe = useMemo(
    () => layoutRacemes(31, wide ? 13 : 8, { minH: wide ? 18 : 12, maxH: wide ? 36 : 22, clearCenter: 0.5, top: [-2, 0] }),
    [wide],
  );
  if (state.status === "unconfigured" || state.status === "arrived") return null;
  const parts = state.status === "counting" ? state.parts : null;

  return (
    <section className="relative isolate overflow-hidden bg-plum-deep px-5 py-28 sm:py-36" aria-labelledby="d2-countdown">
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-plum to-transparent" />
      <div aria-hidden className="absolute inset-x-[-3%] top-0 h-[18%] opacity-90">
        <Canopy className="h-full w-full" />
      </div>
      <WisteriaLayer items={fringe} kind="sharp" className="z-10" />

      <motion.div
        {...reveal()}
        className="relative mx-auto mt-[8vh] aspect-square w-[min(90vw,640px)]"
      >
        {/* Marumado ring */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 200deg, #2c1d3a, #4b306a, #2c1d3a, #1d1227, #2c1d3a)",
            boxShadow: "0 40px 120px -30px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(216,190,136,0.25)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-[5%] overflow-hidden rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 15%, rgba(255,249,240,0.32), transparent 30%), linear-gradient(180deg, #3b2553 0%, #6b4c8f 55%, #9b72cf 85%, #c8a2c8 100%)",
            boxShadow: "inset 0 0 0 1.5px rgba(216,190,136,0.75), inset 0 20px 60px rgba(22,13,30,0.6)",
          }}
        >
          <div className="absolute left-1/2 top-[4%] aspect-square w-[13%] -translate-x-1/2 rounded-full sm:top-[7%] sm:w-[17%] bg-[radial-gradient(circle,#fffdf8,#efdfe8_70%,#d6c0dc)] shadow-[0_0_60px_20px_rgba(255,249,240,0.35)]" />
          <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[34%] w-full">
            <path d="M0 30 Q40 10 80 26 T160 20 T200 24 V60 H0Z" fill="#3b2553" opacity="0.7" />
            <path d="M0 42 Q50 28 100 40 T200 36 V60 H0Z" fill="#24162f" />
          </svg>
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(22,13,30,0.55)_0%,rgba(22,13,30,0.25)_45%,transparent_70%)]" />
        </div>

        {/* Countdown */}
        <div className="absolute inset-[12%] flex flex-col items-center justify-center pt-[16%] text-center sm:pt-[8%]">
          <p className="font-[family-name:var(--font-italiana)] text-[10px] uppercase tracking-[0.55em] text-gold sm:text-xs">
            Until forever begins
          </p>
          <h2 id="d2-countdown" className="sr-only">
            Countdown to {formatWeddingDate()}
          </h2>
          <div
            className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3 sm:mt-7 sm:grid-cols-4 sm:gap-x-6"
            role="timer"
            aria-live="off"
            style={{ visibility: parts ? "visible" : "hidden" }}
          >
            {COUNTDOWN_UNITS.map((u, i) => {
              const value = parts ? (u.key === "days" ? String(parts.days) : pad(parts[u.key])) : "00";
              return (
                <div key={u.key} className="relative flex flex-col items-center">
                  {i > 0 && (
                    <span aria-hidden className="absolute -left-4 top-[38%] hidden h-1 w-1 rotate-45 bg-gold/70 sm:-left-3 sm:block" />
                  )}
                  <span className="relative block h-[1em] overflow-hidden font-[family-name:var(--font-cormorant)] text-[clamp(2.4rem,9vw,4.4rem)] font-light leading-none text-ivory tabular-nums [text-shadow:0_0_30px_rgba(155,114,207,0.8)]">
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.span
                        key={value}
                        className="block"
                        initial={{ opacity: 0, y: "40%", filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: "-40%", filter: "blur(4px)" }}
                        transition={{ duration: 0.7, ease: EASE }}
                      >
                        {value}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="mt-2 font-[family-name:var(--font-dmsans)] text-[9px] uppercase tracking-[0.4em] text-lilac/80 sm:text-[10px]">
                    {u.label}
                  </span>
                </div>
              );
            })}
          </div>
          <Flourish className="mt-6 h-5 w-40 sm:mt-8 sm:w-48" />
          <p className="mt-3 font-[family-name:var(--font-cormorant)] text-lg italic text-blush sm:text-xl">{formatWeddingDate()}</p>
        </div>
      </motion.div>
    </section>
  );
}

/* ── III. Details soon & farewell ────────────────────────────────────── */

export function Closing() {
  const [a, b] = wedding.partners;
  return (
    <section className="relative isolate overflow-hidden bg-plum-deep px-6 pb-14 pt-10" aria-labelledby="d2-details">
      <div aria-hidden className="absolute bottom-0 left-1/2 h-[70%] w-[120%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(155,114,207,0.18),transparent)]" />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div {...reveal()} className="relative mx-auto mb-12 h-40 w-fit sm:h-52">
          <div className="absolute left-1/2 top-[12%] h-56 w-56 -translate-x-1/2 animate-[d2-glow_5s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(216,190,136,0.35),transparent_60%)]" />
          <StoneLantern className="relative h-full w-auto" />
        </motion.div>
        <motion.p {...reveal(0.1)} className="font-[family-name:var(--font-italiana)] text-xs uppercase tracking-[0.6em] text-gold">
          Invitation to follow
        </motion.p>
        <motion.h2
          id="d2-details"
          {...reveal(0.2)}
          className="mt-6 font-[family-name:var(--font-cormorant)] text-[clamp(2.4rem,7vw,4.6rem)] font-light italic leading-tight text-ivory"
        >
          {wedding.detailsNote}
        </motion.h2>
        <motion.p {...reveal(0.3)} className="mx-auto mt-5 max-w-md font-[family-name:var(--font-dmsans)] text-[15px] font-light leading-relaxed text-lilac/80">
          For now, simply keep the date — the rest will arrive like the first blossoms of spring.
        </motion.p>
        {wedding.details.length > 0 && (
          <dl className="mx-auto mt-10 grid max-w-sm gap-3 font-[family-name:var(--font-dmsans)] text-sm text-lilac">
            {wedding.details.map((d) => (
              <div key={d.label} className="flex justify-between gap-6 border-b border-gold/20 pb-2">
                <dt className="uppercase tracking-[0.3em] text-gold/80">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <motion.div {...reveal(0.4)}>
          <Flourish className="mx-auto mt-14 h-6 w-56" />
        </motion.div>
      </div>

      <footer className="relative mx-auto mt-24 flex max-w-5xl flex-col items-center gap-3 text-center">
        <p className="font-[family-name:var(--font-cormorant)] text-3xl italic text-ivory sm:text-4xl">
          {a} <span className="text-gold">&amp;</span> {b}
        </p>
        <p className="font-[family-name:var(--font-dmsans)] text-[10px] uppercase tracking-[0.5em] text-lilac/60">
          {formatWeddingDate()}
        </p>
        <span aria-hidden className="mt-4 grid h-9 w-9 place-items-center rounded-full border border-gold/50 font-[family-name:var(--font-cormorant)] text-base text-gold">
          藤
        </span>
      </footer>
    </section>
  );
}
