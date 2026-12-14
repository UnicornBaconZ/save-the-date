import { seeded, range, r2 } from "@/lib/random";

/* ── Canopy: twisting wisteria vines with compound leaves ───────────────── */

const CW = 1600;

function buildCanopy(seed: number) {
  const rand = seeded(seed);
  const branches: string[] = [];
  const twigs: string[] = [];
  const leaves: { d: string; fill: string; x: number; y: number; rot: number }[] = [];
  const blossoms: { x: number; y: number; r: number; fill: string }[] = [];

  // Main vines weaving across the top.
  for (let b = 0; b < 4; b++) {
    const y0 = range(rand, 10, 70);
    let d = `M-40 ${r2(y0)}`;
    let x = -40;
    let y = y0;
    while (x < CW + 40) {
      const nx = x + range(rand, 140, 260);
      const ny = range(rand, 18, 110);
      d += `Q${r2((x + nx) / 2)} ${r2(y + range(rand, -50, 60))} ${r2(nx)} ${r2(ny)}`;
      x = nx;
      y = ny;
    }
    branches.push(d);
  }

  const leafFills = ["#1c1824", "#221d2d", "#2a2436", "#26302c", "#1f2a27", "#33293f"];
  // Pinnate leaf sprays hanging along the vines.
  for (let i = 0; i < 56; i++) {
    const x = range(rand, -20, CW + 20);
    const y = range(rand, 20, 120);
    const len = range(rand, 60, 150);
    const ang = range(rand, 60, 120) * (Math.PI / 180);
    const ex = x + Math.cos(ang) * len;
    const ey = y + Math.sin(ang) * len;
    twigs.push(`M${r2(x)} ${r2(y)}Q${r2((x + ex) / 2 + range(rand, -15, 15))} ${r2((y + ey) / 2)} ${r2(ex)} ${r2(ey)}`);
    const pairs = Math.round(len / 21);
    for (let p = 0; p <= pairs; p++) {
      const t = p / pairs;
      const px = x + (ex - x) * t;
      const py = y + (ey - y) * t;
      const size = range(rand, 15, 20) - t * 6;
      const deg = (ang * 180) / Math.PI;
      for (const side of [-1, 1]) {
        if (p === pairs && side === 1) continue;
        const rot = deg + side * range(rand, 30, 70) + range(rand, -12, 12);
        leaves.push({
          d: `M0 0C${r2(size * 0.3)} ${r2(-size * 0.42)} ${r2(size * 0.8)} ${r2(-size * 0.3)} ${r2(size)} 0C${r2(size * 0.75)} ${r2(size * 0.3)} ${r2(size * 0.3)} ${r2(size * 0.4)} 0 0Z`,
          fill: leafFills[Math.floor(rand() * leafFills.length)]!,
          x: r2(px),
          y: r2(py),
          rot: r2(rot),
        });
      }
    }
  }

  // Scattered florets tucked into the foliage.
  const bloom = ["#7d5ab0", "#9b72cf", "#5f3f8c", "#b896dd"];
  for (let i = 0; i < 160; i++) {
    blossoms.push({
      x: range(rand, 0, CW),
      y: range(rand, 30, 150),
      r: range(rand, 2.5, 6),
      fill: bloom[Math.floor(rand() * bloom.length)]!,
    });
  }

  return { branches, twigs, leaves, blossoms };
}

const CANOPY = buildCanopy(77);

export function Canopy({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${CW} 260`} preserveAspectRatio="xMidYMin slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="d2-canopy-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0812" />
          <stop offset="0.6" stopColor="#140c1a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#140c1a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={CW} height="150" fill="url(#d2-canopy-shade)" />
      {CANOPY.branches.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="#120c16" strokeWidth={14 - i * 2.5} fill="none" strokeLinecap="round" />
          <path d={d} stroke="#5a4a6e" strokeOpacity="0.35" strokeWidth="1.4" fill="none" transform="translate(0 -4)" />
        </g>
      ))}
      <g stroke="#1a1420" strokeWidth="1.6" fill="none">
        {CANOPY.twigs.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {CANOPY.leaves.map((l, i) => (
        <path key={i} d={l.d} fill={l.fill} transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`} />
      ))}
      {CANOPY.blossoms.map((b, i) => (
        <circle key={i} cx={r2(b.x)} cy={r2(b.y)} r={r2(b.r)} fill={b.fill} opacity="0.7" />
      ))}
    </svg>
  );
}

/* ── Stone lantern (kasuga-dōrō) ────────────────────────────────────────── */

