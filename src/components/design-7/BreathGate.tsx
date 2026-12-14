"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { WisteriaLayer } from "./WisteriaBackdrop";

const HOLD_SECONDS = 1.25;
const RING_R = 64;
const RING_C = 2 * Math.PI * RING_R;

type Phase = "breathe" | "slash" | "gone";

/**
 * Design 1's "Total Concentration" gate under a curtain of wisteria. Press and
 * hold to breathe; the slash then splits the night — and the hanging wisteria
 * drawn across both halves — to reveal the manga.
 */
export function BreathGate({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<Phase>("breathe");
  const progress = useMotionValue(0);
  const holding = useRef(false);
  const fired = useRef(false);

  const dashOffset = useTransform(progress, (p) => RING_C * (1 - p));
  const glow = useTransform(progress, [0, 1], [0.05, 0.9]);
  const ringScale = useTransform(progress, [0, 1], [1, 1.12]);
  const shake = useTransform(progress, (p) => (p > 0.75 ? Math.sin(p * 220) * (p - 0.75) * 6 : 0));

  const release = useCallback(() => {
    if (fired.current) return;
    fired.current = true;
    setPhase("slash");
    window.setTimeout(onOpen, 650);
    window.setTimeout(() => setPhase("gone"), 1900);
  }, [onOpen]);

  // Lock scrolling while the gate is up.
  useEffect(() => {
    if (phase === "gone") return;
    const el = document.documentElement;
    const prev = el.style.overflow;
    el.style.overflow = "hidden";
    return () => {
      el.style.overflow = prev;
    };
  }, [phase]);

  // Fill while holding, drain when released.
  useEffect(() => {
    if (phase !== "breathe") return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const p = progress.get();
      const next = holding.current ? Math.min(1, p + dt / HOLD_SECONDS) : Math.max(0, p - dt / 0.5);
      progress.set(next);
      if (next >= 1) {
        release();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase, progress, release]);

  if (phase === "gone") return null;
  const slashing = phase === "slash";
  const split = { duration: 1.05, ease: [0.76, 0, 0.18, 1] as const, delay: 0.32 };

  return (
    <div className="fixed inset-0 z-[60] select-none" aria-live="polite">
      {/* The two halves of night, each carrying its half of the wisteria */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-sumi"
        animate={slashing ? { y: "-102%" } : { y: 0 }}
        transition={split}
      >
        <div aria-hidden className="absolute inset-x-0 top-0 h-[200%] bg-[radial-gradient(90%_55%_at_50%_0%,rgba(155,114,207,0.2),transparent_70%)]" />
        <WisteriaLayer className="inset-x-0 top-0 h-[200%]" />
      </motion.div>
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-sumi"
        animate={slashing ? { y: "102%" } : { y: 0 }}
        transition={split}
      >
        <div aria-hidden className="absolute inset-x-0 top-[-100%] h-[200%] bg-[radial-gradient(90%_55%_at_50%_0%,rgba(155,114,207,0.2),transparent_70%)]" />
        <WisteriaLayer className="inset-x-0 top-[-100%] h-[200%]" />
      </motion.div>

      {/* The slash */}
      {slashing && (
        <motion.div
          className="absolute left-0 top-1/2 h-[2px] w-full origin-left -translate-y-1/2"
          style={{
            background: "linear-gradient(90deg, transparent, #fff 12%, #e4d4ff 50%, #fff 88%, transparent)",
            boxShadow: "0 0 24px 6px rgba(190,150,255,0.7), 0 0 80px 20px rgba(255,255,255,0.25)",
          }}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{ duration: 0.9, ease: [0.9, 0, 0.1, 1], times: [0, 0.4, 1] }}
        />
      )}
      {slashing && (
        <motion.p
          className="absolute left-1/2 top-[calc(50%-4.5rem)] -translate-x-1/2 whitespace-nowrap font-[family-name:var(--font-zen)] text-[11px] tracking-[0.6em] text-washi/80"
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: [0, 1, 0], letterSpacing: "0.8em" }}
          transition={{ duration: 1.1 }}
        >
          壱ノ型 · FIRST FORM
        </motion.p>
      )}

      {/* Breathing ring */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6"
        animate={slashing ? { opacity: 0, scale: 1.08 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute h-[70vmin] w-[70vmin] rounded-full"
          style={{
            opacity: glow,
            background: "radial-gradient(circle, rgba(255,138,61,0.35) 0%, rgba(199,54,43,0.12) 40%, transparent 70%)",
          }}
        />

        <p className="mb-10 font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.55em] text-washi-dim sm:text-[11px]">
          A message for you
        </p>

        <motion.button
          type="button"
          aria-label="Press and hold to breathe and open the invitation"
          className="relative grid h-44 w-44 cursor-pointer touch-none place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-shu/70"
          style={{ scale: ringScale, x: shake, WebkitTouchCallout: "none" }}
          onPointerDown={(e) => {
            holding.current = true;
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              /* capture is best-effort */
            }
          }}
          onPointerUp={() => (holding.current = false)}
          onPointerCancel={() => (holding.current = false)}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              holding.current = true;
            }
          }}
          onKeyUp={() => (holding.current = false)}
        >
          <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="80" cy="80" r={RING_R} fill="rgba(9,8,10,0.55)" stroke="rgba(239,230,211,0.14)" strokeWidth="1" />
            <motion.circle
              cx="80"
              cy="80"
              r={RING_R}
              fill="none"
              stroke="url(#d7-ring)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING_C}
              style={{ strokeDashoffset: dashOffset }}
            />
            <defs>
              <linearGradient id="d7-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#c7362b" />
                <stop offset="1" stopColor="#ff8a3d" />
              </linearGradient>
            </defs>
          </svg>
          <motion.span
            className="font-[family-name:var(--font-brush)] text-4xl leading-[1.05] text-washi [writing-mode:vertical-rl]"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            全集中
          </motion.span>
        </motion.button>

        <p className="mt-10 font-[family-name:var(--font-shippori)] text-lg italic text-washi/90 sm:text-xl">Total Concentration</p>
        <p className="mt-2 font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.45em] text-washi-dim sm:text-[11px]">
          Press &amp; hold to breathe
        </p>
      </motion.div>

      {!slashing && (
        <button
          type="button"
          onClick={release}
          className="absolute bottom-6 right-6 font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.4em] text-washi-dim/70 transition hover:text-washi"
        >
          Skip
        </button>
      )}
    </div>
  );
}
