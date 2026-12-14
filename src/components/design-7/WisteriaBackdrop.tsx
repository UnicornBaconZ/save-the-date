import { seeded, range, r2 } from "@/lib/random";

/*
 * The one splash of colour behind Design 7's black-and-white pages, like a
 * manga colour spread: ink-outlined wisteria in purples with green leaves,
 * hanging from the top and cascading down both sides. Fixed to the viewport,
 * so it shows in the margins and gutters around the panels.
 */

const INK = "#2a1f33";
const PURPLES = [
  ["#e6d6f5", "#d4bdee"], // open, pale lilac
  ["#c8a2e0", "#b48ad6"],
  ["#9b72cf", "#8a62c0"],
  ["#6d4a9a", "#563784"], // buds
];
const GREENS = ["#7fae5e", "#5f9147", "#4a7a3b", "#8fbf6a"];

/** One raceme with its leaf spray, drawn in a 60×210 box (hanging from 30,0). */
function buildRaceme(seed: number) {
  const rand = seeded(seed);
  const leaves = Array.from({ length: 6 }, (_, k) => {
    const side = k % 2 ? 1 : -1;
    const y = 4 + Math.floor(k / 2) * 7;
    return {
      cx: r2(30 + side * range(rand, 9, 14)),
      cy: r2(y + range(rand, 0, 3)),
      rot: r2(side * range(rand, 20, 45)),
      fill: GREENS[Math.floor(rand() * GREENS.length)]!,
    };
  });
  const n = 24;
  const florets = Array.from({ length: n }, (_, j) => {
    const t = j / n;
    const tier = Math.min(3, Math.floor(t * 4 + range(rand, -0.3, 0.3)));
    const pair = PURPLES[Math.max(0, tier)]!;
    return {
      cx: r2(30 + range(rand, -1, 1) * (1 - t) * 15),
      cy: r2(26 + t * 172),
      rx: r2((8.5 - t * 5.2) * range(rand, 0.85, 1.1)),
      ry: r2((5.4 - t * 2.6) * range(rand, 0.85, 1.1)),
      rot: r2(range(rand, -28, 28)),
      fill: pair[rand() < 0.5 ? 0 : 1]!,
    };
  });
  return { leaves, florets };
}

const VARIANTS = Array.from({ length: 6 }, (_, i) => buildRaceme(700 + i));

function Raceme({ variant }: { variant: number }) {
  const r = VARIANTS[variant % VARIANTS.length]!;
  return (
    <svg viewBox="0 0 60 210" className="block h-full w-full overflow-visible" aria-hidden>
      <path d="M30 0 Q31 90 30 200" stroke="#5b4a3a" strokeWidth="1.2" fill="none" />
      {r.florets.map((f, i) => (
        <ellipse key={i} cx={f.cx} cy={f.cy} rx={f.rx} ry={f.ry} fill={f.fill} stroke={INK} strokeWidth="0.8" transform={`rotate(${f.rot} ${f.cx} ${f.cy})`} />
      ))}
      {r.leaves.map((l, i) => (
        <ellipse key={i} cx={l.cx} cy={l.cy} rx="9" ry="3.6" fill={l.fill} stroke={INK} strokeWidth="0.8" transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} />
      ))}
    </svg>
  );
}

interface Hang {
  left: number; // % of viewport width
  top: number; // % of viewport height
  h: number; // raceme height in vh
  v: number;
  dur: number;
  delay: number;
}

const HANGS: Hang[] = (() => {
  const rand = seeded(777);
  const out: Hang[] = [];
  // Top fringe across the whole width
  for (let i = 0; i < 18; i++) {
    out.push({ left: r2((i + range(rand, 0.1, 0.9)) * (100 / 18)), top: r2(range(rand, -3, 1)), h: r2(range(rand, 14, 30)), v: i, dur: r2(range(rand, 5, 9)), delay: -r2(range(rand, 0, 8)) });
  }
  // Cascades down the left and right edges, showing in the page margins
  for (const [x0, x1] of [[0.5, 6.5], [93.5, 99.5]] as const) {
    for (let k = 0; k < 5; k++) {
      out.push({ left: r2(range(rand, x0, x1)), top: r2(18 + k * 16 + range(rand, -4, 4)), h: r2(range(rand, 16, 24)), v: k + 2, dur: r2(range(rand, 6, 10)), delay: -r2(range(rand, 0, 8)) });
    }
  }
  return out;
})();

/** Leafy vine along the top edge, drawn behind the racemes. */
const VINE_LEAVES = (() => {
  const rand = seeded(778);
  return Array.from({ length: 90 }, (_, i) => ({
    x: r2(i * 18 + range(rand, -6, 6)),
    y: r2(range(rand, 6, 34)),
    rot: r2(range(rand, -70, 70)),
    s: r2(range(rand, 0.8, 1.3)),
    fill: GREENS[Math.floor(rand() * GREENS.length)]!,
  }));
})();

export function WisteriaBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#f4eefa_0%,#fbfaf6_55%,#f3f6ee_100%)]">
      {/* Vine and foliage along the top */}
      <svg viewBox="0 0 1600 44" preserveAspectRatio="xMidYMin slice" className="absolute inset-x-0 top-0 h-[7vh] w-full">
        <path d="M-10 14 C200 30 400 4 600 18 S1000 30 1200 12 S1500 24 1610 16" stroke="#5b4a3a" strokeWidth="4" fill="none" />
        {VINE_LEAVES.map((l, i) => (
          <ellipse key={i} cx={l.x} cy={l.y} rx={11 * l.s} ry={4.4 * l.s} fill={l.fill} stroke={INK} strokeWidth="0.9" transform={`rotate(${l.rot} ${l.x} ${l.y})`} />
        ))}
      </svg>

      {HANGS.map((h, i) => (
        <div
          key={i}
          className="absolute origin-top -translate-x-1/2 will-change-transform"
          style={{
            left: `${h.left}%`,
            top: `${h.top}%`,
            height: `${h.h}vh`,
            width: `${h.h * 0.34}vh`,
            animation: `d7-sway ${h.dur}s ease-in-out ${h.delay}s infinite`,
          }}
        >
          <Raceme variant={h.v} />
        </div>
      ))}
    </div>
  );
}
