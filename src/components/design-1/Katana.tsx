"use client";

import { motion, useReducedMotion } from "motion/react";

// Upper (mune) and lower (ha) edges of a gently curved blade, tip at the right.
// Spine (mune) runs straight to the point; the edge sweeps up to meet it (kissaki).
const BLADE = "M268 23 Q640 17 1000 4 Q994 14 952 18 Q640 33 268 37 Z";
const HAMON =
  "M290 33 q14 -4 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 -1 t28 0 t28 -1 t28 0 t28 -1 t28 0 t28 -1 t28 -1 t28 -1 t28 -1 t28 -1 t28 -1 t28 -1 t28 -1 t26 -1 t24 -1";

/** Original black Nichirin blade with a flame-tongued tsuba and a water-wave hamon. */
export function Katana({ className, active }: { className?: string; active: boolean }) {
  const reduce = useReducedMotion();

  return (
    <svg viewBox="0 0 1000 60" className={className} aria-hidden>
      <defs>
        <clipPath id="d1-blade-clip">
          <path d={BLADE} />
        </clipPath>
        <linearGradient id="d1-glint" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="d1-tsuba" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#ffd08a" />
          <stop offset="0.5" stopColor="#ff7a2f" />
          <stop offset="1" stopColor="#8f1d14" />
        </radialGradient>
        <pattern id="d1-ito" width="18" height="20" patternUnits="userSpaceOnUse" y="20">
          <rect width="18" height="20" fill="#121012" />
          <path d="M9 3 L15 10 L9 17 L3 10 Z" fill="#efe6d3" opacity="0.85" />
        </pattern>
      </defs>

      {/* Tsuka (handle) */}
      <rect x="10" y="20" width="222" height="20" rx="6" fill="url(#d1-ito)" />
      <rect x="2" y="18" width="16" height="24" rx="5" fill="#1a1517" stroke="#c9a45c" strokeWidth="1" />

      {/* Tsuba — flame-tongued guard */}
      <g transform="translate(244 30)">
        <path
          d="M0 -27 C6 -20 3 -16 9 -12 C14 -16 13 -21 12 -24 C18 -16 16 -6 14 0 C16 6 18 16 12 24 C13 21 14 16 9 12 C3 16 6 20 0 27 C-6 20 -3 16 -9 12 C-14 16 -13 21 -12 24 C-18 16 -16 6 -14 0 C-16 -6 -18 -16 -12 -24 C-13 -21 -14 -16 -9 -12 C-3 -16 -6 -20 0 -27 Z"
          fill="url(#d1-tsuba)"
          stroke="#3a0d09"
          strokeWidth="0.8"
        />
        <ellipse rx="4" ry="9" fill="#09080a" />
      </g>

      {/* Habaki */}
      <rect x="256" y="21" width="14" height="18" rx="2" fill="#c9a45c" />

      {/* Blade */}
      <path d={BLADE} fill="url(#d1-blade)" />
      <path d={BLADE} fill="#0b0b0d" opacity="0.3" />
      <path d={HAMON} fill="none" stroke="#bcd8ff" strokeWidth="1" opacity="0.7" />
      <text
        x="300"
        y="28"
        fontSize="7"
        fill="#c9a45c"
        opacity="0.8"
        letterSpacing="3"
        style={{ fontFamily: "var(--font-shippori)" }}
      >
        永遠の誓い
      </text>

      {/* Travelling glint */}
      {active && !reduce && (
        <g clipPath="url(#d1-blade-clip)">
          <motion.rect
            y="0"
            width="140"
            height="60"
            fill="url(#d1-glint)"
            initial={{ x: 120 }}
            animate={{ x: [120, 1060] }}
            transition={{ duration: 1.6, delay: 1.2, repeat: Infinity, repeatDelay: 5.5, ease: "easeInOut" }}
          />
        </g>
      )}
    </svg>
  );
}
