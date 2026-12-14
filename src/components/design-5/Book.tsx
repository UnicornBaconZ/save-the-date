"use client";

import { memo, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/*
 * A right-to-left manga volume.
 *
 * Leaves are hinged at the spine (their right edge) and swing left → right.
 * In "spread" mode each leaf carries two pages (front = left page before the
 * turn, back = right page after it); in "single" mode each leaf is one page.
 *
 * A page's `active` flag flips on once it has been face-up and stays on, so
 * its reveal animation plays once and never snaps back mid-turn.
 */

export type PageRenderer = (active: boolean) => ReactNode;

const WIDE = "(min-width: 900px)";
const subscribe = (cb: () => void) => {
  const mql = window.matchMedia(WIDE);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};
const useSpread = () => useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => true);

// Slow lift, quick middle, soft landing — like paper settling.
const TURN = { duration: 1.05, ease: [0.42, 0, 0.18, 1] as const };
const SHIFT = { duration: 0.95, ease: [0.42, 0, 0.18, 1] as const };

/** Shadows the turning leaf casts onto the pages beneath it. */
function CastShadows({ rot, spread, zIndex }: { rot: MotionValue<number>; spread: boolean; zIndex: number }) {
  // Lifting: the page underneath darkens near the spine, then clears.
  const lift = useTransform(rot, [0, 35, 95, 180], [0, 0.32, 0.12, 0]);
  // Landing: the page it is about to cover darkens as it comes down.
  const land = useTransform(rot, [0, 85, 150, 180], [0, 0.08, 0.38, 0]);
  if (!spread) {
    return (
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(270deg,rgba(0,0,0,0.85),transparent_70%)]"
        style={{ opacity: lift, zIndex }}
      />
    );
  }
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(270deg,rgba(0,0,0,0.85),transparent_75%)]"
        style={{ opacity: lift, zIndex }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 w-1/2 bg-[linear-gradient(90deg,rgba(0,0,0,0.85),transparent_80%)]"
        style={{ opacity: land, zIndex }}
      />
    </>
  );
}

const Leaf = memo(function Leaf({
  index,
  turned,
  zIndex,
  spread,
  flying,
  hidden,
  front,
  frontSeen,
  back,
  backSeen,
  onSettled,
}: {
  index: number;
  turned: boolean;
  zIndex: number;
  spread: boolean;
  flying: boolean;
  hidden: boolean;
  front?: PageRenderer;
  frontSeen: boolean;
  back?: PageRenderer;
  backSeen: boolean;
  onSettled: (index: number) => void;
}) {
  const reduce = useReducedMotion();
  const rot = useMotionValue(turned ? 180 : 0);
  // Self-shading: the face darkens as it turns edge-on to the light.
  const frontShade = useTransform(rot, [0, 90], [0, 0.5]);
  const backShade = useTransform(rot, [90, 180], [0.5, 0]);
  // A soft glint sweeps across the paper as it bends.
  const glint = useTransform(rot, [0, 60, 90, 120, 180], [0, 0.22, 0.05, 0.22, 0]);
  // Lift towards the reader at the top of the arc.
  const lift = useTransform(rot, [0, 90, 180], [0, 40, 0]);

  useEffect(() => {
    const target = turned ? 180 : 0;
    if (rot.get() === target) return;
    const controls = animate(rot, target, reduce ? { duration: 0 } : TURN);
    controls.then(() => onSettled(index));
    return () => controls.stop();
  }, [turned, rot, reduce, index, onSettled]);

  return (
    <>
      {flying && <CastShadows rot={rot} spread={spread} zIndex={zIndex - 1} />}
      <motion.div
        className={`absolute top-0 h-full origin-right [transform-style:preserve-3d] ${spread ? "left-0 w-1/2" : "inset-x-0"} ${flying ? "will-change-transform" : ""}`}
        style={{ rotateY: rot, z: lift, zIndex, visibility: hidden ? "hidden" : "visible" }}
      >
        <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden]">
          {front?.(frontSeen)}
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black to-transparent" style={{ opacity: frontShade }} />
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_35%,#fff_50%,transparent_65%)]" style={{ opacity: glint }} />
        </div>
        {spread && back && (
          <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)]">
            {back(backSeen)}
            <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black to-transparent" style={{ opacity: backShade }} />
            <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(75deg,transparent_35%,#fff_50%,transparent_65%)]" style={{ opacity: glint }} />
          </div>
        )}
      </motion.div>
    </>
  );
});

