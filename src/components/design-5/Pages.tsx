"use client";

import { AnimatePresence, motion } from "motion/react";
import { wedding, formatWeddingDate, monthName } from "@/config/wedding";
import { COUNTDOWN_UNITS, pad, useCountdown } from "@/components/shared/Countdown";
import { burstPoints, focusLines, MangaBlade, MangaSaya, streaks, WISTERIA_DROPS } from "@/components/manga/Art";
import type { PageRenderer } from "./Book";
import { KasugaiCrow } from "./KasugaiCrow";

/*
 * Page contents for the volume, in reading order. Sizes use container units
 * (cqw) so every page scales with the book rather than the viewport.
 */

const POP = [0.2, 1.4, 0.4, 1] as const;
const [A, B] = wedding.partners;
const MONTH = monthName().toUpperCase();

const COVER_LINES = focusLines(51, 500, 520, 230, 150);
const CROW_LINES = focusLines(52, 500, 700, 140, 130);
const BREATH_LINES = focusLines(53, 500, 700, 90, 180);
const SLASH_LINES = focusLines(54, 500, 700, 60, 200);
const DATE_LINES = focusLines(55, 500, 700, 200, 160);
const STREAKS = streaks(56, 300, 40);
const BURST = burstPoints(57, 16, 104, 72);

function Page({
  n,
  children,
  className = "",
  bleed = false,
}: {
  n?: string;
  children: React.ReactNode;
  className?: string;
  bleed?: boolean;
}) {
  return (
    <div className={`@container relative h-full w-full overflow-hidden bg-page text-manga-ink ${className}`}>
      <div className={`absolute ${bleed ? "inset-0" : "inset-[5cqw] bottom-[9cqw]"}`}>{children}</div>
      {n && (
        <span className="absolute bottom-[3cqw] left-1/2 -translate-x-1/2 font-[family-name:var(--font-bebas)] text-[3.4cqw] tracking-[0.2em] text-manga-ink/60">
          {n}
        </span>
      )}
    </div>
  );
}

/** A bordered panel; `order` hints at right-to-left reading in the corner. */
function Panel({ children, className = "", dark = false }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`relative overflow-hidden border-[0.8cqw] border-manga-ink ${dark ? "bg-manga-ink text-white" : "bg-white"} ${className}`}>
      {children}
    </div>
  );
}

function Bubble({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`absolute rounded-[50%] border-[0.6cqw] border-manga-ink bg-white px-[5cqw] py-[3.5cqw] text-center font-[family-name:var(--font-mplus)] font-extrabold leading-tight ${className}`}>
      {children}
    </div>
  );
}

/* ── 0 · Cover ───────────────────────────────────────────────────────── */

