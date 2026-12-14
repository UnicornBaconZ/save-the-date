/* Shared manga ink kit: screentones, speed lines, crow, line-art katana. */

import { seeded, range, r2 } from "@/lib/random";

/* ── Screentones ─────────────────────────────────────────────────────── */

export function MangaDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <pattern id="mg-tone" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="3" cy="3" r="1.25" fill="#0d0d0d" />
        </pattern>
        <pattern id="mg-tone-l" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="5" cy="5" r="2.6" fill="#0d0d0d" />
        </pattern>
        <pattern id="mg-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <rect width="1.2" height="5" fill="#0d0d0d" />
        </pattern>
        <linearGradient id="mg-fade-down" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="mg-fade-in" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" />
        </radialGradient>
        <mask id="mg-mask-down">
          <rect width="100%" height="100%" fill="url(#mg-fade-down)" />
        </mask>
        <mask id="mg-mask-vignette">
          <rect width="100%" height="100%" fill="url(#mg-fade-in)" />
        </mask>
      </defs>
    </svg>
  );
}

/* ── Focus (radial) speed lines ──────────────────────────────────────── */

export function focusLines(seed: number, cx: number, cy: number, inner: number, count = 140) {
  const rand = seeded(seed);
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + range(rand, -0.02, 0.02);
    const r0 = inner * range(rand, 0.85, 1.6);
    const w = range(rand, 0.004, 0.022);
    const R = 1400;
    const x0 = cx + Math.cos(a) * r0;
    const y0 = cy + Math.sin(a) * r0;
    d += `M${r2(x0)} ${r2(y0)}L${r2(cx + Math.cos(a - w) * R)} ${r2(cy + Math.sin(a - w) * R)}L${r2(cx + Math.cos(a + w) * R)} ${r2(cy + Math.sin(a + w) * R)}Z`;
  }
  return d;
}

/** Horizontal motion streaks across a 1000×H box. */
export function streaks(seed: number, h: number, count = 46) {
  const rand = seeded(seed);
  let d = "";
  for (let i = 0; i < count; i++) {
    const y = range(rand, 0, h);
    const len = range(rand, 120, 620);
    const x = range(rand, -100, 1000);
    const t = range(rand, 0.6, 3.2);
    d += `M${r2(x)} ${r2(y)}L${r2(x + len)} ${r2(y - t / 2)}L${r2(x + len)} ${r2(y + t / 2)}Z`;
  }
  return d;
}

/* ── Shock burst ─────────────────────────────────────────────────────── */

export function burstPoints(seed: number, spikes = 18, rx = 100, ry = 70) {
  const rand = seeded(seed);
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const k = i % 2 === 0 ? range(rand, 1, 1.22) : range(rand, 0.72, 0.8);
    pts.push(`${r2(110 + Math.cos(a) * rx * k)},${r2(85 + Math.sin(a) * ry * k)}`);
  }
  return pts.join(" ");
}

/* ── Kasugai crow, facing left ───────────────────────────────────────── */

export function Crow({ className, flap = true }: { className?: string; flap?: boolean }) {
  const anim = (delay: number) =>
    flap ? { animation: "mg-flap 0.42s ease-in-out infinite", animationDelay: `${delay}s` } : undefined;
  return (
    <svg viewBox="0 -10 200 130" className={className} aria-hidden>
      <g fill="#0d0d0d">
        <g style={{ transformOrigin: "112px 60px", ...anim(0.05) }}>
          <path d="M104 60 C106 36 124 16 160 6 C150 18 150 24 156 26 C144 32 142 38 146 42 C134 46 124 52 120 60 Z" opacity="0.75" />
        </g>
        <path d="M58 62 C74 50 112 48 138 57 C152 62 166 67 182 69 L172 76 C152 79 122 81 96 77 C80 75 66 71 58 62 Z" />
        <circle cx="56" cy="59" r="12" />
        <path d="M46 55 L26 60 L46 65 Z" />
        <path d="M172 66 L199 58 L197 70 L199 82 L172 78 Z" />
        <g style={{ transformOrigin: "100px 60px", ...anim(0) }}>
          <path d="M88 60 C92 30 110 8 150 -4 C140 10 139 17 146 20 C132 26 129 33 134 38 C120 42 110 50 106 60 Z" />
        </g>
      </g>
      <circle cx="52" cy="56" r="2.4" fill="#fff" />
    </svg>
  );
}

/* ── Line-art katana (viewBox 1000×80, tip right) ────────────────────── */

// Spine (mune) runs straight to the point; the edge sweeps up to meet it (kissaki).
export const KATANA_BLADE = "M262 31 Q630 25 1000 9 Q993 21 948 28 Q630 45 262 47 Z";

export function MangaBlade({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 80" className={className} aria-hidden overflow="visible">
      <defs>
        <clipPath id="mg-blade-clip">
          <path d={KATANA_BLADE} />
        </clipPath>
      </defs>
      <path d={KATANA_BLADE} fill="#fff" stroke="#0d0d0d" strokeWidth="3" />
      <g clipPath="url(#mg-blade-clip)">
        <rect x="262" y="38" width="740" height="20" fill="url(#mg-tone)" />
        <path
          d="M280 41 q14 -5 28 0 t28 0 t28 -1 t28 0 t28 -1 t28 0 t28 -1 t28 -1 t28 -1 t28 -1 t28 -1 t28 -2 t28 -1 t28 -2 t28 -1 t28 -2 t28 -2 t28 -2 t28 -2 t28 -2 t28 -2 t28 -2 t28 -2 t20 -2"
          fill="none"
          stroke="#0d0d0d"
          strokeWidth="1.5"
        />
        {/* yokote: where the point section begins */}
        <path d="M948 13 L950 28" stroke="#0d0d0d" strokeWidth="1.6" />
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

export function MangaSaya({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 80" className={className} aria-hidden overflow="visible">
      <path d="M256 26 Q630 20 992 8 Q1006 20 994 30 Q630 50 256 52 Z" fill="#0d0d0d" />
      <path d="M280 30 Q630 24 972 13" stroke="#fff" strokeWidth="2.5" fill="none" />
      <path d="M300 34 Q630 28 940 18" stroke="#fff" strokeWidth="1" fill="none" opacity="0.6" />
      <rect x="252" y="24" width="18" height="30" rx="3" fill="#fff" stroke="#0d0d0d" strokeWidth="2.5" />
    </svg>
  );
}

/* ── Wisteria & moon silhouette for a narration panel ────────────────── */

export const WISTERIA_DROPS = (() => {
  const rand = seeded(64);
  return Array.from({ length: 13 }, (_, i) => {
    const x = 20 + i * 30 + range(rand, -8, 8);
    const len = range(rand, 60, 160);
    const n = Math.round(len / 5);
    const blooms = Array.from({ length: n }, (_, j) => {
      const t = j / n;
      return {
        cx: r2(x + range(rand, -1, 1) * (1 - t) * 11),
        cy: r2(10 + t * len),
        rx: r2(7.5 - t * 4.5),
        ry: r2(4.6 - t * 2.4),
        rot: r2(range(rand, -25, 25)),
        dark: t > 0.7 || rand() < 0.18,
      };
    });
    return { x, blooms };
  });
})();
