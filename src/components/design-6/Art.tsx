import { seeded, range, r2 } from "@/lib/random";

/* Shōjo vocabulary: flower screentone, kira-kira sparkles, bubbles of light, butterflies. */

export function ShojoDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <pattern id="sj-tone" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="3.5" cy="3.5" r="1.2" fill="#e48aa6" />
        </pattern>
        <pattern id="sj-tone-lilac" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="3.5" cy="3.5" r="1.3" fill="#b79ad6" />
        </pattern>
        <radialGradient id="sj-fade" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="sj-mask-soft">
          <rect width="100%" height="100%" fill="url(#sj-fade)" />
        </mask>
        <linearGradient id="sj-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.55" stopColor="#f7d9e2" />
          <stop offset="1" stopColor="#b79ad6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** One five-petal sakura blossom (notched petals) centred on 0,0. */
export function sakuraPath(r: number) {
  let d = "";
  for (let k = 0; k < 5; k++) {
    const a = (k * 72 * Math.PI) / 180;
    const pt = (x: number, y: number) => {
      const rx = x * Math.cos(a) - y * Math.sin(a);
      const ry = x * Math.sin(a) + y * Math.cos(a);
      return `${r2(rx)} ${r2(ry)}`;
    };
    d +=
      `M0 0C${pt(r * 0.55, -r * 0.25)} ${pt(r * 0.6, -r * 0.85)} ${pt(r * 0.22, -r)}` +
      `L${pt(0, -r * 0.82)}L${pt(-r * 0.22, -r)}` +
      `C${pt(-r * 0.6, -r * 0.85)} ${pt(-r * 0.55, -r * 0.25)} 0 0Z`;
  }
  return d;
}

export const SAKURA_SMALL = sakuraPath(12);
export const SAKURA_LARGE = sakuraPath(30);

export function Sakura({ x, y, s = 1, rot = 0, fill = "#fff" }: { x: number; y: number; s?: number; rot?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={SAKURA_LARGE} fill={fill} stroke="#2b2230" strokeWidth={1.6 / s} strokeLinejoin="round" />
      <circle r="5" fill="#e48aa6" />
      {Array.from({ length: 5 }, (_, i) => (
        <line key={i} x1="0" y1="0" x2="0" y2="-11" stroke="#2b2230" strokeWidth={1 / s} transform={`rotate(${i * 72 + 36})`} />
      ))}
    </g>
  );
}

/** Four-point "kira" star. */
export const SPARKLE = "M0 -10C1 -2.5 2.5 -1 10 0C2.5 1 1 2.5 0 10C-1 2.5 -2.5 1 -10 0C-2.5 -1 -1 -2.5 0 -10Z";

export function sparkleField(seed: number, count: number) {
  const rand = seeded(seed);
  return Array.from({ length: count }, () => ({
    x: r2(range(rand, 2, 98)),
    y: r2(range(rand, 2, 98)),
    s: r2(range(rand, 0.4, 1.6)),
    delay: r2(range(rand, 0, 3)),
    dur: r2(range(rand, 1.8, 3.6)),
  }));
}

export function bubbleField(seed: number, count: number) {
  const rand = seeded(seed);
  const out: { x: number; y: number; r: number; tone: boolean }[] = [];
  while (out.length < count) {
    const x = range(rand, 0, 100);
    const y = range(rand, 0, 100);
    // Keep the centre clear for the text.
    if (Math.abs(x - 50) < 26 && y > 25 && y < 80) continue;
    out.push({ x: r2(x), y: r2(y), r: r2(range(rand, 1.4, 4.6)), tone: rand() < 0.35 });
  }
  return out;
}

