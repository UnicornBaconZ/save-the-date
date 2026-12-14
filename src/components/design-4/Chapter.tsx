"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { wedding, formatWeddingDate } from "@/config/wedding";
import { burstPoints, Crow, focusLines, MangaBlade, MangaSaya, streaks, WISTERIA_DROPS } from "@/components/manga/Art";

const POP = [0.2, 1.4, 0.4, 1] as const;
const STREAKS_A = streaks(3, 400);
const STREAKS_C = streaks(11, 300, 60);
const SHOCK_LINES = focusLines(21, 500, 300, 120, 120);
const SLASH_LINES = focusLines(33, 500, 360, 60, 200);
const BURST = burstPoints(5);

function Panel({
  children,
  className,
  delay = 0,
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  dark?: boolean;
}) {
  return (
    <motion.div
      className={`relative overflow-hidden border-[3px] border-manga-ink ${dark ? "bg-manga-ink text-white" : "bg-white"} ${className ?? ""}`}
      initial={{ opacity: 0, y: 40, rotate: -0.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function Bubble({ children, className, tail = "left" }: { children: React.ReactNode; className?: string; tail?: "left" | "right" }) {
  return (
    <div className={`absolute ${className ?? ""}`}>
      <div className="relative rounded-[50%] border-[3px] border-manga-ink bg-white px-6 py-5 text-center font-[family-name:var(--font-maru)] font-black leading-tight text-manga-ink sm:px-9 sm:py-7">
        {children}
        <svg
          viewBox="0 0 40 40"
          className={`absolute -bottom-7 h-9 w-9 ${tail === "left" ? "left-[22%] -scale-x-100" : "right-[22%]"}`}
          aria-hidden
        >
          <path d="M4 0 L36 38 L22 0 Z" fill="#fff" stroke="#0d0d0d" strokeWidth="3" strokeLinejoin="round" />
          <rect x="3" y="-3" width="21" height="6" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}

function Narration({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`absolute border-[3px] border-manga-ink bg-white px-4 py-3 font-[family-name:var(--font-maru)] text-sm font-bold leading-snug text-manga-ink shadow-[4px_4px_0_#0d0d0d] sm:text-base ${className ?? ""}`}>
      {children}
    </div>
  );
}

/* ── The slash: a full-width panel cut in two ────────────────────────── */

function SlashPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [cut, setCut] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setCut(true), 650);
    return () => window.clearTimeout(t);
  }, [inView]);

  const half = (top: boolean) => ({
    clipPath: top ? "polygon(0 0, 100% 0, 100% 38%, 0 62%)" : "polygon(0 62%, 100% 38%, 100% 100%, 0 100%)",
  });
  const split = { duration: 1.1, ease: [0.7, 0, 0.2, 1] as const, delay: 0.32 };

  const cover = (
    <div className="absolute inset-0 bg-manga-ink">
      <svg viewBox="0 0 1000 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d={SLASH_LINES} fill="#fff" opacity="0.9" />
        <circle cx="500" cy="360" r="70" fill="#0d0d0d" />
      </svg>
      <div className="absolute left-1/2 top-1/2 w-[110%] -translate-x-1/2 -translate-y-1/2 rotate-[-13deg]">
        <MangaBlade className="h-auto w-full" />
      </div>
      <p className="absolute left-[6%] top-[8%] font-[family-name:var(--font-maru)] text-lg font-black text-white sm:text-2xl">
        全集中——
      </p>
    </div>
  );

  return (
    <div ref={ref} className="relative h-[72svh] min-h-[420px] overflow-hidden border-[3px] border-manga-ink bg-white">
      {/* Revealed beneath */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="100%" height="100%" fill="url(#mg-tone)" opacity="0.18" />
        </svg>
        <motion.p
          className="relative mb-3 font-[family-name:var(--font-maru)] text-sm font-black tracking-[0.3em] text-manga-ink sm:text-base"
          initial={{ opacity: 0 }}
          animate={cut ? { opacity: 1 } : undefined}
          transition={{ delay: 0.9 }}
        >
          SAVE THE DATE
        </motion.p>
        <motion.p
          className="relative font-[family-name:var(--font-anton)] text-[clamp(3rem,12.5vw,11rem)] leading-[0.9] text-manga-ink"
          initial={{ scale: 1.5, opacity: 0 }}
          animate={cut ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.4, delay: 0.75, ease: POP }}
        >
          {formatWeddingDate().toUpperCase()}
        </motion.p>
        <motion.span
          aria-hidden
          className="absolute right-[6%] top-[8%] font-[family-name:var(--font-dela)] text-[clamp(5rem,16vw,12rem)] leading-none text-manga-red [-webkit-text-stroke:3px_#0d0d0d] [paint-order:stroke_fill]"
          initial={{ scale: 2.5, opacity: 0, rotate: 20 }}
          animate={cut ? { scale: 1, opacity: 1, rotate: 8 } : undefined}
          transition={{ duration: 0.3, delay: 0.55, ease: POP }}
        >
          斬
        </motion.span>
      </div>

      {/* The page before the cut */}
      <motion.div
        className="absolute inset-0"
        style={half(true)}
        animate={cut ? { x: "-8%", y: "-75%", rotate: -5 } : undefined}
        transition={split}
      >
        {cover}
      </motion.div>
      <motion.div
        className="absolute inset-0"
        style={half(false)}
        animate={cut ? { x: "8%", y: "75%", rotate: 5 } : undefined}
        transition={split}
      >
        {cover}
      </motion.div>

      {/* The stroke itself */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <motion.line
          x1="-2"
          y1="63"
          x2="102"
          y2="37"
          stroke="#fff"
          strokeWidth="5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 1 }}
          animate={cut ? { pathLength: 1, opacity: [1, 1, 0] } : undefined}
          transition={{ duration: 0.55, ease: [0.9, 0, 0.1, 1], times: [0, 0.5, 1] }}
          style={{ filter: "drop-shadow(0 0 6px #fff) drop-shadow(0 0 18px rgba(215,38,30,0.9))" }}
        />
      </svg>

      {!cut && (
        <motion.span
          aria-hidden
          className="absolute bottom-[8%] right-[6%] font-[family-name:var(--font-dela)] text-4xl text-white sm:text-6xl"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          …！
        </motion.span>
      )}
    </div>
  );
}

/* ── The drawing panel: chaki — the blade leaves the saya ─────────────── */

function DrawPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });
  return (
    <div ref={ref} className="relative h-[34svh] min-h-[220px] overflow-hidden border-[3px] border-manga-ink bg-white">
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <motion.path
          d={STREAKS_C}
          fill="#0d0d0d"
          initial={{ x: 200, opacity: 0 }}
          animate={inView ? { x: 0, opacity: 0.9 } : undefined}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
      </svg>
      <div className="absolute left-1/2 top-1/2 w-[92%] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={{ x: "0%" }}
          animate={inView ? { x: "-9%" } : undefined}
          transition={{ duration: 0.25, delay: 0.35, ease: [0.9, 0, 0.1, 1] }}
        >
          <MangaBlade className="block h-auto w-full" />
        </motion.div>
        <motion.div
          className="absolute inset-0"
          initial={{ x: "0%" }}
          animate={inView ? { x: "10%" } : undefined}
          transition={{ duration: 0.25, delay: 0.35, ease: [0.9, 0, 0.1, 1] }}
        >
          <MangaSaya className="block h-auto w-full" />
        </motion.div>
      </div>
      <motion.span
        aria-hidden
        className="absolute left-[38%] top-[6%] font-[family-name:var(--font-dela)] text-[clamp(2.4rem,7vw,5rem)] text-manga-ink"
        initial={{ scale: 0, rotate: -15 }}
        animate={inView ? { scale: 1, rotate: -6 } : undefined}
        transition={{ duration: 0.3, delay: 0.45, ease: POP }}
      >
        チャキッ
      </motion.span>
    </div>
  );
}

