"use client";

import { useId } from "react";
import { motion } from "motion/react";

/*
 * Line-art katana for Design 7 (viewBox 1000×80, tip to the right). The
 * glint is clipped to the steel, so it can sweep the exposed blade even while
 * the rest sits in the saya.
 */

// Spine (mune) runs straight to the point; the edge sweeps up to meet it (kissaki).
export const BLADE = "M262 31 Q630 25 1000 9 Q993 21 948 28 Q630 45 262 47 Z";
const HAMON =
  "M280 41 q14 -5 28 0 t28 0 t28 -1 t28 0 t28 -1 t28 0 t28 -1 t28 -1 t28 -1 t28 -1 t28 -1 t28 -2 t28 -1 t28 -2 t28 -1 t28 -2 t28 -2 t28 -2 t28 -2 t28 -2 t28 -2 t28 -2 t28 -2 t20 -2";

/** Koiguchi (saya mouth) position along the sword, as a fraction of its width. */
export const KOIGUCHI = 0.252;

export function Blade({
  className,
  glint = false,
  glintDelay = 0,
  glintRepeat,
}: {
  className?: string;
  glint?: boolean;
  glintDelay?: number;
  /** Seconds between repeat glints; omit for a single pass. */
  glintRepeat?: number;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 1000 80" className={className} aria-hidden overflow="visible">
      <defs>
        <clipPath id={`${id}-steel`}>
          <path d={BLADE} />
        </clipPath>
        <linearGradient id={`${id}-glint`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path d={BLADE} fill="#fff" stroke="#0d0d0d" strokeWidth="3" />
      <g clipPath={`url(#${id}-steel)`}>
        <rect x="262" y="38" width="740" height="20" fill="url(#mg-tone)" />
        <path d={HAMON} fill="none" stroke="#0d0d0d" strokeWidth="1.5" />
        <path d="M268 34 Q630 28 948 16" fill="none" stroke="#0d0d0d" strokeWidth="0.8" opacity="0.6" />
        {/* yokote: where the point section begins */}
        <path d="M948 13 L950 28" stroke="#0d0d0d" strokeWidth="1.4" />
        {glint && (
          <motion.g
            initial={{ x: -160 }}
            animate={{ x: 1080 }}
            transition={{
              duration: 0.55,
              ease: [0.4, 0, 0.2, 1],
              delay: glintDelay,
              repeat: glintRepeat ? Infinity : 0,
              repeatDelay: glintRepeat ?? 0,
            }}
          >
            <rect x="0" y="0" width="150" height="80" fill={`url(#${id}-glint)`} transform="skewX(-30)" />
            <rect x="60" y="0" width="14" height="80" fill="#fff" transform="skewX(-30)" />
          </motion.g>
        )}
      </g>

      {/* habaki + tsuba */}
      <rect x="250" y="28" width="14" height="22" rx="2" fill="#fff" stroke="#0d0d0d" strokeWidth="2.5" />
      <g transform="translate(236 39)">
        <rect x="-9" y="-28" width="18" height="56" rx="8" fill="#0d0d0d" />
        <rect x="-4" y="-22" width="8" height="44" rx="4" fill="url(#mg-tone)" stroke="#fff" strokeWidth="1" />
      </g>
      {/* tsuka */}
      <rect x="14" y="27" width="214" height="24" rx="8" fill="#fff" stroke="#0d0d0d" strokeWidth="3" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${26 + i * 20} 27 L${36 + i * 20} 39 L${26 + i * 20} 51 L${16 + i * 20} 39 Z`} fill="#0d0d0d" />
      ))}
      <rect x="2" y="25" width="16" height="28" rx="5" fill="#0d0d0d" />
    </svg>
  );
}

/** Black-lacquer saya, aligned so its mouth sits on the habaki. */
export function Saya({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 80" className={className} aria-hidden overflow="visible">
      <path d="M252 25 Q630 19 992 7 Q1008 20 994 31 Q630 51 252 53 Z" fill="#0d0d0d" />
      <path d="M282 30 Q630 24 972 13" stroke="#fff" strokeWidth="2.5" fill="none" />
      <path d="M302 35 Q630 29 940 19" stroke="#fff" strokeWidth="1" fill="none" opacity="0.55" />
      {/* koiguchi band */}
      <rect x="250" y="23" width="18" height="32" rx="3" fill="#fff" stroke="#0d0d0d" strokeWidth="2.5" />
      {/* kurikata knob + sageo */}
      <rect x="330" y="46" width="22" height="10" rx="4" fill="#0d0d0d" />
      <path d="M340 54 C346 66 362 70 378 64" stroke="#0d0d0d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
