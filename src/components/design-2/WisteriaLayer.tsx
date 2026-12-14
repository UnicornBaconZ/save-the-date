"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { motion } from "motion/react";
import { getRacemeLibrary, type Hanging, type RacemeLibrary } from "./wisteria";

const noop = () => () => {};
/** False during SSR/hydration, true afterwards — racemes are generated client-side only. */
export function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}

interface Props {
  items: Hanging[];
  kind: keyof RacemeLibrary;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}

export function WisteriaLayer({ items, kind, className, style, delay = 0 }: Props) {
  const mounted = useMounted();
  if (!mounted) return null;
  const lib = getRacemeLibrary()[kind];

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className ?? ""}`}
      style={style}
      initial={{ opacity: 0, y: "-4%" }}
      animate={{ opacity: 1, y: "0%" }}
      transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {items.map((h) => {
        const r = lib[h.variant % lib.length]!;
        return (
          <div
            key={h.key}
            className="absolute -translate-x-1/2 origin-top will-change-transform"
            style={
              {
                left: `${h.left}%`,
                top: `${h.top}%`,
                height: `${h.height}%`,
                aspectRatio: String(r.aspect),
                "--amp": `${h.amp}deg`,
                animation: `d2-sway ${h.dur}s ease-in-out ${h.delay}s infinite`,
              } as CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- procedural SVG data URI */}
            <img
              src={r.uri}
              alt=""
              draggable={false}
              decoding="async"
              className="block h-full w-full select-none"
              style={h.flip ? { transform: "scaleX(-1)" } : undefined}
            />
          </div>
        );
      })}
    </motion.div>
  );
}