export function StoneLantern({ className, lit = true }: { className?: string; lit?: boolean }) {
  return (
    <svg viewBox="0 0 120 240" className={className} aria-hidden>
      <defs>
        <radialGradient id="d2-lantern-light" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe6b0" />
          <stop offset="0.6" stopColor="#d8be88" />
          <stop offset="1" stopColor="#a5794a" />
        </radialGradient>
        <linearGradient id="d2-stone" x1="0" x2="1">
          <stop offset="0" stopColor="#3a2c48" />
          <stop offset="0.45" stopColor="#2a1f36" />
          <stop offset="1" stopColor="#170f1f" />
        </linearGradient>
      </defs>
      {lit && <circle cx="60" cy="98" r="58" fill="#d8be88" opacity="0.14" />}
      <g fill="url(#d2-stone)">
        {/* hōju finial */}
        <path d="M60 18c6 0 9 5 9 10s-4 8-9 8-9-3-9-8 3-10 9-10z" />
        <rect x="54" y="35" width="12" height="7" rx="2" />
        {/* kasa roof with upturned eaves */}
        <path d="M60 42 L98 66 Q108 70 112 64 L110 74 L10 74 L8 64 Q12 70 22 66 Z" />
        {/* hibukuro light box */}
        <rect x="34" y="76" width="52" height="44" rx="2" />
        {/* chūdai platform */}
        <path d="M22 120 H98 L92 132 H28 Z" />
        {/* sao pillar */}
        <rect x="48" y="132" width="24" height="70" rx="3" />
        <rect x="44" y="160" width="32" height="5" rx="2" opacity="0.8" />
        {/* kiso base */}
        <path d="M30 202 H90 L98 222 H22 Z" />
        <rect x="16" y="222" width="88" height="10" rx="3" />
      </g>
      {/* light window */}
      <rect x="45" y="84" width="30" height="28" rx="1" fill={lit ? "url(#d2-lantern-light)" : "#120c18"} />
      <path d="M60 84 V112 M45 98 H75" stroke="#2a1f36" strokeWidth="2" />
      <path d="M60 46 L96 68" stroke="#7d6a92" strokeOpacity="0.35" strokeWidth="1.2" />
    </svg>
  );
}

/* ── Distant garden: trees, taiko bridge and pond ───────────────────────── */

function blobRow(seed: number, base: number, amp: number, step: number) {
  const rand = seeded(seed);
  let d = `M-50 900L-50 ${base}`;
  let x = -50;
  while (x < 1650) {
    const st = step * range(rand, 0.45, 1.6);
    const h = range(rand, amp * 0.25, amp);
    const lean = range(rand, -0.25, 0.25);
    d += `C${r2(x + st * (0.1 + lean))} ${r2(base - h)} ${r2(x + st * (0.9 + lean))} ${r2(base - h * range(rand, 0.8, 1.1))} ${r2(x + st)} ${r2(base - range(rand, 0, amp * 0.35))}`;
    x += st;
  }
  return d + "L1650 900Z";
}

const FAR_TREES = blobRow(3, 560, 120, 90);
const NEAR_TREES = blobRow(8, 668, 70, 120);

export function GardenBackdrop({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="d2-pond" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b4c8f" stopOpacity="0.65" />
          <stop offset="1" stopColor="#1a1024" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="d2-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24162f" />
          <stop offset="1" stopColor="#120a18" />
        </linearGradient>
        <filter id="d2-haze"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <path d={FAR_TREES} fill="#3a2752" opacity="0.75" filter="url(#d2-haze)" />
      <path d={NEAR_TREES} fill="#2a1b3b" />
      {/* taiko-bashi arched bridge */}
      <g opacity="0.85">
        <path d="M560 662 Q800 520 1040 662 L1040 672 Q800 540 560 672 Z" fill="#2b1c3b" />
        <path d="M580 640 Q800 516 1020 640" stroke="#3d2a52" strokeWidth="3" fill="none" />
        {Array.from({ length: 11 }, (_, i) => {
          const x = 600 + i * 40;
          const t = (x - 800) / 240;
          const y = 595 + t * t * 55;
          return <rect key={i} x={x - 2} y={y} width="4" height="26" fill="#2b1c3b" />;
        })}
      </g>
      <rect x="0" y="660" width="1600" height="240" fill="url(#d2-ground)" />
      <ellipse cx="800" cy="745" rx="620" ry="70" fill="url(#d2-pond)" />
      {/* bridge reflection & moon shimmer */}
      <path d="M560 690 Q800 800 1040 690" stroke="#9b72cf" strokeOpacity="0.18" strokeWidth="6" fill="none" />
      <g stroke="#e9ddf5" strokeLinecap="round">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={i}
            x1={900 - i * 12}
            x2={960 + i * 10}
            y1={705 + i * 9}
            y2={705 + i * 9}
            strokeOpacity={0.35 - i * 0.05}
            strokeWidth="2"
            style={{ animation: `d2-shimmer ${3 + i * 0.4}s ease-in-out ${-i}s infinite` }}
          />
        ))}
      </g>
    </svg>
  );
}
