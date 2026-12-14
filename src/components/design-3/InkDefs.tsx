import { seeded, range, r2 } from "@/lib/random";

/** Shared SVG filters for the sumi-e look: brush roughening and washi fibre. */
export function InkDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        {/* Breaks up clean vector edges into bleeding, dry-brush ink. */}
        <filter id="d3-brush" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="d3-brush-fine" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="d3-fibre" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.6" numOctaves="3" seed="2" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.12 0" />
        </filter>
        <linearGradient id="d3-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdfdfd" />
          <stop offset="0.4" stopColor="#b9bec6" />
          <stop offset="0.62" stopColor="#7d838d" />
          <stop offset="1" stopColor="#2a2d33" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Fixed washi backdrop with fibres and scattered gold-leaf flecks. */
const FLECKS = (() => {
  const rand = seeded(808);
  return Array.from({ length: 34 }, () => {
    const x = range(rand, 0, 100);
    const y = range(rand, 0, 100);
    const s = range(rand, 0.12, 0.55);
    const pts = Array.from({ length: 5 }, (_, i) => {
      const a = (i / 5) * Math.PI * 2 + range(rand, -0.4, 0.4);
      const r = s * range(rand, 0.5, 1);
      return `${r2(x + Math.cos(a) * r)},${r2(y + Math.sin(a) * r * 1.6)}`;
    }).join(" ");
    return { pts, o: r2(range(rand, 0.3, 0.65)) };
  });
})();

export function WashiBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-paper">
      <svg className="absolute inset-0 h-full w-full">
        <rect width="100%" height="100%" filter="url(#d3-fibre)" />
      </svg>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {FLECKS.map((f, i) => (
          <polygon key={i} points={f.pts} fill="#b8924a" opacity={f.o} />
        ))}
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_40%,transparent_55%,rgba(120,96,64,0.16))]" />
    </div>
  );
}

/** An ensō: one breath, one stroke — left open where the brush lifts. */
export function ensoPath(R: number, start: number, sweep: number, wobble: number) {
  const pts: string[] = [];
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = ((start - sweep * t) * Math.PI) / 180;
    const r = R * (1 + wobble * Math.sin(t * Math.PI * 3.2) + 0.015 * Math.sin(t * 23));
    pts.push(`${r2(250 + Math.cos(a) * r)} ${r2(250 + Math.sin(a) * r)}`);
  }
  return "M" + pts.join("L");
}
