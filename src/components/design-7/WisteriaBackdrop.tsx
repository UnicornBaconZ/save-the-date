import type { CSSProperties } from "react";
import { seeded, range, r2 } from "@/lib/random";

/*
 * The one splash of colour behind Design 7's black-and-white pages, like a
 * manga colour spread: ink-outlined wisteria hanging from a twisting vine and
 * cascading down both sides, in two depth layers, with a few drifting petals.
 * Fixed to the viewport, so it shows in the margins and gutters.
 */

const INK = "#2a1f33";
type Rand = () => number;
const pick = <T,>(rand: Rand, list: readonly T[]) => list[Math.floor(rand() * list.length)]!;

// Light (open blossoms) → dark (buds), three families for variety.
const PALETTES = [
  ["#f1e6fb", "#e0cbf4", "#c9a8e8", "#ad85d9", "#8f62c4", "#6e44a3", "#512f84"],
  ["#ebe7fc", "#d3caf5", "#b2a2e8", "#927fd8", "#745cc0", "#5843a1", "#3f2e7f"],
  ["#f7e8f6", "#eccff0", "#d8b0e3", "#bf8dd3", "#a06cbe", "#7f4aa0", "#5d3381"],
] as const;
const GREENS = ["#b5d892", "#9cc97a", "#84b864", "#6ea352", "#5a8f45", "#4a7b3a"] as const;

/* ── Drawing helpers ─────────────────────────────────────────────────── */

/** A pea-flower: bilobed banner over a darker keel, centred on 0,0. */
function floret(s: number) {
  const k = (n: number) => r2(n * s);
  return {
    banner: `M${k(-1)} 0C${k(-1)} ${k(-0.7)} ${k(-0.15)} ${k(-0.78)} 0 ${k(-0.36)}C${k(0.15)} ${k(-0.78)} ${k(1)} ${k(-0.7)} ${k(1)} 0C${k(1)} ${k(0.42)} ${k(0.42)} ${k(0.52)} 0 ${k(0.3)}C${k(-0.42)} ${k(0.52)} ${k(-1)} ${k(0.42)} ${k(-1)} 0Z`,
    keel: { cy: k(0.45), rx: k(0.4), ry: k(0.42) },
  };
}

/** A pointed, ovate leaflet along +x, length len. */
const leaflet = (len: number) =>
  `M0 0C${r2(len * 0.25)} ${r2(-len * 0.24)} ${r2(len * 0.7)} ${r2(-len * 0.22)} ${r2(len)} 0C${r2(len * 0.7)} ${r2(len * 0.22)} ${r2(len * 0.25)} ${r2(len * 0.24)} 0 0Z`;

interface Leaf {
  d: string;
  x: number;
  y: number;
  rot: number;
  fill: string;
}

/** A pinnate wisteria leaf: a drooping stalk with paired leaflets. */
function compoundLeaf(rand: Rand, x0: number, y0: number, angle: number, length: number): { stalk: string; leaves: Leaf[] } {
  const droop = range(rand, 0.3, 0.7);
  const pts: [number, number][] = [];
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle + droop * t * t * (Math.cos(angle) >= 0 ? 1 : -1);
    const prev = pts[i - 1] ?? [x0, y0];
    pts.push(i === 0 ? [x0, y0] : [prev[0] + Math.cos(a) * (length / steps), prev[1] + Math.sin(a) * (length / steps)]);
  }
  const stalk = "M" + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join("L");
  const leaves: Leaf[] = [];
  const pairs = Math.max(3, Math.round(length / 9));
  for (let i = 1; i <= pairs; i++) {
    const t = i / (pairs + 0.6);
    const p = pts[Math.min(steps, Math.round(t * steps))]!;
    const q = pts[Math.min(steps, Math.round(t * steps) + 1)] ?? p;
    const dir = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
    const len = range(rand, 7, 10.5) * (1 - t * 0.25);
    for (const side of [-1, 1]) {
      leaves.push({ d: leaflet(len), x: r2(p[0]), y: r2(p[1]), rot: r2(dir + side * range(rand, 40, 62)), fill: pick(rand, GREENS) });
    }
  }
  const tip = pts[steps]!;
  const dirEnd = (Math.atan2(tip[1] - pts[steps - 1]![1], tip[0] - pts[steps - 1]![0]) * 180) / Math.PI;
  leaves.push({ d: leaflet(range(rand, 8, 11)), x: r2(tip[0]), y: r2(tip[1]), rot: r2(dirEnd), fill: pick(rand, GREENS) });
  return { stalk, leaves };
}

/* ── Raceme variants ─────────────────────────────────────────────────── */

const W = 90;

interface Variant {
  h: number; // viewBox height
  stem: string;
  stalks: string[];
  leaves: Leaf[];
  florets: { x: number; y: number; rot: number; banner: string; keel: { cy: number; rx: number; ry: number }; fill: string; keelFill: string; bud: boolean }[];
}

