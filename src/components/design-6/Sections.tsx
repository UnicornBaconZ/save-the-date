"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { wedding, formatWeddingDate, formatWeddingDateJa } from "@/config/wedding";
import { COUNTDOWN_UNITS, pad, useCountdown } from "@/components/shared/Countdown";
import { MangaBlade } from "@/components/manga/Art";
import { seeded, range, r2 } from "@/lib/random";
import { Bubbles, Butterfly, Sakura, SAKURA_SMALL, Sparkles, WisteriaFringe } from "./Art";

const EASE = [0.22, 1, 0.36, 1] as const;
const [A, B] = wedding.partners;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.5 },
  transition: { duration: 1.2, ease: EASE, delay },
});

/** Floating monologue, the inner voice of every shōjo heroine. */
function Monologue({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`font-[family-name:var(--font-klee)] font-semibold leading-relaxed text-sj-ink [text-shadow:0_0_6px_#fff,0_0_12px_#fff,0_0_18px_#fff] ${className}`}
    >
      {children}
    </p>
  );
}

/* ── Title page ──────────────────────────────────────────────────────── */

export function TitlePage() {
  return (
    <section className="relative h-[100svh] min-h-[680px] overflow-hidden bg-sj-paper" aria-label="Save the date">
      {/* Moon washed in soft tone */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[40%] aspect-square w-[min(110vw,74svh)] -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease: EASE }}
      >
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle cx="100" cy="100" r="98" fill="url(#sj-tone)" mask="url(#sj-mask-soft)" opacity="0.55" />
          <circle cx="100" cy="100" r="74" fill="#fff" stroke="#2b2230" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="74" fill="url(#sj-tone-lilac)" opacity="0.18" />
        </svg>
      </motion.div>

      <Bubbles seed={61} count={14} />

      <motion.div className="absolute inset-x-0 top-0 h-[30svh] sm:h-[36svh]" initial={{ y: "-30%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} transition={{ duration: 1.8, ease: EASE }}>
        <WisteriaFringe className="h-full w-full" />
      </motion.div>

      {/* Blossoms blooming from the lower corners */}
      <svg aria-hidden viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[42svh] w-full">
        {[
          [60, 560, 3.2, 10, "#fff"],
          [210, 600, 2.2, -20, "#f7d9e2"],
          [10, 420, 1.7, 30, "#fff"],
          [940, 570, 3, -14, "#f7d9e2"],
          [800, 610, 2, 22, "#fff"],
          [990, 430, 1.5, 0, "#fff"],
        ].map(([x, y, s, rot, fill], i) => (
          <motion.g key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease: [0.2, 1.3, 0.4, 1], delay: 0.6 + i * 0.12 }} style={{ originX: `${x}px`, originY: `${y}px` }}>
            <Sakura x={x as number} y={y as number} s={s as number} rot={rot as number} fill={fill as string} />
          </motion.g>
        ))}
      </svg>

      <Sparkles seed={62} count={22} />

      {/* Butterflies */}
      <motion.div aria-hidden className="absolute left-[12%] top-[38%] w-14 sm:w-20" animate={{ x: [0, 30, -10, 0], y: [0, -24, -8, 0], rotate: [-12, 6, -4, -12] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}>
        <Butterfly />
      </motion.div>
      <motion.div aria-hidden className="absolute right-[14%] top-[58%] w-10 sm:w-14" animate={{ x: [0, -24, 12, 0], y: [0, -30, -12, 0], rotate: [14, -4, 8, 14] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}>
        <Butterfly delay={0.2} />
      </motion.div>

      {/* Frame */}
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-sj-ink/70 sm:inset-5">
        <div className="absolute inset-1.5 border border-sj-ink/30" />
      </div>

      {/* Vertical title */}
      <motion.p
        aria-hidden
        className="absolute right-8 top-[34svh] hidden font-[family-name:var(--font-klee)] text-4xl font-semibold leading-[1.15] text-sj-ink [writing-mode:vertical-rl] [text-shadow:0_0_10px_#fff] sm:block lg:text-5xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, delay: 1.2 }}
      >
        月下の約束
      </motion.p>

      <div className="absolute inset-x-0 top-[44%] flex flex-col items-center px-6 text-center sm:top-[42%]">
        <motion.p className="font-[family-name:var(--font-klee)] text-[10px] font-semibold tracking-[0.2em] text-sj-rose sm:text-sm sm:tracking-[0.4em]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1.2 }}>
          第一話 · A PROMISE BENEATH THE MOON
        </motion.p>
        <h1 className="mt-4 font-[family-name:var(--font-playfair)] italic leading-[0.92] text-sj-ink [text-shadow:0_0_14px_#fff,0_0_28px_#fff]">
          <motion.span className="block text-[clamp(3.6rem,13vw,8.5rem)]" initial={{ opacity: 0, y: 24, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.6, ease: EASE, delay: 1.6 }}>
            {A}
          </motion.span>
          <motion.span className="block text-[clamp(2rem,6vw,4rem)] text-sj-rose" initial={{ opacity: 0, scale: 0.4, rotate: -30 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, ease: [0.2, 1.4, 0.4, 1], delay: 2.1 }}>
            &amp;
          </motion.span>
          <motion.span className="block text-[clamp(3.6rem,13vw,8.5rem)]" initial={{ opacity: 0, y: 24, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.6, ease: EASE, delay: 1.9 }}>
            {B}
          </motion.span>
        </h1>
        <motion.p className="mt-5 whitespace-nowrap bg-sj-paper/80 px-4 py-1 font-[family-name:var(--font-klee)] text-xs font-semibold tracking-[0.2em] text-sj-ink sm:text-base sm:tracking-[0.35em]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 1.2 }}>
          SAVE THE DATE · {formatWeddingDate().toUpperCase()}
        </motion.p>
      </div>
    </section>
  );
}

/* ── Inner monologue collage ─────────────────────────────────────────── */

const FALLING = (() => {
  const rand = seeded(63);
  return Array.from({ length: 14 }, () => ({ x: r2(range(rand, 5, 95)), y: r2(range(rand, 5, 95)), s: r2(range(rand, 0.4, 1)), rot: r2(range(rand, 0, 360)) }));
})();

export function MonologuePages() {
  return (
    <section className="relative bg-sj-paper px-4 py-20 sm:px-8 sm:py-28" aria-label="Our story">
      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-12 sm:gap-5">
        {/* Night panel */}
        <motion.div {...reveal()} className="relative min-h-[70svh] overflow-hidden border border-sj-ink bg-sj-ink sm:col-span-6 sm:[clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]">
          <svg viewBox="0 0 100 160" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
            <circle cx="62" cy="38" r="22" fill="#fdf8f6" />
            <circle cx="62" cy="38" r="22" fill="url(#sj-tone)" opacity="0.25" />
            {FALLING.map((p, i) => (
              <path key={i} d={SAKURA_SMALL} transform={`translate(${p.x} ${p.y * 1.6}) rotate(${p.rot}) scale(${p.s * 0.22})`} fill="#f7d9e2" />
            ))}
          </svg>
          <Sparkles seed={64} count={10} />
          <div className="absolute inset-x-6 bottom-10 space-y-3 sm:inset-x-10">
            <p className="font-[family-name:var(--font-klee)] text-xl font-semibold leading-relaxed text-sj-paper sm:text-2xl">The night the crow came,</p>
            <p className="font-[family-name:var(--font-klee)] text-xl font-semibold leading-relaxed text-sj-paper sm:text-2xl">the wisteria was already in bloom.</p>
          </div>
        </motion.div>

        <div className="grid gap-4 sm:col-span-6 sm:gap-5">
          {/* Steel */}
          <motion.div {...reveal(0.15)} className="relative min-h-[34svh] overflow-hidden border border-sj-ink bg-white">
            <svg aria-hidden className="absolute inset-0 h-full w-full">
              <rect width="100%" height="100%" fill="url(#sj-tone)" opacity="0.35" mask="url(#sj-mask-soft)" />
            </svg>
            <div className="absolute left-1/2 top-1/2 w-[130%] -translate-x-1/2 -translate-y-1/2 -rotate-12 opacity-90">
              <MangaBlade className="h-auto w-full" />
            </div>
            <Monologue className="absolute bottom-5 right-6 max-w-[16ch] text-right text-lg sm:text-xl">Some promises are forged like steel…</Monologue>
          </motion.div>

          {/* Flowers */}
          <motion.div {...reveal(0.3)} className="relative min-h-[34svh] overflow-hidden border border-sj-ink bg-sj-blush/40">
            <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
              <Sakura x={70} y={170} s={2.2} rot={8} />
              <Sakura x={330} y={60} s={1.6} rot={-18} fill="#f7d9e2" />
              <Sakura x={260} y={200} s={1.2} rot={30} />
            </svg>
            <div className="absolute left-[44%] top-[18%] w-16 sm:w-20">
              <Butterfly delay={0.1} />
            </div>
            <Monologue className="absolute left-6 top-6 max-w-[16ch] text-lg sm:text-xl">…and some bloom like flowers.</Monologue>
          </motion.div>
        </div>
      </div>

      <motion.div {...reveal(0.2)} className="relative mx-auto mt-16 flex max-w-3xl flex-col items-center text-center">
        <span aria-hidden className="font-[family-name:var(--font-klee)] text-6xl font-semibold text-sj-rose [-webkit-text-stroke:1.5px_#2b2230] sm:text-8xl">
          ドキッ
        </span>
        <p className="mt-4 font-[family-name:var(--font-playfair)] text-3xl italic text-sj-ink sm:text-5xl">Two hearts. One path.</p>
        <p className="mt-4 max-w-md font-[family-name:var(--font-klee)] text-base font-semibold leading-relaxed text-sj-ink/75">
          Our story continues, and we would love you to be part of it.
        </p>
      </motion.div>
    </section>
  );
}

/* ── The blossom cut ─────────────────────────────────────────────────── */

const PETALS = (() => {
  const rand = seeded(65);
  return Array.from({ length: 42 }, () => {
    const t = rand();
    const side = rand() < 0.5 ? -1 : 1;
    return {
      x: r2(t * 100),
      y: r2(64 - t * 28),
      dx: r2(range(rand, -18, 18)),
      dy: r2(side * range(rand, 14, 46)),
      rot: r2(range(rand, -260, 260)),
      s: r2(range(rand, 0.6, 1.4)),
      fill: rand() < 0.5 ? "#f7d9e2" : rand() < 0.5 ? "#fff" : "#e48aa6",
      delay: r2(range(rand, 0, 0.25)),
    };
  });
})();

export function BlossomCut() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.55 });
  const [cut, setCut] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setCut(true), 700);
    return () => window.clearTimeout(t);
  }, [inView]);

  const split = { duration: 1.2, ease: [0.7, 0, 0.2, 1] as const, delay: 0.3 };
  const night = (
    <div className="absolute inset-0 bg-sj-ink">
      <svg viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="50" cy="30" r="17" fill="#fdf8f6" opacity="0.95" />
        <circle cx="50" cy="30" r="17" fill="url(#sj-tone)" opacity="0.3" />
      </svg>
      <div className="absolute left-1/2 top-1/2 w-[105%] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg]">
        <MangaBlade className="h-auto w-full" />
      </div>
      <p className="absolute left-6 top-6 font-[family-name:var(--font-klee)] text-lg font-semibold text-sj-paper sm:text-2xl">全集中——</p>
    </div>
  );

  return (
    <section className="bg-sj-paper px-4 py-10 sm:px-8" aria-label="The date is revealed">
      <div ref={ref} className="relative mx-auto h-[78svh] min-h-[460px] max-w-6xl overflow-hidden border border-sj-ink bg-sj-paper">
        {/* Revealed beneath */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <svg aria-hidden className="absolute inset-0 h-full w-full">
            <rect width="100%" height="100%" fill="url(#sj-tone)" opacity="0.3" mask="url(#sj-mask-soft)" />
          </svg>
          <Bubbles seed={66} count={10} />
          {cut && <Sparkles seed={67} count={18} />}
          <motion.p className="relative font-[family-name:var(--font-klee)] text-sm font-semibold tracking-[0.4em] text-sj-rose sm:text-base" initial={{ opacity: 0 }} animate={cut ? { opacity: 1 } : undefined} transition={{ delay: 1.1, duration: 1 }}>
            SAVE THE DATE
          </motion.p>
          <motion.p
            className="relative mt-2 font-[family-name:var(--font-playfair)] text-[clamp(3.6rem,13vw,10rem)] italic leading-none text-sj-ink [text-shadow:0_0_20px_#fff]"
            initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
            animate={cut ? { opacity: 1, scale: 1, filter: "blur(0px)" } : undefined}
            transition={{ duration: 1.4, ease: EASE, delay: 0.9 }}
          >
            {formatWeddingDate()}
          </motion.p>
          <motion.p className="relative mt-4 font-[family-name:var(--font-klee)] text-base font-semibold text-sj-ink/70" initial={{ opacity: 0 }} animate={cut ? { opacity: 1 } : undefined} transition={{ delay: 1.6, duration: 1 }}>
            {formatWeddingDateJa()} — the day our promise blooms.
          </motion.p>
        </div>

        <motion.div className="absolute inset-0" style={{ clipPath: "polygon(0 0, 100% 0, 100% 36%, 0 64%)" }} animate={cut ? { x: "-6%", y: "-78%", rotate: -4 } : undefined} transition={split}>
          {night}
        </motion.div>
        <motion.div className="absolute inset-0" style={{ clipPath: "polygon(0 64%, 100% 36%, 100% 100%, 0 100%)" }} animate={cut ? { x: "6%", y: "78%", rotate: 4 } : undefined} transition={split}>
          {night}
        </motion.div>

        {/* Petals burst from the cut */}
        {cut &&
          PETALS.map((p, i) => (
            <motion.svg
              key={i}
              viewBox="-14 -14 28 28"
              aria-hidden
              className="pointer-events-none absolute h-7 w-7"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              initial={{ x: "-50%", y: "-50%", scale: 0, rotate: 0, opacity: 1 }}
              animate={{ x: `calc(-50% + ${p.dx}vw)`, y: `calc(-50% + ${p.dy}svh)`, scale: p.s, rotate: p.rot, opacity: [1, 1, 0] }}
              transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1], delay: 0.25 + p.delay }}
            >
              <path d="M0 -12 C7 -8 9 2 0 12 C-9 2 -7 -8 0 -12 Z M-2 -12 L0 -8 L2 -12" fill={p.fill} stroke="#2b2230" strokeWidth="1" />
            </motion.svg>
          ))}

        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <motion.line
            x1="-2"
            y1="65"
            x2="102"
            y2="35"
            stroke="#fff"
            strokeWidth="5"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 1 }}
            animate={cut ? { pathLength: 1, opacity: [1, 1, 0] } : undefined}
            transition={{ duration: 0.6, ease: [0.9, 0, 0.1, 1], times: [0, 0.5, 1] }}
            style={{ filter: "drop-shadow(0 0 6px #fff) drop-shadow(0 0 18px rgba(228,138,166,0.95))" }}
          />
        </svg>
      </div>
    </section>
  );
}