export function Book({ pages, labels }: { pages: PageRenderer[]; labels: string[] }) {
  const spread = useSpread();
  const leaves = spread ? Math.ceil(pages.length / 2) : pages.length;
  // A spread can close on its back cover; a single page stops on the last one.
  const maxTurn = spread ? leaves : leaves - 1;
  const [turned, setTurned] = useState(0);
  // Leaves currently in the air, in the order they were turned (last on top).
  const [flying, setFlying] = useState<number[]>([]);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const [mode, setMode] = useState(spread);
  const drag = useRef<number | null>(null);
  const swiped = useRef(false);

  // Reset to the cover when switching between spread and single-page layouts.
  if (mode !== spread) {
    setMode(spread);
    setTurned(0);
    setFlying([]);
  }

  const launch = (leaf: number) => setFlying((f) => [...f.filter((x) => x !== leaf), leaf]);
  const next = useCallback(() => {
    if (turned >= maxTurn) return;
    launch(turned);
    setTurned(turned + 1);
  }, [turned, maxTurn]);
  const prev = useCallback(() => {
    if (turned <= 0) return;
    launch(turned - 1);
    setTurned(turned - 1);
  }, [turned]);
  const settled = useCallback((i: number) => setFlying((f) => f.filter((x) => x !== i)), []);

  // Pages face-up on the current spread (reading-order indices).
  const visible = spread ? [2 * turned - 1, 2 * turned] : [turned];
  const resting = flying.length === 0;
  const visibleKey = visible.join(",");
  useEffect(() => {
    if (!resting) return;
    setSeen((s) => {
      const add = visibleKey.split(",").map(Number).filter((p) => p >= 0 && !s.has(p));
      return add.length ? new Set([...s, ...add]) : s;
    });
  }, [resting, visibleKey]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Right-to-left: ← reads on, → goes back.
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Underlays exist only where a settled stack of paper actually lies,
  // so no blank page appears while a leaf is still in the air.
  const landing = flying.filter((i) => i < turned).length; // heading right
  const lifting = flying.filter((i) => i >= turned).length; // heading back left
  const rightStack = turned - landing;
  const leftStack = leaves - turned - lifting;

  const shift = spread ? (turned === 0 ? "25%" : turned === leaves ? "-25%" : "0%") : "0%";
  const pageNo = spread
    ? turned === 0
      ? labels[0]
      : turned === leaves
        ? labels[pages.length - 1]
        : `${2 * turned} – ${2 * turned + 1}`
    : labels[turned];

  return (
    <div className="flex w-full flex-col items-center">
      <motion.div
        className="relative select-none [perspective:2400px]"
        style={{
          width: spread ? "min(94vw, calc(80svh * 1.4))" : "min(92vw, calc(74svh * 0.7))",
          aspectRatio: spread ? "1.4" : "0.7",
          touchAction: "pan-y",
        }}
        initial={false}
        animate={{ x: shift }}
        transition={SHIFT}
        onPointerDown={(e) => {
          drag.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (drag.current === null) return;
          const dx = e.clientX - drag.current;
          drag.current = null;
          // Dragging the page towards the right turns it, as in a real RTL volume.
          if (Math.abs(dx) > 40) {
            swiped.current = true;
            if (dx > 0) next();
            else prev();
          }
        }}
      >
        {spread ? (
          <>
            <div aria-hidden className="absolute inset-y-0 right-0 w-1/2 bg-page shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]" style={{ visibility: rightStack > 0 ? "visible" : "hidden" }} />
            <div aria-hidden className="absolute inset-y-0 left-0 w-1/2 bg-page shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]" style={{ visibility: leftStack > 0 ? "visible" : "hidden" }} />
          </>
        ) : (
          <div aria-hidden className="absolute inset-0 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]" style={{ visibility: leftStack > 0 ? "visible" : "hidden" }} />
        )}

        {Array.from({ length: leaves }, (_, i) => {
          const isTurned = i < turned;
          const order = flying.indexOf(i);
          const z = order >= 0 ? 1000 + order * 2 : isTurned ? i + 1 : leaves - i;
          // Only the leaves around the open spread (and any in flight) need painting.
          const near = spread ? i >= turned - 2 && i <= turned + 1 : i >= turned - 1 && i <= turned + 1;
          const frontIdx = spread ? 2 * i : i;
          const backIdx = 2 * i + 1;
          return (
            <Leaf
              key={`${spread}-${i}`}
              index={i}
              turned={isTurned}
              zIndex={z}
              spread={spread}
              flying={order >= 0}
              hidden={!near && order < 0}
              onSettled={settled}
              front={pages[frontIdx]}
              frontSeen={seen.has(frontIdx)}
              back={spread ? pages[backIdx] : undefined}
              backSeen={seen.has(backIdx)}
            />
          );
        })}

        {/* Spine shading */}
        {spread && rightStack > 0 && leftStack > 0 && (
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 z-[999] w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.18)_45%,rgba(0,0,0,0.28)_50%,rgba(0,0,0,0.18)_55%,transparent)]" />
        )}

        {/* Click zones: left half reads on, right half goes back */}
        <button type="button" aria-label="Next page" onClick={() => !swiped.current && next()} className="absolute inset-y-0 left-0 z-[2000] w-1/2 cursor-w-resize opacity-0" />
        <button type="button" aria-label="Previous page" onClick={() => !swiped.current && prev()} className="absolute inset-y-0 right-0 z-[2000] w-1/2 cursor-e-resize opacity-0" />
      </motion.div>

      <div className="mt-6 flex w-full max-w-md items-center justify-between gap-4 font-[family-name:var(--font-mplus)] text-xs font-bold tracking-[0.2em] text-white/70">
        <button type="button" onClick={next} disabled={turned >= maxTurn} className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 transition hover:bg-white hover:text-black disabled:opacity-30">
          <ArrowLeft size={14} aria-hidden /> NEXT
        </button>
        <span aria-live="polite" className="tabular-nums">
          {pageNo}
          <span className="text-white/35"> · {pages.length} pages</span>
        </span>
        <button type="button" onClick={prev} disabled={turned <= 0} className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 transition hover:bg-white hover:text-black disabled:opacity-30">
          BACK <ArrowRight size={14} aria-hidden />
        </button>
      </div>
    </div>
  );
}