const Cover: PageRenderer = () => (
  <Page bleed>
    <svg viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="1000" height="1400" fill="#fff" />
      <path d={COVER_LINES} fill="#0d0d0d" transform="translate(0 180)" />
      <circle cx="500" cy="700" r="260" fill="#fff" stroke="#0d0d0d" strokeWidth="8" />
      <circle cx="500" cy="700" r="260" fill="url(#mg-tone-l)" mask="url(#mg-mask-down)" opacity="0.4" />
      <g transform="scale(2.5)">
        {WISTERIA_DROPS.map((w, i) => (
          <g key={i}>
            {w.blooms.map((c, j) => (
              <ellipse key={j} cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry} fill={c.dark ? "#0d0d0d" : "#fff"} stroke="#0d0d0d" strokeWidth="1.2" transform={`rotate(${c.rot} ${c.cx} ${c.cy})`} />
            ))}
          </g>
        ))}
        <path d="M0 0 H400 V12 Q200 24 0 12 Z" fill="#0d0d0d" />
      </g>
    </svg>
    <div className="absolute left-1/2 top-[50%] w-[118%] -translate-x-1/2 -translate-y-1/2 rotate-[-28deg]">
      <MangaBlade className="h-auto w-full drop-shadow-[1.2cqw_1.2cqw_0_#0d0d0d]" />
    </div>

    {/* Vertical Japanese title, top right as on a real volume */}
    <div className="absolute right-[4cqw] top-[6cqw] flex flex-col items-center bg-manga-red px-[2cqw] py-[3cqw] text-white shadow-[1cqw_1cqw_0_#0d0d0d]">
      <span className="font-[family-name:var(--font-rampart)] text-[11cqw] leading-[1.02] [writing-mode:vertical-rl]">ふたりの約束</span>
    </div>
    <p className="absolute left-[5cqw] top-[6cqw] bg-manga-ink px-[2cqw] py-[1cqw] font-[family-name:var(--font-bebas)] text-[5cqw] leading-none tracking-[0.1em] text-white">
      VOL. 01
    </p>
    <p className="absolute left-[5cqw] top-[15cqw] max-w-[40cqw] font-[family-name:var(--font-bebas)] text-[5cqw] leading-[0.95] tracking-[0.06em] text-manga-ink [-webkit-text-stroke:0.5cqw_#fff] [paint-order:stroke_fill]">
      THE PROMISE OF TWO
    </p>

    <h1 className="absolute inset-x-0 bottom-[25cqw] text-center font-[family-name:var(--font-bebas)] text-[17cqw] leading-[0.82] text-manga-ink [-webkit-text-stroke:1.2cqw_#fff] [paint-order:stroke_fill]">
      {A}
      <span className="block text-[9cqw] text-manga-red">&amp;</span>
      {B}
    </h1>

    {/* Obi — the paper band wrapped around new volumes */}
    <div className="absolute inset-x-0 bottom-0 h-[20cqw] border-t-[0.8cqw] border-manga-ink bg-manga-red px-[5cqw] py-[2.5cqw] text-white">
      <p className="font-[family-name:var(--font-mplus)] text-[3.2cqw] font-extrabold tracking-[0.15em]">話題の新刊！ · THE WEDDING OF THE YEAR</p>
      <p className="mt-[0.5cqw] whitespace-nowrap font-[family-name:var(--font-bebas)] text-[8.6cqw] leading-none tracking-[0.03em]">
        SAVE THE DATE · {formatWeddingDate().toUpperCase()}
      </p>
    </div>
  </Page>
);

/* ── 1 · Contents ────────────────────────────────────────────────────── */

const TOC = [
  ["第一話", "鴉の報せ", "The Crow's News", "3"],
  ["第二話", "抜刀", "The Drawing", "5"],
  ["第三話", "約束の日", "The Promised Day", "6"],
  ["次巻予告", "", "Next Volume", "8"],
  ["あとがき", "", "Afterword", "9"],
] as const;

const Contents: PageRenderer = () => (
  <Page n="2">
    <div className="flex h-full flex-col">
      <p className="font-[family-name:var(--font-rampart)] text-[12cqw] leading-none">目次</p>
      <p className="mt-[1cqw] font-[family-name:var(--font-bebas)] text-[5cqw] tracking-[0.2em] text-manga-ink/60">CONTENTS</p>
      <ol className="mt-[8cqw] space-y-[5cqw]">
        {TOC.map(([no, jp, en, page]) => (
          <li key={en} className="flex items-baseline gap-[2cqw]">
            <span className="shrink-0 font-[family-name:var(--font-mplus)] text-[3.6cqw] font-extrabold text-manga-red">{no}</span>
            <span className="shrink-0 font-[family-name:var(--font-mplus)] text-[4.4cqw] font-bold">
              {jp && <span className="mr-[1.5cqw]">{jp}</span>}
              <span className="font-[family-name:var(--font-bebas)] text-[5cqw] tracking-[0.04em]">{en}</span>
            </span>
            <span aria-hidden className="mb-[1cqw] flex-1 border-b-[0.5cqw] border-dotted border-manga-ink/50" />
            <span className="font-[family-name:var(--font-bebas)] text-[5cqw]">{page}</span>
          </li>
        ))}
      </ol>
      <div className="mt-auto flex items-end justify-between">
        <KasugaiCrow className="w-[38cqw]" flap={false} scroll={false} />
        <p className="max-w-[42cqw] text-right font-[family-name:var(--font-mplus)] text-[3cqw] font-bold leading-relaxed text-manga-ink/70">
          This volume reads from right to left. Begin with the top-right panel on each page.
        </p>
      </div>
    </div>
  </Page>
);

/* ── 2 · Chapter 1 title page ────────────────────────────────────────── */

