"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";

/** Smoothed, normalised pointer position (−1…1) for desktop parallax. */
export function usePointer(enabled: boolean) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 30, damping: 20 });
  const sy = useSpring(my, { stiffness: 30, damping: 20 });
  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, mx, my]);
  return { sx, sy };
}

export function useParallax(sx: MotionValue<number>, sy: MotionValue<number>, depth: number) {
  return {
    x: useTransform(sx, (v) => v * depth),
    y: useTransform(sy, (v) => v * depth * 0.5),
  };
}

const WIDE = "(min-width: 768px)";
function subscribe(cb: () => void) {
  const mql = window.matchMedia(WIDE);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}
export function useWide() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => true);
}
