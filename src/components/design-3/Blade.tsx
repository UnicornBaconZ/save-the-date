"use client";

import { useId } from "react";
import { motion, type MotionValue } from "motion/react";

/*
 * A Nichirin katana in profile (tip to the right), viewBox 1000×80.
 * `colour` (0→1) floods the steel with the wielder's colour from the
 * habaki to the tip — the moment a Nichirin blade first changes hue.
 */
// Spine (mune) runs straight to the point; the edge sweeps up to meet it (kissaki).
const BLADE = "M246 33 Q620 27 1000 11 Q993 23 950 29 Q620 47 246 47 Z";
const HAMON =
  "M262 44 q12 -5 24 0 t24 0 t24 -1 t24 0 t24 -1 t24 0 t24 -1 t24 0 t24 -1 t24 -1 t24 -1 t24 -1 t24 -1 t24 -1 t24 -2 t24 -1 t24 -2 t24 -1 t24 -2 t24 -1 t24 -2 t24 -2 t24 -2 t24 -2 t24 -2 t24 -2 t22 -2";

interface BladeProps {
  colour: MotionValue<number>;
  hue: { deep: string; mid: string; light: string };
  className?: string;
}

export function Blade({ colour, hue, className }: BladeProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 1000 80" className={className} aria-hidden overflow="visible">
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={BLADE} />
        </clipPath>
        <linearGradient id={`${id}-hue`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hue.light} />
          <stop offset="0.45" stopColor={hue.mid} />
          <stop offset="1" stopColor={hue.deep} />
        </linearGradient>
        <linearGradient id={`${id}-front`} x1="0" x2="1">
          <stop offset="0" stopColor={hue.mid} stopOpacity="1" />
          <stop offset="0.92" stopColor={hue.mid} stopOpacity="1" />
          <stop offset="1" stopColor={hue.light} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Tsuka — black ito over white samegawa */}
      <rect x="12" y="29" width="208" height="22" rx="7" fill="#f3ede1" stroke="#121010" strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${24 + i * 18} 29 L${33 + i * 18} 40 L${24 + i * 18} 51 L${15 + i * 18} 40 Z`} fill="#121010" />
      ))}
      <rect x="2" y="27" width="16" height="26" rx="5" fill="#121010" />

      {/* Tsuba — sun-ray guard */}
      <g transform="translate(228 40)">
        <circle r="27" fill="#121010" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="-1.6" y="-24" width="3.2" height="11" rx="1.5" fill="#b8924a" transform={`rotate(${i * 30})`} />
        ))}
        <ellipse rx="4" ry="9" fill="#f3ede1" />
      </g>
      <rect x="236" y="31" width="12" height="18" rx="2" fill="#b8924a" />

      {/* Steel */}
      <path d={BLADE} fill="url(#d3-steel)" stroke="#121010" strokeWidth="1.2" />

      {/* Colour flood */}
      <g clipPath={`url(#${id}-clip)`}>
        <motion.g style={{ scaleX: colour, originX: 0 }}>
          <rect x="246" y="0" width="760" height="80" fill={`url(#${id}-hue)`} />
          <rect x="246" y="0" width="760" height="80" fill={`url(#${id}-front)`} opacity="0.35" />
        </motion.g>
        <path d={HAMON} fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.4" />
        <path d="M250 34 Q620 28 970 15" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="1" />
      </g>
      <text x="270" y="40" fontSize="6.5" fill="#121010" opacity="0.55" letterSpacing="3" style={{ fontFamily: "var(--font-oldmincho)" }}>
        永遠の誓い
      </text>
    </svg>
  );
}

/** Black-lacquer saya with a vermilion sageo cord. */
export function Saya({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 80" className={className} aria-hidden overflow="visible">
      <path d="M240 28 Q620 22 990 12 Q1004 22 992 32 Q620 52 240 52 Z" fill="#121010" />
      <path d="M260 31 Q620 25 975 16" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
      <rect x="236" y="26" width="16" height="28" rx="3" fill="#b8924a" />
      <path d="M300 50 C320 70 360 72 380 58 C400 44 430 60 452 66" stroke="#c8372d" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="292" y="26" width="18" height="28" rx="2" fill="#c8372d" />
    </svg>
  );
}
