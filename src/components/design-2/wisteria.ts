import { seeded, range, r2 } from "@/lib/random";

/**
 * Procedural wisteria racemes.
 *
 * Each raceme is built floret by floret — pale, open blossoms near the stem,
 * tightening into deep-violet buds at the tip — and baked into an SVG data
 * URI. Rendering them as <img> keeps the DOM light and lets the browser
 * rasterise once, so swaying is a pure compositor transform.
 */

export interface Raceme {
  uri: string;
  /** width / height */
  aspect: number;
}

const W = 150;

// Light → dark along the raceme (open blossoms → buds).
const TONES = [
  { hi: "#fbf4ff", mid: "#e3cff5", lo: "#b493dc" },
  { hi: "#f1e4fb", mid: "#c9a7e6", lo: "#9273c4" },
  { hi: "#dcc5f2", mid: "#a983d8", lo: "#6f4ea6" },
  { hi: "#c3a5e6", mid: "#8a62c0", lo: "#553786" },
  { hi: "#a07fd0", mid: "#6a479f", lo: "#3d2463" },
];

const KEEL = ["#d9c2ee", "#b08fd8", "#8560b8", "#5f3e92", "#3a2260"];

function gradients() {
  return TONES.map(
    (t, i) =>
      `<radialGradient id="t${i}" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="${t.hi}"/><stop offset="0.55" stop-color="${t.mid}"/><stop offset="1" stop-color="${t.lo}"/></radialGradient>`,
  ).join("");
}

interface Floret {
  x: number;
  y: number;
  s: number;
  rot: number;
  tone: number;
  z: number;
  shade: number;
  u: number;
}

