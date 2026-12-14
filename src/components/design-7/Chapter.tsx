"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { wedding } from "@/config/wedding";
import { burstPoints, focusLines, streaks, WISTERIA_DROPS } from "@/components/manga/Art";
import { MangaCrow } from "./MangaCrow";
import { DrawPanel, SlashPanel } from "./SwordScenes";

const POP = [0.2, 1.4, 0.4, 1] as const;
const STREAKS_A = streaks(3, 400);
const SHOCK_LINES = focusLines(21, 500, 500, 140, 150);
const BURST = burstPoints(5);

/**
 * A panel that is wiped in with a diagonal ink stroke. The outer element is
 * observed (never clipped) so the in-view trigger always fires.
 */
function Panel({
  children,
  className = "",
  delay = 0,
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  dark?: boolean;
}) {
  return (
    <motion.div className={`relative ${className}`} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
      <motion.div
        className={`absolute inset-0 overflow-hidden border-[3px] border-manga-ink ${dark ? "bg-manga-ink text-white" : "bg-white"}`}
        variants={{
          hidden: { clipPath: "polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)" },
          shown: { clipPath: "polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)" },
        }}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1], delay }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{ hidden: { scale: 1.08 }, shown: { scale: 1 } }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Bubble({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[50%] border-[3px] border-manga-ink bg-white px-5 py-3.5 text-center font-[family-name:var(--font-maru)] font-black leading-tight text-manga-ink sm:px-9 sm:py-7 ${className}`}>
      {children}
      <svg viewBox="0 0 40 40" className="absolute -bottom-7 right-[18%] h-9 w-9" aria-hidden>
        <path d="M4 0 L36 38 L22 0 Z" fill="#fff" stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" />
        <rect x="3" y="-3" width="21" height="6" fill="#fff" />
      </svg>
    </div>
  );
}

/* ── A · The crow arrives ────────────────────────────────────────────── */

function CrowPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [cawing, setCawing] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setCawing(true), 1150);
    return () => window.clearTimeout(t);
  }, [inView]);

  return (
    <div ref={ref} className="absolute inset-0">
      {/* Streaks stream past the crow */}
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <g style={{ animation: "d7-stream 0.9s linear infinite" }}>
          <path d={STREAKS_A} fill="#0d0d0d" opacity="0.8" />
          <path d={STREAKS_A} fill="#0d0d0d" opacity="0.8" transform="translate(1000 0)" />
        </g>
      </svg>

      <motion.div
        className="absolute right-[4%] top-[46%] w-[54%] sm:right-[6%] sm:top-[24%] sm:w-[44%]"
        initial={{ x: "90%", y: "-40%", rotate: -14 }}
        animate={inView ? { x: ["90%", "-6%", "0%"], y: ["-40%", "8%", "0%"], rotate: [-14, 6, 0] } : undefined}
        transition={{ duration: 1.05, times: [0, 0.75, 1], ease: ["easeOut", "easeInOut"] }}
      >
        <motion.div animate={cawing ? { y: [0, -6, 0] } : undefined} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}>
          <MangaCrow pose={cawing ? "caw" : "fly"} className="h-auto w-full" />
        </motion.div>
      </motion.div>

      <motion.span
        aria-hidden
        className="absolute bottom-[7%] right-[8%] font-[family-name:var(--font-dela)] text-5xl text-manga-ink sm:text-7xl"
        initial={{ scale: 0, rotate: -12 }}
        animate={inView ? { scale: 1, rotate: -4 } : undefined}
        transition={{ duration: 0.3, ease: POP, delay: 0.7 }}
      >
        バサッ
      </motion.span>

      <motion.div
        className="absolute left-[5%] top-[5%] max-w-[78%] origin-bottom-right sm:top-[7%] sm:max-w-[60%]"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={cawing ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.32, ease: POP }}
      >
        <Bubble>
          <span className="block whitespace-nowrap text-lg sm:text-3xl">カァー！カァー！</span>
          <span className="mt-1 block whitespace-nowrap text-xs sm:text-lg">CAW! CAW! URGENT NEWS!</span>
        </Bubble>
      </motion.div>
    </div>
  );
}

/* ── B · The shock ───────────────────────────────────────────────────── */

function ShockPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div ref={ref} className="absolute inset-0">
      <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[260%] -translate-x-1/2 -translate-y-1/2" style={{ animation: "d7-spin 40s linear infinite" }}>
        <svg viewBox="0 0 1000 1000" className="h-full w-full">
          <path d={SHOCK_LINES} fill="#fff" />
        </svg>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.svg
          viewBox="0 0 220 170"
          className="absolute w-[118%] max-w-none"
          aria-hidden
          initial={{ scale: 0, rotate: -10 }}
          animate={inView ? { scale: 1, rotate: 0 } : undefined}
          transition={{ duration: 0.35, ease: POP, delay: 0.35 }}
        >
          <polygon points={BURST} fill="#fff" stroke="#0d0d0d" strokeWidth="3" />
        </motion.svg>
        <motion.p
          className="relative max-w-[11ch] text-center font-[family-name:var(--font-anton)] text-[clamp(1.9rem,4vw,2.8rem)] uppercase leading-[0.95] text-manga-ink"
          initial={{ scale: 1.6, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1, x: [0, 0, -4, 4, -3, 3, 0] } : undefined}
          transition={{
            scale: { duration: 0.3, ease: POP, delay: 0.5 },
            opacity: { duration: 0.15, delay: 0.5 },
            x: { duration: 0.5, delay: 0.85 },
          }}
        >
          They&apos;re getting <span className="text-manga-red">married</span>?!
        </motion.p>
      </div>
    </div>
  );
}

/* ── E · Moon & wisteria ─────────────────────────────────────────────── */

function MoonPanel() {
  return (
    <>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect width="400" height="300" fill="url(#mg-tone)" opacity="0.55" />
        <circle cx="270" cy="150" r="104" fill="#fff" opacity="0.55" />
        <circle cx="270" cy="150" r="88" fill="#fff" stroke="#0d0d0d" strokeWidth="3" />
        {WISTERIA_DROPS.map((w, i) => (
          <g key={i} style={{ transformOrigin: `${w.x}px 0px`, animation: `d7-sway ${5 + (i % 4)}s ease-in-out ${-i * 0.7}s infinite` }}>
            <line x1={w.x} y1="0" x2={w.x} y2="10" stroke="#0d0d0d" strokeWidth="2" />
            {w.blooms.map((c, j) => (
              <ellipse
                key={j}
                cx={c.cx}
                cy={c.cy}
                rx={c.rx}
                ry={c.ry}
                transform={`rotate(${c.rot} ${c.cx} ${c.cy})`}
                fill={c.dark ? "#0d0d0d" : "#fff"}
                stroke="#0d0d0d"
                strokeWidth="1.3"
              />
            ))}
          </g>
        ))}
        <path d="M0 0 H400 V14 Q200 26 0 14 Z" fill="#0d0d0d" />
      </svg>
      <motion.div
        className="absolute bottom-[8%] left-[6%] max-w-[70%] border-[3px] border-manga-ink bg-white px-4 py-3 font-[family-name:var(--font-maru)] text-sm font-bold leading-snug text-manga-ink shadow-[4px_4px_0_#0d0d0d] sm:text-base"
        initial={{ x: -30, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Under the full moon, two paths became one.
      </motion.div>
    </>
  );
}

/* ── F · The promise ─────────────────────────────────────────────────── */

function PromisePanel() {
  const [a, b] = wedding.partners;
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-[family-name:var(--font-maru)] text-xs font-black tracking-[0.3em] text-manga-ink/60">
        {a.toUpperCase()} &amp; {b.toUpperCase()}
      </p>
      <p className="font-[family-name:var(--font-anton)] text-[clamp(2rem,4.5vw,3.4rem)] uppercase leading-[0.95] text-manga-ink">Our story continues</p>
      <p className="max-w-xs font-[family-name:var(--font-maru)] text-base font-bold leading-relaxed text-manga-ink">…and we would love you to be part of it.</p>
      <motion.span
        aria-hidden
        className="mt-2 grid h-14 w-14 place-items-center border-[3px] border-manga-red font-[family-name:var(--font-dela)] text-3xl text-manga-red"
        initial={{ scale: 2.4, opacity: 0, rotate: -24 }}
        whileInView={{ scale: 1, opacity: 1, rotate: -6 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.28, delay: 0.6, ease: [0.5, 0, 0.75, 0] }}
      >
        結
      </motion.span>
    </div>
  );
}

export function Chapter() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-4 pt-16 sm:px-6 sm:pt-24" aria-label="Chapter one">
      <motion.div
        className="mb-8 flex items-end justify-between border-b-[3px] border-manga-ink pb-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="font-[family-name:var(--font-anton)] text-3xl tracking-wide text-manga-ink sm:text-5xl">CHAPTER 1</p>
        <p className="font-[family-name:var(--font-maru)] text-sm font-black text-manga-ink sm:text-lg">鴉の知らせ · The Crow&apos;s News</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-6 sm:gap-4">
        {/* Right to left: the crow (read first) sits on the right, the shock on the left. */}
        <Panel className="h-[46svh] min-h-[320px] sm:col-span-4 sm:col-start-3 sm:row-start-1">
          <CrowPanel />
        </Panel>
        <Panel className="h-[46svh] min-h-[320px] sm:col-span-2 sm:col-start-1 sm:row-start-1" dark delay={0.12}>
          <ShockPanel />
        </Panel>

        <div className="sm:col-span-6">
          <DrawPanel />
        </div>
        <div className="sm:col-span-6">
          <SlashPanel />
        </div>

        <Panel className="h-[44svh] min-h-[300px] sm:col-span-3">
          <MoonPanel />
        </Panel>
        <Panel className="h-[44svh] min-h-[300px] sm:col-span-3" delay={0.12}>
          <PromisePanel />
        </Panel>
      </div>
    </section>
  );
}
