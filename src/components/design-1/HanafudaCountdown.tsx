"use client";

import { AnimatePresence, motion } from "motion/react";
import { COUNTDOWN_UNITS, pad, useCountdown, type CountdownParts } from "@/components/shared/Countdown";

/* Card art — original takes on four hanafuda suits. */
function SunArt() {
  return (
    <>
      <rect width="100" height="96" fill="#efe6d3" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x="0" y={44 + i * 7} width="100" height="3" fill="#09080a" opacity={0.85 - i * 0.08} />
      ))}
      <circle cx="50" cy="34" r="22" fill="#c7362b" />
      <path d="M0 96 Q25 70 50 84 T100 74 V96Z" fill="#09080a" />
    </>
  );
}
function MoonArt() {
  return (
    <>
      <rect width="100" height="96" fill="#b3322a" />
      <circle cx="56" cy="34" r="24" fill="#f6efe0" />
      <path d="M0 96 Q30 52 60 70 T100 58 V96Z" fill="#09080a" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${8 + i * 10} 96 Q${12 + i * 10} 72 ${6 + i * 11} ${60 - (i % 3) * 6}`} stroke="#09080a" strokeWidth="1.2" fill="none" />
      ))}
    </>
  );
}
function WisteriaArt() {
  return (
    <>
      <rect width="100" height="96" fill="#efe6d3" />
      <path d="M0 8 Q50 18 100 4" stroke="#2b2a1d" strokeWidth="3" fill="none" />
      {[14, 34, 54, 74, 90].map((x, i) => (
        <g key={x}>
          {Array.from({ length: 7 + (i % 2) * 2 }, (_, j) => (
            <ellipse key={j} cx={x + Math.sin(j) * 2} cy={16 + j * 7} rx={6 - j * 0.55} ry="3.4" fill={j % 2 ? "#6d4a9a" : "#9b72cf"} />
          ))}
        </g>
      ))}
      <rect x="40" y="62" width="16" height="34" fill="#c7362b" transform="rotate(-8 48 79)" />
    </>
  );
}
function SakuraArt() {
  return (
    <>
      <rect width="100" height="96" fill="#b3322a" />
      {[
        [22, 24, 13],
        [62, 18, 15],
        [44, 46, 12],
        [80, 52, 11],
        [16, 64, 10],
      ].map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          {Array.from({ length: 5 }, (_, k) => (
            <ellipse key={k} cx="0" cy={-r! * 0.5} rx={r! * 0.42} ry={r! * 0.55} fill="#f8d8df" transform={`rotate(${k * 72})`} />
          ))}
          <circle r={r! * 0.18} fill="#c7362b" />
        </g>
      ))}
      <path d="M0 80 Q50 70 100 84 V96 H0Z" fill="#09080a" />
    </>
  );
}

const ART = [SunArt, MoonArt, WisteriaArt, SakuraArt];
const TILT = [-7, -2.5, 2.5, 7];

function Card({ unit, index, value }: { unit: (typeof COUNTDOWN_UNITS)[number]; index: number; value: number }) {
  const Art = ART[index]!;
  const text = unit.key === "days" ? pad(value, 3) : pad(value);
  return (
    <motion.div
      className="group relative"
      variants={{
        hidden: { opacity: 0, y: 60, rotate: 0 },
        dealt: { opacity: 1, y: 0, rotate: TILT[index] },
      }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -14, rotate: 0, transition: { duration: 0.3 } }}
    >
      <div className="relative aspect-[5/8] w-[38vw] max-w-[170px] overflow-hidden rounded-[6px] bg-sumi-2 p-[5px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(239,230,211,0.08)] sm:w-[22vw]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[3px] ring-1 ring-shu/70">
          <svg viewBox="0 0 100 96" preserveAspectRatio="xMidYMid slice" className="block h-[58%] w-full" aria-hidden>
            <Art />
          </svg>
          <div className="relative flex flex-1 flex-col items-center justify-center bg-washi text-sumi">
            <span className="absolute right-1.5 top-1 font-[family-name:var(--font-shippori)] text-[10px] text-shu sm:text-xs">{unit.kanji}</span>
            <span className="relative block h-[1.05em] overflow-hidden font-[family-name:var(--font-shippori)] text-[clamp(1.9rem,7vw,3.1rem)] font-extrabold leading-none tabular-nums">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={text}
                  className="block"
                  initial={{ y: "-100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "100%" }}
                  transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
                >
                  {text}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="mt-1.5 font-[family-name:var(--font-zen)] text-[8px] uppercase tracking-[0.35em] text-sumi/60 sm:text-[9px]">
              {unit.label}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function HanafudaCountdown() {
  const state = useCountdown();
  if (state.status === "unconfigured" || state.status === "arrived") return null;
  const parts: CountdownParts =
    state.status === "counting" ? state.parts : { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return (
    <section
      className="relative overflow-hidden bg-sumi px-5 pb-28 pt-16 sm:px-10 sm:pb-40"
      aria-labelledby="d1-countdown"
      style={{ visibility: state.status === "pending" ? "hidden" : "visible" }}
    >
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-shu/10 blur-[100px]" />
      <div className="relative mx-auto max-w-5xl text-center">
        <p className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.55em] text-shu sm:text-[11px]">残り時間</p>
        <h2 id="d1-countdown" className="mt-4 font-[family-name:var(--font-shippori)] text-3xl text-washi sm:text-5xl">
          Until the binding
        </h2>
        <p className="mx-auto mt-4 max-w-md font-[family-name:var(--font-shippori)] text-base text-washi-dim">
          Four cards are dealt. The hand closes on the day.
        </p>

        <motion.div
          className="mt-14 grid grid-cols-2 justify-items-center gap-x-4 gap-y-8 sm:mt-20 sm:flex sm:justify-center sm:gap-0 sm:[&>*+*]:-ml-3"
          role="timer"
          aria-live="off"
          initial="hidden"
          whileInView="dealt"
          viewport={{ once: true, amount: 0.3 }}
        >
          {COUNTDOWN_UNITS.map((u, i) => (
            <Card key={u.key} unit={u} index={i} value={parts[u.key]} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