const ChapterOne: PageRenderer = (active) => (
  <Page n="3" bleed>
    <svg viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect width="1000" height="1400" fill="url(#mg-tone)" opacity="0.35" />
      <path d={CROW_LINES} fill="#0d0d0d" />
    </svg>
    <motion.div
      className="absolute left-[8cqw] top-[48%] w-[84cqw]"
      initial={false}
      animate={active ? { x: "0%", opacity: 1 } : { x: "40%", opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: active ? 0.1 : 0 }}
    >
      <KasugaiCrow className="h-auto w-full" halo />
    </motion.div>
    <div className="absolute right-[6cqw] top-[6cqw] flex flex-col items-center bg-white px-[3cqw] py-[3cqw] [writing-mode:vertical-rl] border-[0.8cqw] border-manga-ink">
      <span className="font-[family-name:var(--font-mplus)] text-[4.5cqw] font-extrabold text-manga-red">第一話</span>
      <span className="mt-[2cqw] font-[family-name:var(--font-rampart)] text-[12cqw] leading-none">鴉の報せ</span>
    </div>
    <p className="absolute bottom-[7cqw] left-[6cqw] bg-manga-ink px-[3cqw] py-[1.5cqw] font-[family-name:var(--font-bebas)] text-[7cqw] leading-none tracking-[0.05em] text-white">
      CHAPTER 1 · THE CROW&apos;S NEWS
    </p>
  </Page>
);

/* ── 3 · The news (panels read right → left) ─────────────────────────── */

const TheNews: PageRenderer = (active) => (
  <Page n="4">
    <div className="grid h-full grid-rows-[1.1fr_1fr_1.2fr] gap-[2.4cqw]">
      <Panel>
        <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d={STREAKS} fill="#0d0d0d" opacity="0.8" />
        </svg>
        <KasugaiCrow className="absolute bottom-[2cqw] left-[3cqw] w-[40cqw]" halo />
        <Bubble className="right-[3cqw] top-[3cqw] w-[48cqw]">
          <span className="block text-[5cqw]">伝令！伝令！</span>
          <span className="block text-[3.2cqw]">CAW! A MESSAGE FOR EVERYONE!</span>
        </Bubble>
      </Panel>
      <div className="flex flex-row-reverse gap-[2.4cqw]">
        <Panel className="flex-1">
          <div className="absolute inset-0 grid place-items-center p-[3cqw]">
            <p className="border-[0.5cqw] border-manga-ink bg-white px-[3cqw] py-[2cqw] font-[family-name:var(--font-mplus)] text-[3.4cqw] font-bold leading-snug">
              A letter, sealed in vermilion, tied to its leg…
            </p>
          </div>
        </Panel>
        <Panel className="flex-1">
          <svg viewBox="0 0 200 160" className="absolute inset-0 h-full w-full" aria-hidden>
            <rect width="200" height="160" fill="url(#mg-tone)" opacity="0.3" />
            <rect x="40" y="30" width="120" height="100" fill="#fff" stroke="#0d0d0d" strokeWidth="3" transform="rotate(-6 100 80)" />
            <path d="M48 44 L100 84 L152 44" fill="none" stroke="#0d0d0d" strokeWidth="2.5" transform="rotate(-6 100 80)" />
          </svg>
          <motion.span
            className="absolute left-1/2 top-[55%] grid h-[11cqw] w-[11cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-manga-red font-[family-name:var(--font-rampart)] text-[6cqw] text-white"
            initial={false}
            animate={active ? { scale: 1, rotate: -8 } : { scale: 0, rotate: -40 }}
            transition={{ duration: 0.35, ease: POP, delay: active ? 0.35 : 0 }}
          >
            結
          </motion.span>
        </Panel>
      </div>
      <Panel dark>
        <svg viewBox="0 0 220 170" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <polygon points={BURST} fill="#fff" stroke="#0d0d0d" strokeWidth="3" />
        </svg>
        <motion.p
          className="absolute inset-0 grid place-items-center px-[10cqw] text-center font-[family-name:var(--font-bebas)] text-[9cqw] leading-[0.9] text-manga-ink"
          initial={false}
          animate={active ? { scale: 1, opacity: 1 } : { scale: 1.4, opacity: 0 }}
          transition={{ duration: 0.3, ease: POP, delay: active ? 0.75 : 0 }}
        >
          <span>
            {A.toUpperCase()} &amp; {B.toUpperCase()} ARE <span className="text-manga-red">GETTING MARRIED</span>?!
          </span>
        </motion.p>
      </Panel>
    </div>
  </Page>
);