function buildVariant(seed: number): Variant {
  const rand = seeded(seed);
  const len = range(rand, 150, 300);
  const h = len + 40;
  const palette = pick(rand, PALETTES);
  const bend = range(rand, -10, 10);
  const wiggle = range(rand, 0, Math.PI * 2);
  const maxHalf = range(rand, 15, 22);
  const stemX = (t: number) => W / 2 + bend * t * t + Math.sin(t * 5 + wiggle) * 2.5 * t;
  const top = 26;

  let stem = `M${r2(W / 2)} 0`;
  for (let i = 1; i <= 12; i++) stem += `L${r2(stemX(i / 12))} ${r2(top + (i / 12) * len)}`;

  // Leaf sprays sprouting at the top of the raceme.
  const stalks: string[] = [];
  const leaves: Leaf[] = [];
  const sprays = 1 + Math.floor(rand() * 2.4);
  for (let i = 0; i < sprays; i++) {
    const side = i % 2 === 0 ? (rand() < 0.5 ? -1 : 1) : -1;
    const ang = side < 0 ? Math.PI - range(rand, 0.1, 0.6) : range(rand, 0.1, 0.6);
    const spray = compoundLeaf(rand, W / 2, range(rand, 4, 14), ang, range(rand, 34, 52));
    stalks.push(spray.stalk);
    leaves.push(...spray.leaves);
  }

  const n = Math.round(len / 5.2);
  const florets: Variant["florets"] = [];
  for (let j = 0; j < n; j++) {
    const t = j / n;
    const half = maxHalf * Math.pow(1 - t, 0.85) + 2;
    const bud = t > 0.78;
    const tone = Math.min(palette.length - 1, Math.max(0, Math.round(t * (palette.length - 1) + range(rand, -0.8, 0.8))));
    const s = (bud ? range(rand, 2.4, 3.8) : range(rand, 5.6, 8.4)) * (1 - t * 0.35);
    const f = floret(s);
    florets.push({
      x: r2(stemX(t) + range(rand, -1, 1) * half),
      y: r2(top + t * len + range(rand, -2, 2)),
      rot: r2(range(rand, -30, 30)),
      banner: bud ? `M0 ${r2(-s)}C${r2(s * 0.7)} ${r2(-s * 0.4)} ${r2(s * 0.5)} ${r2(s * 0.8)} 0 ${r2(s)}C${r2(-s * 0.5)} ${r2(s * 0.8)} ${r2(-s * 0.7)} ${r2(-s * 0.4)} 0 ${r2(-s)}Z` : f.banner,
      keel: f.keel,
      fill: palette[tone]!,
      keelFill: palette[Math.min(palette.length - 1, tone + 2)]!,
      bud,
    });
  }
  // Back florets first so the cluster reads round.
  florets.sort((a, b) => Math.abs(a.x - W / 2) - Math.abs(b.x - W / 2)).reverse();
  return { h, stem, stalks, leaves, florets };
}

const VARIANTS = Array.from({ length: 14 }, (_, i) => buildVariant(900 + i));

function Raceme({ v }: { v: Variant }) {
  return (
    <svg viewBox={`0 0 ${W} ${v.h}`} className="block h-full w-full overflow-visible" aria-hidden>
      <path d={v.stem} stroke="#5b4a3a" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {v.florets.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.rot})`}>
          {!f.bud && <ellipse cy={f.keel.cy} rx={f.keel.rx} ry={f.keel.ry} fill={f.keelFill} stroke={INK} strokeWidth="0.6" />}
          <path d={f.banner} fill={f.fill} stroke={INK} strokeWidth="0.7" strokeLinejoin="round" />
        </g>
      ))}
      {v.stalks.map((d, i) => (
        <path key={i} d={d} stroke="#4f6b37" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      ))}
      {v.leaves.map((l, i) => (
        <path key={i} d={l.d} fill={l.fill} stroke={INK} strokeWidth="0.7" transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`} />
      ))}
    </svg>
  );
}

/* ── Placement ───────────────────────────────────────────────────────── */

interface Hang {
  left: number; // % of viewport width
  top: number; // % of viewport height
  h: number; // vh
  v: number;
  back: boolean;
  dur: number;
  delay: number;
}