/* ── Heartbeat countdown ─────────────────────────────────────────────── */

const LACE = Array.from({ length: 48 }, (_, i) => {
  const a = (i / 48) * Math.PI * 2;
  return { cx: r2(200 + Math.cos(a) * 186), cy: r2(200 + Math.sin(a) * 186) };
});

export function HeartbeatCountdown() {
  const state = useCountdown();
  const parts = state.status === "counting" ? state.parts : null;
  const beat = parts?.seconds ?? 0;
  const lines = useMemo(() => Array.from({ length: 24 }, (_, i) => (i * 360) / 24), []);
  if (state.status === "unconfigured" || state.status === "arrived") return null;

  return (
    <section className="relative overflow-hidden bg-sj-paper px-4 py-24 sm:py-32" aria-labelledby="sj-countdown">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <p className="font-[family-name:var(--font-klee)] text-base font-semibold text-sj-rose">その日まで</p>
        <h2 id="sj-countdown" className="mt-2 font-[family-name:var(--font-playfair)] text-4xl italic text-sj-ink sm:text-6xl">
          Until our day
        </h2>

        <div className="relative mt-12 aspect-square w-[min(92vw,560px)]">
          {/* Emotion lines that pulse with every second */}
          <motion.svg key={beat} viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden initial={{ scale: 0.96, opacity: 0.4 }} animate={{ scale: [0.96, 1.05, 1], opacity: [0.4, 1, 0.7] }} transition={{ duration: 0.6, ease: "easeOut" }}>
            {lines.map((deg) => (
              <line key={deg} x1="200" y1="8" x2="200" y2="-6" stroke="#e48aa6" strokeWidth="3" strokeLinecap="round" transform={`rotate(${deg} 200 200)`} />
            ))}
          </motion.svg>
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
            {LACE.map((c, i) => (
              <circle key={i} cx={c.cx} cy={c.cy} r="13" fill="#fff" stroke="#2b2230" strokeWidth="1" />
            ))}
            <circle cx="200" cy="200" r="182" fill="#fff" stroke="#2b2230" strokeWidth="1.2" />
            <circle cx="200" cy="200" r="174" fill="url(#sj-tone)" opacity="0.18" />
            <circle cx="200" cy="200" r="174" fill="none" stroke="#2b2230" strokeWidth="0.6" strokeDasharray="2 4" />
          </svg>

          <div className="absolute inset-[16%] flex flex-col items-center justify-center">
            <motion.span key={beat} aria-hidden className="font-[family-name:var(--font-klee)] text-2xl font-semibold text-sj-rose sm:text-3xl" initial={{ scale: 1 }} animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 0.45 }}>
              ドキッ
            </motion.span>
            <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-4 sm:gap-x-5" role="timer" aria-live="off" style={{ visibility: parts ? "visible" : "hidden" }}>
              {COUNTDOWN_UNITS.map((u) => {
                const v = parts ? (u.key === "days" ? String(parts.days) : pad(parts[u.key])) : "00";
                return (
                  <div key={u.key} className="flex flex-col items-center">
                    <span className="relative block h-[1.1em] overflow-hidden font-[family-name:var(--font-playfair)] text-[clamp(2.2rem,8vw,3.4rem)] italic leading-none text-sj-ink tabular-nums">
                      <AnimatePresence initial={false} mode="popLayout">
                        <motion.span key={v} className="block" initial={{ opacity: 0, y: "50%" }} animate={{ opacity: 1, y: "0%" }} exit={{ opacity: 0, y: "-50%" }} transition={{ duration: 0.5, ease: EASE }}>
                          {v}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <span className="font-[family-name:var(--font-klee)] text-[10px] font-semibold tracking-[0.3em] text-sj-ink/70">{u.label.toUpperCase()}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 font-[family-name:var(--font-playfair)] text-lg italic text-sj-rose">{formatWeddingDate()}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── The letter ──────────────────────────────────────────────────────── */

export function Letter() {
  return (
    <section className="relative overflow-hidden bg-sj-paper px-4 pb-14 pt-10" aria-labelledby="sj-details">
      <Sparkles seed={68} count={14} />
      <motion.div
        className="relative mx-auto max-w-xl -rotate-1 border border-sj-ink bg-white px-7 py-10 shadow-[10px_12px_0_rgba(228,138,166,0.35)] sm:px-12 sm:py-14"
        initial={{ opacity: 0, y: 40, rotate: -4 }}
        whileInView={{ opacity: 1, y: 0, rotate: -1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, ease: EASE }}
        style={{ backgroundImage: "repeating-linear-gradient(transparent 0 33px, rgba(183,154,214,0.35) 33px 34px)" }}
      >
        <p className="font-[family-name:var(--font-klee)] text-lg font-semibold text-sj-ink">Dear you,</p>
        <h2 id="sj-details" className="mt-6 font-[family-name:var(--font-playfair)] text-3xl italic leading-tight text-sj-ink sm:text-4xl">
          {wedding.detailsNote}
        </h2>
        <p className="mt-6 font-[family-name:var(--font-klee)] text-base font-semibold leading-[2.1] text-sj-ink/80">
          Until then, please keep {formatWeddingDate()} close to your heart. The rest of our story will reach you soon — maybe carried by a
          crow, maybe on a falling petal.
        </p>
        {wedding.details.length > 0 && (
          <dl className="mt-6 space-y-1 font-[family-name:var(--font-klee)] font-semibold text-sj-ink">
            {wedding.details.map((d) => (
              <div key={d.label} className="flex gap-4">
                <dt className="text-sj-rose">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-8 text-right font-[family-name:var(--font-klee)] text-lg font-semibold text-sj-ink">
          With love,
          <span className="mt-1 block font-[family-name:var(--font-playfair)] text-2xl italic">
            {A} <span className="text-sj-rose">&amp;</span> {B}
          </span>
        </p>
        {/* Wax seal */}
        <div aria-hidden className="absolute -bottom-7 left-8 grid h-16 w-16 place-items-center rounded-full bg-sj-rose shadow-[inset_0_-4px_8px_rgba(0,0,0,0.2),0_4px_10px_rgba(0,0,0,0.15)]">
          <Butterfly className="w-10" delay={0.4} />
        </div>
      </motion.div>

      <p className="mt-20 text-center font-[family-name:var(--font-playfair)] text-6xl italic text-sj-ink">fin.</p>
      <footer className="mx-auto mt-14 flex max-w-5xl flex-col items-center justify-between gap-2 border-t border-sj-ink/20 pt-6 font-[family-name:var(--font-klee)] text-xs font-semibold tracking-[0.3em] text-sj-ink/60 sm:flex-row">
        <span>
          {A.toUpperCase()} &amp; {B.toUpperCase()}
        </span>
        <span>{formatWeddingDate().toUpperCase()} · {formatWeddingDateJa()}</span>
      </footer>
    </section>
  );
}