export function buildRaceme(seed: number, length: number, blur = 0): Raceme {
  const rand = seeded(seed);
  const L = length;
  const H = L + 30;
  const cx = W / 2;
  const curve = range(rand, 4, 12) * (rand() < 0.5 ? -1 : 1);
  const phase = rand() * Math.PI;
  const maxW = range(rand, 34, 46);
  const stemX = (u: number) => cx + Math.sin(u * Math.PI * 1.1 + phase) * curve * u;

  const florets: Floret[] = [];
  const n = Math.round(L / 2.7);
  for (let i = 0; i < n; i++) {
    const u = Math.pow(i / n, 1.08);
    const half = maxW * Math.pow(1 - u, 0.8) * (0.85 + 0.15 * Math.sin(u * 9)) + 2.5;
    const a = range(rand, -1, 1); // position around the cylinder
    const x = stemX(u) + a * half;
    const y = 10 + u * L + range(rand, -3, 3);
    const tone = Math.min(4, Math.max(0, Math.round(u * 4 + range(rand, -0.6, 0.6))));
    florets.push({
      x,
      y,
      s: (11 - u * 7.5) * range(rand, 0.75, 1.2),
      rot: range(rand, -22, 22) + a * 30,
      tone,
      z: rand(),
      shade: Math.abs(a),
      u,
    });
  }
  // Back florets first; edge florets darker for a rounded, cylindrical cluster.
  florets.sort((p, q) => p.z - q.z);

  let body = "";
  // Stem, barely visible through the blossoms.
  let stem = `M${r2(stemX(0))} 0`;
  for (let k = 1; k <= 20; k++) stem += `L${r2(stemX(k / 20))} ${r2(10 + (k / 20) * L)}`;
  body += `<path d="${stem}" stroke="#3b2b2a" stroke-width="1.6" fill="none" opacity="0.8"/>`;

  for (const f of florets) {
    const back = f.z < 0.35;
    const op = r2((back ? 0.78 : 1) * (1 - f.shade * 0.22));
    const tone = Math.min(4, f.tone + (back || f.shade > 0.8 ? 1 : 0));
    const s = f.s;
    const open = f.u < 0.72;
    body += `<g transform="translate(${r2(f.x)} ${r2(f.y)}) rotate(${r2(f.rot)})" opacity="${op}">`;
    if (open) {
      // Pea-flower: dark keel beneath a broad, bilobed banner with its pale nectar guide.
      body +=
        `<ellipse cx="0" cy="${r2(s * 0.42)}" rx="${r2(s * 0.36)}" ry="${r2(s * 0.4)}" fill="${KEEL[tone]}"/>` +
        `<path d="M${r2(-s)} 0C${r2(-s)} ${r2(-s * 0.68)} ${r2(-s * 0.16)} ${r2(-s * 0.74)} 0 ${r2(-s * 0.34)}C${r2(s * 0.16)} ${r2(-s * 0.74)} ${r2(s)} ${r2(-s * 0.68)} ${r2(s)} 0C${r2(s)} ${r2(s * 0.42)} ${r2(s * 0.42)} ${r2(s * 0.5)} 0 ${r2(s * 0.3)}C${r2(-s * 0.42)} ${r2(s * 0.5)} ${r2(-s)} ${r2(s * 0.42)} ${r2(-s)} 0Z" fill="url(#t${tone})"/>` +
        (!back && s > 4
          ? `<ellipse cx="0" cy="${r2(-s * 0.02)}" rx="${r2(s * 0.2)}" ry="${r2(s * 0.13)}" fill="#f4edd2" opacity="0.75"/>`
          : "");
    } else {
      // Unopened buds towards the tip.
      body += `<ellipse cx="0" cy="0" rx="${r2(s * 0.5)}" ry="${r2(s * 0.68)}" fill="url(#t${tone})"/>`;
    }
    body += `</g>`;
  }

  const filter = blur > 0 ? `<filter id="b" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="${blur}"/></filter>` : "";
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` +
    `<defs>${gradients()}${filter}</defs>` +
    `<g${blur > 0 ? ' filter="url(#b)"' : ""}>${body}</g></svg>`;

  return { uri: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, aspect: W / H };
}

/* ── Cached variant library ─────────────────────────────────────────── */

export interface RacemeLibrary {
  sharp: Raceme[];
  soft: Raceme[];
  dof: Raceme[];
}

let cache: RacemeLibrary | null = null;

export function getRacemeLibrary(): RacemeLibrary {
  if (cache) return cache;
  const lengths = [300, 360, 420, 480, 520, 340, 450, 390, 500, 330];
  cache = {
    sharp: lengths.map((l, i) => buildRaceme(100 + i, l)),
    soft: lengths.slice(0, 6).map((l, i) => buildRaceme(200 + i, l, 1.6)),
    dof: [460, 520, 400, 560].map((l, i) => buildRaceme(300 + i, l, 4.5)),
  };
  return cache;
}

/* ── Layout helper: hang racemes across a span ──────────────────────── */

export interface Hanging {
  key: string;
  left: number; // %
  top: number; // %
  height: number; // in svh-ish units relative to the layer
  variant: number;
  flip: boolean;
  amp: number; // sway degrees
  dur: number;
  delay: number;
}

export function layoutRacemes(
  seed: number,
  count: number,
  opts: { minH: number; maxH: number; clearCenter?: number; top?: [number, number] },
): Hanging[] {
  const rand = seeded(seed);
  const out: Hanging[] = [];
  for (let i = 0; i < count; i++) {
    const left = ((i + range(rand, 0.1, 0.9)) / count) * 104 - 2;
    const dist = Math.abs(left - 50) / 50; // 0 centre → 1 edges
    const centerFactor = opts.clearCenter ? 1 - opts.clearCenter * Math.pow(1 - dist, 1.6) : 1;
    out.push({
      key: `${seed}-${i}`,
      left,
      top: range(rand, opts.top?.[0] ?? -6, opts.top?.[1] ?? 0),
      height: range(rand, opts.minH, opts.maxH) * centerFactor,
      variant: Math.floor(rand() * 1000),
      flip: rand() < 0.5,
      amp: range(rand, 1.2, 2.8),
      dur: range(rand, 6, 11),
      delay: -range(rand, 0, 10),
    });
  }
  return out;
}