const HANGS: Hang[] = (() => {
  const rand = seeded(4242);
  const out: Hang[] = [];
  const cluster = (cx: number, cy: number, count: number, minH: number, maxH: number) => {
    for (let i = 0; i < count; i++) {
      const back = rand() < 0.35;
      out.push({
        left: r2(cx + range(rand, -1.8, 1.8)),
        top: r2(cy + range(rand, -1.5, 1.5)),
        h: r2(range(rand, minH, maxH) * (back ? 0.72 : 1)),
        v: Math.floor(rand() * VARIANTS.length),
        back,
        dur: r2(range(rand, 5.5, 10)),
        delay: -r2(range(rand, 0, 9)),
      });
    }
  };
  // Along the top vine, at irregular spacing.
  for (let x = range(rand, 0, 3); x < 101; x += range(rand, 3.5, 8.5)) cluster(x, range(rand, -2, 2), 1 + Math.floor(rand() * 3), 11, 30);
  // Down both sides, at random heights.
  for (const [x0, x1] of [[0.5, 6.5], [93.5, 99.5]] as const) {
    for (let y = range(rand, 14, 22); y < 92; y += range(rand, 11, 19)) cluster(range(rand, x0, x1), y, 1 + Math.floor(rand() * 2.5), 12, 24);
  }
  // Back layer first.
  return out.sort((a, b) => Number(b.back) - Number(a.back));
})();

/** Twisting top vine with leaf sprays. */
const VINE = (() => {
  const rand = seeded(4343);
  const branches: string[] = [];
  for (let b = 0; b < 2; b++) {
    let d = `M-20 ${r2(range(rand, 10, 26))}`;
    for (let x = -20; x < 1620; ) {
      const nx = x + range(rand, 120, 220);
      d += `Q${r2((x + nx) / 2)} ${r2(range(rand, 0, 40))} ${r2(nx)} ${r2(range(rand, 8, 30))}`;
      x = nx;
    }
    branches.push(d);
  }
  const stalks: string[] = [];
  const leaves: Leaf[] = [];
  for (let i = 0; i < 46; i++) {
    const x = range(rand, -10, 1610);
    const down = range(rand, 0.6, 2.5);
    const spray = compoundLeaf(rand, x, range(rand, 10, 30), rand() < 0.5 ? down : Math.PI - down, range(rand, 30, 56));
    stalks.push(spray.stalk);
    leaves.push(...spray.leaves);
  }
  return { branches, stalks, leaves };
})();

const PETALS = (() => {
  const rand = seeded(4444);
  return Array.from({ length: 14 }, (_, i) => ({
    left: r2(i % 2 ? range(rand, 1, 9) : range(rand, 91, 99)),
    size: r2(range(rand, 7, 12)),
    dur: r2(range(rand, 14, 24)),
    delay: -r2(range(rand, 0, 24)),
    drift: r2(range(rand, -40, 40)),
    fill: pick(rand, PALETTES[i % 3]!.slice(1, 4)),
  }));
})();

/** The wisteria itself (no background), filling its positioned parent. */
export function WisteriaLayer({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute overflow-hidden ${className}`}>
      {HANGS.map((h, i) => {
        const v = VARIANTS[h.v]!;
        return (
          <div
            key={i}
            className="absolute origin-top -translate-x-1/2 will-change-transform"
            style={{
              left: `${h.left}%`,
              top: `${h.top}%`,
              height: `${h.h}vh`,
              width: `${(h.h * W) / v.h}vh`,
              opacity: h.back ? 0.55 : 1,
              animation: `d7-sway ${h.dur}s ease-in-out ${h.delay}s infinite`,
            }}
          >
            <Raceme v={v} />
          </div>
        );
      })}

      {/* Vine along the top, in front of the hanging clusters */}
      <svg viewBox="0 0 1600 80" preserveAspectRatio="xMidYMin slice" className="absolute inset-x-0 top-0 h-[11vh] w-full overflow-visible">
        {VINE.branches.map((d, i) => (
          <path key={i} d={d} stroke="#5b4a3a" strokeWidth={5 - i * 1.6} fill="none" strokeLinecap="round" />
        ))}
        {VINE.stalks.map((d, i) => (
          <path key={i} d={d} stroke="#4f6b37" strokeWidth="1.3" fill="none" />
        ))}
        {VINE.leaves.map((l, i) => (
          <path key={i} d={l.d} fill={l.fill} stroke={INK} strokeWidth="0.8" transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`} />
        ))}
      </svg>

      {/* A few petals drifting down the margins */}
      {PETALS.map((p, i) => (
        <svg
          key={i}
          viewBox="-6 -6 12 12"
          className="absolute top-0"
          style={{ left: `${p.left}%`, width: p.size, height: p.size, "--drift": `${p.drift}px`, animation: `d7-fall ${p.dur}s linear ${p.delay}s infinite` } as CSSProperties}
        >
          <path d="M0 -5C4 -3 4 3 0 5C-4 3 -4 -3 0 -5Z" fill={p.fill} stroke={INK} strokeWidth="0.6" />
        </svg>
      ))}
    </div>
  );
}

export function WisteriaBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_0%,#f4eefa_0%,#fbfaf6_55%,#f3f6ee_100%)]">
      <WisteriaLayer className="inset-0" />
    </div>
  );
}