/* ── 4 · Chapter 2: the drawing ──────────────────────────────────────── */

const TheDrawing: PageRenderer = (active) => (
  <Page n="5">
    <div className="grid h-full grid-rows-[auto_1fr_1.3fr] gap-[2.4cqw]">
      <div className="flex items-baseline justify-end gap-[2cqw] border-b-[0.8cqw] border-manga-ink pb-[1cqw]">
        <span className="font-[family-name:var(--font-bebas)] text-[6cqw] leading-none">CHAPTER 2 · THE DRAWING</span>
        <span className="font-[family-name:var(--font-rampart)] text-[6cqw] leading-none">抜刀</span>
      </div>
      <Panel>
        <div className="absolute left-1/2 top-1/2 w-[110%] -translate-x-1/2 -translate-y-1/2">
          <motion.div initial={false} animate={active ? { x: "-12%" } : { x: "0%" }} transition={{ duration: 0.25, delay: active ? 0.4 : 0, ease: [0.9, 0, 0.1, 1] }}>
            <MangaBlade className="block h-auto w-full" />
          </motion.div>
          <motion.div className="absolute inset-0" initial={false} animate={active ? { x: "14%" } : { x: "0%" }} transition={{ duration: 0.25, delay: active ? 0.4 : 0, ease: [0.9, 0, 0.1, 1] }}>
            <MangaSaya className="block h-auto w-full" />
          </motion.div>
        </div>
        <motion.span
          aria-hidden
          className="absolute right-[5cqw] top-[2cqw] font-[family-name:var(--font-rampart)] text-[11cqw] leading-none"
          initial={false}
          animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: POP, delay: active ? 0.55 : 0 }}
        >
          チャキッ
        </motion.span>
      </Panel>
      <Panel dark>
        <svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d={BREATH_LINES} fill="#fff" opacity="0.85" />
          <ellipse cx="500" cy="350" rx="330" ry="190" fill="#0d0d0d" />
        </svg>
        <p className="absolute inset-0 grid place-items-center text-center">
          <span>
            <span className="block font-[family-name:var(--font-rampart)] text-[13cqw] leading-none text-white">全集中</span>
            <span className="mt-[2cqw] block font-[family-name:var(--font-bebas)] text-[5cqw] tracking-[0.3em] text-white">TOTAL CONCENTRATION</span>
          </span>
        </p>
      </Panel>
    </div>
  </Page>
);

/* ── 5 · The cut (right page of the climactic spread) ────────────────── */

const TheCut: PageRenderer = (active) => {
  const split = { duration: 1, ease: [0.7, 0, 0.2, 1] as const, delay: active ? 0.45 : 0 };
  const cover = (
    <div className="absolute inset-0 bg-manga-ink">
      <svg viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d={SLASH_LINES} fill="#fff" transform="translate(0 0)" />
      </svg>
      <div className="absolute left-1/2 top-1/2 w-[150%] -translate-x-1/2 -translate-y-1/2 rotate-[-55deg]">
        <MangaBlade className="h-auto w-full" />
      </div>
    </div>
  );
  return (
    <Page n="6" bleed>
      {/* Beneath the cut */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="100%" height="100%" fill="url(#mg-tone)" opacity="0.2" />
        </svg>
        <motion.span
          className="relative font-[family-name:var(--font-rampart)] text-[46cqw] leading-none text-manga-red"
          initial={false}
          animate={active ? { scale: 1, rotate: 6, opacity: 1 } : { scale: 2, rotate: 20, opacity: 0 }}
          transition={{ duration: 0.35, ease: POP, delay: active ? 0.75 : 0 }}
        >
          斬
        </motion.span>
        <motion.p
          className="relative mt-[4cqw] bg-manga-ink px-[4cqw] py-[1.5cqw] font-[family-name:var(--font-bebas)] text-[8cqw] tracking-[0.15em] text-white"
          initial={false}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.4, delay: active ? 1 : 0 }}
        >
          SAVE THE DATE
        </motion.p>
      </div>

      <motion.div
        className="absolute inset-0"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 28%, 0 72%)" }}
        initial={false}
        animate={active ? { x: "-14%", y: "-80%", rotate: -6 } : { x: 0, y: 0, rotate: 0 }}
        transition={split}
      >
        {cover}
      </motion.div>
      <motion.div
        className="absolute inset-0"
        style={{ clipPath: "polygon(0 72%, 100% 28%, 100% 100%, 0 100%)" }}
        initial={false}
        animate={active ? { x: "14%", y: "80%", rotate: 6 } : { x: 0, y: 0, rotate: 0 }}
        transition={split}
      >
        {cover}
      </motion.div>

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <motion.line
          x1="102"
          y1="27"
          x2="-2"
          y2="73"
          stroke="#fff"
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
          initial={false}
          animate={active ? { pathLength: [0, 1, 1], opacity: [1, 1, 0] } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.8, delay: active ? 0.1 : 0, times: [0, 0.5, 1], ease: [0.9, 0, 0.1, 1] }}
          style={{ filter: "drop-shadow(0 0 6px #fff) drop-shadow(0 0 16px rgba(215,38,30,0.9))" }}
        />
      </svg>
    </Page>
  );
};

