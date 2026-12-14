"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { RotateCcw } from "lucide-react";
import { formatWeddingDate } from "@/config/wedding";
import { focusLines, streaks } from "@/components/manga/Art";
import { seeded, range, r2 } from "@/lib/random";
import { Blade, Saya } from "./Katana";

const POP = [0.2, 1.4, 0.4, 1] as const;
const SNAP = [0.7, 0, 0.1, 1] as const;

/** Runs a list of [step, ms] cues once `go` turns true. */
function useCues<T>(go: boolean, initial: T, cues: readonly (readonly [T, number])[]) {
  const [step, setStep] = useState<T>(initial);
  useEffect(() => {
    if (!go) return;
    const timers = cues.map(([s, ms]) => window.setTimeout(() => setStep(s), ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
    // Cues are module constants; only `go` starts the timeline.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go]);
  return step;
}

/* ── 抜刀 · The draw ─────────────────────────────────────────────────── */

const DRAW_STREAKS = streaks(71, 300, 54);
const DRAW_CUES = [
  [1, 250], // thumb pushes the tsuba: the blade clicks free
  [2, 1050], // full draw
  [3, 1450], // the steel catches the light
] as const;

export function DrawPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const step = useCues<0 | 1 | 2 | 3>(inView, 0, DRAW_CUES);

  return (
    <div ref={ref} className="relative h-[38svh] min-h-[240px] overflow-hidden border-[3px] border-manga-ink bg-white">
      <motion.div
        className="absolute inset-0"
        animate={step === 1 ? { x: [0, -3, 2, 0] } : step >= 2 ? { x: [0, -9, 7, -3, 0] } : { x: 0 }}
        transition={{ duration: step === 1 ? 0.18 : 0.32 }}
      >
        {/* Motion streaks trail the draw */}
        <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <motion.path
            d={DRAW_STREAKS}
            fill="#0d0d0d"
            style={{ originX: 1 }}
            initial={{ opacity: 0, scaleX: 0.2 }}
            animate={step >= 2 ? { opacity: [0, 1, 0.5], scaleX: 1 } : undefined}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </svg>

        {/* Close-up on the koiguchi: the saya holds still, the blade leaves it */}
        <div className="absolute left-[4%] top-1/2 w-[165%] -translate-y-1/2">
          <motion.div
            animate={{ x: step === 0 ? "0%" : step === 1 ? "-1.6%" : "-24%" }}
            transition={step >= 2 ? { duration: 0.3, ease: SNAP } : { duration: 0.12, ease: "easeOut" }}
          >
            <Blade className="block h-auto w-full" glint={step >= 3} glintRepeat={4.5} />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            animate={step >= 2 ? { x: ["0%", "0.9%", "0%"] } : { x: "0%" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Saya className="block h-auto w-full" />
          </motion.div>
        </div>

        <motion.span
          aria-hidden
          className="absolute left-[24%] top-[7%] font-[family-name:var(--font-dela)] text-[clamp(1.8rem,5vw,3.4rem)] text-manga-ink"
          initial={{ scale: 0, rotate: -18 }}
          animate={step >= 1 ? { scale: step >= 2 ? 0.8 : 1, rotate: -8, opacity: step >= 2 ? 0.55 : 1 } : undefined}
          transition={{ duration: 0.25, ease: POP }}
        >
          チャキッ
        </motion.span>
        <motion.span
          aria-hidden
          className="absolute bottom-[6%] right-[5%] font-[family-name:var(--font-dela)] text-[clamp(2.6rem,8vw,6rem)] leading-none text-white [-webkit-text-stroke:3px_#0d0d0d] [paint-order:stroke_fill]"
          initial={{ scale: 0, rotate: 12, opacity: 0 }}
          animate={step >= 2 ? { scale: 1, rotate: -4, opacity: 1 } : undefined}
          transition={{ duration: 0.32, ease: POP, delay: 0.08 }}
        >
          シャキーン
        </motion.span>
      </motion.div>
    </div>
  );
}

/* ── 斬 · The cut ────────────────────────────────────────────────────── */

type Phase = "idle" | "charge" | "flash" | "split" | "fall" | "reveal";
const ORDER: Phase[] = ["idle", "charge", "flash", "split", "fall", "reveal"];
const CUT_CUES = [
  ["charge", 0],
  ["flash", 950],
  ["split", 1130],
  ["fall", 1480],
  ["reveal", 1820],
] as const;

// The cut runs from (0, 64%) to (100%, 36%) of the panel.
const cutY = (xPct: number) => 64 - 0.28 * xPct;

/** Tapered slash: thin at both ends, widest mid-stroke (in a 100×100 box). */
const SLASH = (() => {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let x = -4; x <= 104; x += 4) {
    const w = 2.4 * Math.sin((Math.PI * (x + 4)) / 108);
    top.push(`${x},${r2(cutY(x) - w)}`);
    bottom.unshift(`${x},${r2(cutY(x) + w)}`);
  }
  return [...top, ...bottom].join(" ");
})();

const NIGHT_LINES = focusLines(72, 500, 360, 150, 180);
const SPLATTER = (() => {
  const rand = seeded(73);
  return Array.from({ length: 14 }, () => {
    const a = rand() * Math.PI * 2;
    const d = range(rand, 40, 120);
    return { x: r2(Math.cos(a) * d), y: r2(Math.sin(a) * d * 0.8), r: r2(range(rand, 3, 11)), delay: r2(range(rand, 0, 0.12)) };
  });
})();

function NightPanel() {
  return (
    <div className="absolute inset-0 bg-manga-ink">
      <svg viewBox="0 0 1000 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d={NIGHT_LINES} fill="#fff" opacity="0.85" />
        <circle cx="500" cy="360" r="150" fill="#fff" stroke="#0d0d0d" strokeWidth="6" />
        <circle cx="500" cy="360" r="150" fill="url(#mg-tone-l)" mask="url(#mg-mask-down)" opacity="0.35" />
      </svg>
      <p className="absolute left-[6%] top-[8%] font-[family-name:var(--font-maru)] text-lg font-black text-white sm:text-2xl">全集中——</p>
    </div>
  );
}

function SlashScene({ play, onReplay }: { play: boolean; onReplay: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const phase = useCues<Phase>(play, "idle", CUT_CUES);
  const at = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);
  // Align the sweeping blade with the cut for this panel's aspect ratio.
  const [angle, setAngle] = useState(-12);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      if (!e) return;
      const { width, height } = e.contentRect;
      setAngle(-(Math.atan((0.28 * height) / width) * 180) / Math.PI);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fall = { duration: 0.8, ease: [0.55, 0, 0.9, 0.45] as const };

  return (
    <motion.div
      ref={ref}
      className="absolute inset-0"
      animate={phase === "reveal" ? { x: [0, -12, 10, -6, 3, 0], y: [0, 5, -4, 2, 0] } : { x: 0, y: 0 }}
      transition={{ duration: 0.42 }}
    >
      {/* Beneath the cut */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width="100%" height="100%" fill="url(#mg-tone)" opacity="0.16" />
        </svg>
        <motion.p
          className="relative mb-3 font-[family-name:var(--font-maru)] text-sm font-black tracking-[0.3em] text-manga-ink sm:text-base"
          initial={{ opacity: 0, y: 10 }}
          animate={at("reveal") ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          SAVE THE DATE
        </motion.p>
        <motion.p
          className="relative font-[family-name:var(--font-anton)] text-[clamp(3rem,12.5vw,11rem)] leading-[0.9] text-manga-ink"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={at("fall") ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {formatWeddingDate().toUpperCase()}
        </motion.p>
        <div className="absolute right-[7%] top-[9%]">
          {at("reveal") &&
            SPLATTER.map((s, i) => (
              <motion.span
                key={i}
                aria-hidden
                className="absolute rounded-full bg-manga-ink"
                style={{ width: s.r * 2, height: s.r * 2, left: "50%", top: "50%" }}
                initial={{ x: 0, y: 0, scale: 0 }}
                animate={{ x: s.x, y: s.y, scale: 1 }}
                transition={{ duration: 0.35, ease: "easeOut", delay: s.delay }}
              />
            ))}
          <motion.span
            aria-hidden
            className="relative block font-[family-name:var(--font-dela)] text-[clamp(5rem,16vw,12rem)] leading-none text-manga-red [-webkit-text-stroke:3px_#0d0d0d] [paint-order:stroke_fill]"
            initial={{ scale: 2.6, opacity: 0, rotate: 22 }}
            animate={at("reveal") ? { scale: 1, opacity: 1, rotate: 8 } : undefined}
            transition={{ duration: 0.26, ease: POP }}
          >
            斬
          </motion.span>
        </div>
      </div>

      {/* The page before the cut, pushed in while the blade gathers */}
      <motion.div
        className="absolute inset-0"
        animate={phase === "charge" ? { scale: 1.06, rotate: -0.6 } : { scale: 1, rotate: 0 }}
        transition={phase === "charge" ? { duration: 0.95, ease: "easeIn" } : { duration: 0 }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 36%, 0 64%)" }}
          animate={
            at("fall")
              ? { x: "-112%", y: "34%", rotate: -12 }
              : at("split")
                ? { x: "-0.5%", y: "-1.6%", rotate: 0 }
                : { x: 0, y: 0, rotate: 0 }
          }
          transition={at("fall") ? fall : { duration: 0.12, ease: "easeOut" }}
        >
          <NightPanel />
        </motion.div>
        <motion.div
          className="absolute inset-0"
          style={{ clipPath: "polygon(0 64%, 100% 36%, 100% 100%, 0 100%)" }}
          animate={
            at("fall")
              ? { x: "10%", y: "118%", rotate: 7 }
              : at("split")
                ? { x: "0.5%", y: "1.6%", rotate: 0 }
                : { x: 0, y: 0, rotate: 0 }
          }
          transition={at("fall") ? { ...fall, delay: 0.06 } : { duration: 0.12, ease: "easeOut" }}
        >
          <NightPanel />
        </motion.div>
      </motion.div>

      {/* The strike: the blade crosses the frame and leaves the slash behind */}
      {phase === "flash" && (
        <motion.div
          className="pointer-events-none absolute w-[62%] -translate-y-1/2"
          style={{ rotate: angle }}
          initial={{ left: "-64%", top: `${cutY(-33)}%` }}
          animate={{ left: "102%", top: `${cutY(133)}%` }}
          transition={{ duration: 0.17, ease: "linear" }}
        >
          <Blade className="block h-auto w-full" />
        </motion.div>
      )}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 1 }}
        animate={
          at("fall")
            ? { clipPath: "inset(0 0% 0 0)", opacity: 0 }
            : at("flash")
              ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
              : { clipPath: "inset(0 100% 0 0)", opacity: 1 }
        }
        transition={at("fall") ? { opacity: { duration: 0.3 } } : { clipPath: { duration: 0.17, ease: "linear" } }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          <polygon points={SLASH} fill="#0d0d0d" stroke="#0d0d0d" strokeWidth="5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          <polygon points={SLASH} fill="#fff" />
        </svg>
      </motion.div>

      {/* Impact frame */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={phase === "split" ? { opacity: [0.85, 0] } : { opacity: 0 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      />

      <AnimatePresence>
        {(phase === "idle" || phase === "charge") && (
          <motion.span
            aria-hidden
            className="absolute bottom-[8%] right-[6%] font-[family-name:var(--font-dela)] text-4xl text-white sm:text-6xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.35, 1, 0.35], scale: phase === "charge" ? 1.15 : 1 }}
            exit={{ opacity: 0, transition: { duration: 0.05 } }}
            transition={{ opacity: { duration: 0.9, repeat: Infinity }, scale: { duration: 0.9 } }}
          >
            …！
          </motion.span>
        )}
      </AnimatePresence>

      {phase === "reveal" && (
        <motion.button
          type="button"
          onClick={onReplay}
          className="absolute bottom-3 left-3 flex items-center gap-2 border-[2px] border-manga-ink bg-white px-3 py-1.5 font-[family-name:var(--font-maru)] text-xs font-black tracking-[0.15em] text-manga-ink shadow-[3px_3px_0_#0d0d0d] transition hover:bg-manga-ink hover:text-white"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <RotateCcw size={13} aria-hidden /> もう一度 · REPLAY
        </motion.button>
      )}
    </motion.div>
  );
}

export function SlashPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [run, setRun] = useState(0);
  return (
    <div ref={ref} className="relative h-[72svh] min-h-[420px] overflow-hidden border-[3px] border-manga-ink bg-white">
      <SlashScene key={run} play={inView} onReplay={() => setRun((r) => r + 1)} />
    </div>
  );
}