/** Sparkles as absolutely positioned HTML so they twinkle cheaply with CSS. */
export function Sparkles({ seed, count, className = "" }: { seed: number; count: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {sparkleField(seed, count).map((p, i) => (
        <svg
          key={i}
          viewBox="-11 -11 22 22"
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.s * 18}px`,
            height: `${p.s * 18}px`,
            animation: `mg-twinkle ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        >
          <path d={SPARKLE} fill={i % 3 === 0 ? "#c9a35b" : "#fff"} stroke="#2b2230" strokeWidth="0.8" />
        </svg>
      ))}
    </div>
  );
}

/** Bubbles of light — the soft circles that float behind every shōjo confession. */
export function Bubbles({ seed, count, className = "" }: { seed: number; count: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {bubbleField(seed, count).map((b, i) => (
        <span
          key={i}
          className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-sj-ink/25"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: `${b.r}vw`,
            minWidth: "14px",
            background: b.tone
              ? "radial-gradient(circle, rgba(228,138,166,0.55) 1.2px, transparent 1.6px) 0 0 / 6px 6px, rgba(255,255,255,0.5)"
              : "radial-gradient(circle at 35% 30%, #fff, rgba(255,255,255,0.35) 70%)",
          }}
        />
      ))}
    </div>
  );
}

/** Line-art butterfly whose wings flutter; drawn facing up. */
export function Butterfly({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="-50 -40 100 80" className={className} aria-hidden>
      <g style={{ transformOrigin: "0 0", animation: `mg-flutter 0.6s ease-in-out ${delay}s infinite` }}>
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d="M0 -4 C10 -36 44 -38 42 -14 C40 2 18 4 0 0Z" fill="url(#sj-wing)" stroke="#2b2230" strokeWidth="1.6" />
            <path d="M0 2 C16 4 34 14 26 30 C18 40 4 24 0 6Z" fill="#fff" stroke="#2b2230" strokeWidth="1.6" />
            <path d="M6 -6 C16 -18 28 -24 36 -18" fill="none" stroke="#2b2230" strokeWidth="0.8" />
            <circle cx="30" cy="-16" r="3" fill="#e48aa6" />
            <circle cx="18" cy="22" r="2.2" fill="#b79ad6" />
          </g>
        ))}
      </g>
      <ellipse rx="2.4" ry="14" cy="2" fill="#2b2230" />
      <path d="M-1 -11 C-5 -22 -9 -26 -12 -27 M1 -11 C5 -22 9 -26 12 -27" stroke="#2b2230" strokeWidth="1" fill="none" />
    </svg>
  );
}

/** Pastel wisteria racemes in line art, for framing panels. */
export const PASTEL_WISTERIA = (() => {
  const rand = seeded(606);
  return Array.from({ length: 16 }, (_, i) => {
    const x = 14 + i * 62 + range(rand, -12, 12);
    const len = range(rand, 110, 300);
    const n = Math.round(len / 9);
    return Array.from({ length: n }, (_, j) => {
      const t = j / n;
      return {
        cx: r2(x + range(rand, -1, 1) * (1 - t) * 16),
        cy: r2(16 + t * len),
        rx: r2(11 - t * 6.5),
        ry: r2(6.5 - t * 3.4),
        rot: r2(range(rand, -25, 25)),
        fill: t > 0.72 ? "#b79ad6" : rand() < 0.3 ? "url(#sj-tone-lilac)" : rand() < 0.5 ? "#f7d9e2" : "#fff",
      };
    });
  });
})();

export function WisteriaFringe({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 340" preserveAspectRatio="xMidYMin slice" className={className} aria-hidden>
      {PASTEL_WISTERIA.map((raceme, i) => (
        <g key={i}>
          {raceme.map((c, j) => (
            <ellipse key={j} cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry} fill={c.fill} stroke="#2b2230" strokeWidth="1.1" transform={`rotate(${c.rot} ${c.cx} ${c.cy})`} />
          ))}
        </g>
      ))}
      <path d="M-10 0 H1010 V14 C820 30 640 6 500 22 C340 38 160 8 -10 22 Z" fill="#2b2230" />
    </svg>
  );
}