/* ── 6 · The date (left page of the spread) ──────────────────────────── */

const TheDate: PageRenderer = (active) => (
  <Page n="7" bleed>
    <svg viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <path d={DATE_LINES} fill="#0d0d0d" />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
      <motion.p
        className="bg-white px-[3cqw] font-[family-name:var(--font-mplus)] text-[4cqw] font-extrabold tracking-[0.3em]"
        initial={false}
        animate={active ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: active ? 1.05 : 0 }}
      >
        第三話 · 約束の日
      </motion.p>
      <motion.p
        className="font-[family-name:var(--font-bebas)] leading-[0.82] text-manga-ink [-webkit-text-stroke:2cqw_#fff] [paint-order:stroke_fill]"
        // Size the month to its length so long months still fit the page.
        style={{ fontSize: `${Math.min(30, 210 / MONTH.length)}cqw` }}
        initial={false}
        animate={active ? { scale: 1, opacity: 1 } : { scale: 1.6, opacity: 0 }}
        transition={{ duration: 0.4, ease: POP, delay: active ? 1.15 : 0 }}
      >
        {MONTH}
        <span className="block text-[52cqw] text-manga-red">{wedding.date.day}</span>
      </motion.p>
    </div>
  </Page>
);

/* ── 7 · Next volume (countdown) ─────────────────────────────────────── */