export function Chapter() {
  const [a, b] = wedding.partners;
  return (
    <section className="mx-auto max-w-6xl px-3 pb-4 pt-16 sm:px-6 sm:pt-24" aria-label="Chapter one">
      <div className="mb-8 flex items-end justify-between border-b-[3px] border-manga-ink pb-3">
        <p className="font-[family-name:var(--font-anton)] text-3xl tracking-wide text-manga-ink sm:text-5xl">CHAPTER 1</p>
        <p className="font-[family-name:var(--font-maru)] text-sm font-black text-manga-ink sm:text-lg">鴉の知らせ · The Crow&apos;s News</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-6 sm:gap-4">
        {/* A — the crow arrives */}
        <Panel className="h-[46svh] min-h-[320px] sm:col-span-4">
          <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            <path d={STREAKS_A} fill="#0d0d0d" opacity="0.85" />
          </svg>
          <motion.div
            className="absolute right-[6%] top-[30%] w-[48%]"
            initial={{ x: "70%" }}
            whileInView={{ x: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Crow className="h-auto w-full" />
          </motion.div>
          <span aria-hidden className="absolute bottom-[8%] right-[8%] font-[family-name:var(--font-dela)] text-5xl text-manga-ink sm:text-7xl">
            バサッ
          </span>
          <Bubble className="left-[5%] top-[7%] max-w-[60%]" tail="right">
            <span className="block text-xl sm:text-3xl">カァー！カァー！</span>
            <span className="mt-1 block text-sm sm:text-lg">CAW! CAW! URGENT NEWS!</span>
          </Bubble>
        </Panel>

        {/* B — the shock */}
        <Panel className="h-[46svh] min-h-[320px] sm:col-span-2" dark delay={0.15}>
          <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
            <path d={SHOCK_LINES} fill="#fff" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 220 170" className="absolute w-[118%] max-w-none" aria-hidden>
              <polygon points={BURST} fill="#fff" stroke="#0d0d0d" strokeWidth="3" />
            </svg>
            <p className="relative max-w-[11ch] text-center font-[family-name:var(--font-anton)] text-[clamp(1.9rem,4vw,2.8rem)] uppercase leading-[0.95] text-manga-ink">
              They&apos;re getting <span className="text-manga-red">married</span>?!
            </p>
          </div>
        </Panel>

        {/* C — the draw */}
        <div className="sm:col-span-6">
          <DrawPanel />
        </div>

        {/* D — the cut */}
        <div className="sm:col-span-6">
          <SlashPanel />
        </div>

        {/* E — moon & wisteria */}
        <Panel className="h-[44svh] min-h-[300px] sm:col-span-3">
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
            <rect width="400" height="300" fill="url(#mg-tone)" opacity="0.55" />
            <circle cx="270" cy="150" r="88" fill="#fff" stroke="#0d0d0d" strokeWidth="3" />
            {WISTERIA_DROPS.map((w, i) => (
              <g key={i}>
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
          <Narration className="bottom-[8%] left-[6%] max-w-[70%]">Under the full moon, two paths became one.</Narration>
        </Panel>

        {/* F — the promise */}
        <Panel className="h-[44svh] min-h-[300px] sm:col-span-3" delay={0.15}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="font-[family-name:var(--font-maru)] text-xs font-black tracking-[0.3em] text-manga-ink/60">
              {a.toUpperCase()} &amp; {b.toUpperCase()}
            </p>
            <p className="font-[family-name:var(--font-anton)] text-[clamp(2rem,4.5vw,3.4rem)] uppercase leading-[0.95] text-manga-ink">
              Our story continues
            </p>
            <p className="max-w-xs font-[family-name:var(--font-maru)] text-base font-bold leading-relaxed text-manga-ink">
              …and we would love you to be part of it.
            </p>
            <span aria-hidden className="mt-2 grid h-12 w-12 rotate-[-6deg] place-items-center border-[3px] border-manga-red font-[family-name:var(--font-dela)] text-2xl text-manga-red">
              結
            </span>
          </div>
        </Panel>
      </div>
    </section>
  );
}