function NextVolumeBody({ active }: { active: boolean }) {
  const state = useCountdown();
  const parts = state.status === "counting" ? state.parts : null;
  return (
    <div className="flex h-full flex-col">
      <p className="font-[family-name:var(--font-rampart)] text-[10cqw] leading-none text-manga-red">次巻予告</p>
      <p className="mt-[1cqw] font-[family-name:var(--font-bebas)] text-[5cqw] tracking-[0.2em] text-manga-ink/60">NEXT VOLUME</p>
      <Panel className="mt-[5cqw] flex-1" dark>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-[4cqw] p-[5cqw] text-center">
          <p className="font-[family-name:var(--font-bebas)] text-[13cqw] leading-[0.9]">
            VOL. 02
            <span className="block text-[9cqw] text-manga-red">THE WEDDING</span>
          </p>
          <p className="font-[family-name:var(--font-mplus)] text-[3.6cqw] font-bold text-white/80">Releases {formatWeddingDate()}</p>
          {state.status !== "unconfigured" && state.status !== "arrived" && (
            <div className="grid w-full grid-cols-4 gap-[2cqw]" role="timer" aria-live="off" style={{ visibility: parts ? "visible" : "hidden" }}>
              {COUNTDOWN_UNITS.map((u, i) => {
                const v = parts ? (u.key === "days" ? String(parts.days) : pad(parts[u.key])) : "00";
                return (
                  <motion.div
                    key={u.key}
                    className="bg-white pb-[1.5cqw] pt-[2cqw] text-manga-ink shadow-[1cqw_1cqw_0_#d7261e]"
                    initial={false}
                    animate={active ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.35, ease: POP, delay: active ? 0.3 + i * 0.1 : 0 }}
                  >
                    <span className="relative block h-[1em] overflow-hidden font-[family-name:var(--font-bebas)] text-[10cqw] leading-none tabular-nums">
                      <AnimatePresence initial={false} mode="popLayout">
                        <motion.span key={v} className="block" initial={{ y: "-100%" }} animate={{ y: "0%" }} exit={{ y: "100%" }} transition={{ duration: 0.3 }}>
                          {v}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <span className="block font-[family-name:var(--font-mplus)] text-[2.4cqw] font-extrabold tracking-[0.15em]">
                      {u.kanji} {u.label.toUpperCase()}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </Panel>
    </div>
  );
}
const NextVolume: PageRenderer = (active) => (
  <Page n="8">
    <NextVolumeBody active={active} />
  </Page>
);

/* ── 8 · Afterword ───────────────────────────────────────────────────── */

const Afterword: PageRenderer = () => (
  <Page n="9">
    <div className="flex h-full flex-col">
      <p className="font-[family-name:var(--font-rampart)] text-[11cqw] leading-none">あとがき</p>
      <p className="mt-[1cqw] font-[family-name:var(--font-bebas)] text-[5cqw] tracking-[0.2em] text-manga-ink/60">AFTERWORD</p>
      <div className="relative mt-[6cqw] flex-1 rounded-[3cqw] border-[0.6cqw] border-dashed border-manga-ink p-[5cqw] font-[family-name:var(--font-mplus)] text-[3.8cqw] font-bold leading-[1.75]">
        <p>Thank you so much for reading volume one!</p>
        <p className="mt-[3cqw]">
          Our story continues, and we would love you to be part of it. Please keep {formatWeddingDate()} free.
        </p>
        <p className="mt-[3cqw] text-manga-red">{wedding.detailsNote}</p>
        <p className="mt-[3cqw]">Until then — keep your heart ablaze!</p>
        <p className="mt-[4cqw] text-right">— {A} &amp; {B}</p>
        {wedding.details.length > 0 && (
          <dl className="mt-[3cqw] space-y-[1cqw] text-[3.2cqw]">
            {wedding.details.map((d) => (
              <div key={d.label} className="flex gap-[2cqw]">
                <dt className="text-manga-red">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <KasugaiCrow className="absolute -bottom-[1cqw] left-[3cqw] w-[28cqw] -scale-x-100" flap={false} scroll={false} />
      </div>
    </div>
  </Page>
);

/* ── 9 · Back cover ──────────────────────────────────────────────────── */

const BackCover: PageRenderer = () => (
  <Page bleed className="!bg-manga-ink text-white">
    <svg viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-30" aria-hidden>
      <rect width="1000" height="1400" fill="url(#mg-hatch)" style={{ filter: "invert(1)" }} />
    </svg>
    <div className="absolute inset-[7cqw] flex flex-col">
      <p className="font-[family-name:var(--font-bebas)] text-[12cqw] leading-[0.9]">
        TWO PATHS.
        <span className="block text-manga-red">ONE PROMISE.</span>
      </p>
      <p className="mt-[5cqw] max-w-[70cqw] font-[family-name:var(--font-mplus)] text-[3.8cqw] font-bold leading-relaxed text-white/85">
        A Kasugai crow carries the news across the mountains: {A} and {B} are getting married. Their story continues — and you are
        invited to be part of it.
      </p>
      <KasugaiCrow className="mx-auto mt-[8cqw] w-[58cqw] [filter:invert(1)_hue-rotate(180deg)]" />
      <p className="mt-auto font-[family-name:var(--font-bebas)] text-[6cqw] tracking-[0.1em]">VOL. 02 · {formatWeddingDate().toUpperCase()}</p>
      <div className="mt-[3cqw] flex items-end justify-between">
        <span className="grid h-[14cqw] w-[14cqw] place-items-center border-[0.6cqw] border-white font-[family-name:var(--font-rampart)] text-[8cqw]">結</span>
        <span className="font-[family-name:var(--font-mplus)] text-[3cqw] font-bold tracking-[0.2em] text-white/60">{wedding.detailsNote.toUpperCase()}</span>
      </div>
    </div>
  </Page>
);

export const PAGES: PageRenderer[] = [Cover, Contents, ChapterOne, TheNews, TheDrawing, TheCut, TheDate, NextVolume, Afterword, BackCover];
export const PAGE_LABELS = ["Cover", "2", "3", "4", "5", "6", "7", "8", "9", "Back cover"];
