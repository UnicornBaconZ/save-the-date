import { seeded, range, r2 } from "@/lib/random";

/* ── Procedural ink-wash mountains & cedar forest (computed once) ───────── */

const VW = 1600;
const VH = 700;

function ridge(seed: number, base: number, amp: number, freq: number, jag: number) {
  const rand = seeded(seed);
  const phases = [rand() * 10, rand() * 10, rand() * 10];
  const pts: [number, number][] = [];
  for (let x = -20; x <= VW + 20; x += 8) {
    const t = x / VW;
    const y =
      base -
      amp *
        (0.55 * Math.sin(t * freq * 2.1 + phases[0]!) +
          0.3 * Math.sin(t * freq * 5.3 + phases[1]!) +
          0.15 * Math.sin(t * freq * 11.7 + phases[2]!)) -
      (rand() - 0.5) * jag;
    pts.push([x, y]);
  }
  return pts;
}

const toPath = (pts: [number, number][]) =>
  `M-20 ${VH}L` + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join("L") + `L${VW + 20} ${VH}Z`;

function cedars(seed: number, pts: [number, number][], density: number) {
  const rand = seeded(seed);
  let d = "";
  let x = -10;
  while (x < VW + 10) {
    const idx = Math.max(0, Math.min(pts.length - 1, Math.round((x + 20) / 8)));
    const baseY = pts[idx]![1] + 6;
    const h = range(rand, 40, 120) * (rand() < 0.15 ? 1.35 : 1);
    const w = h * range(rand, 0.26, 0.4);
    const tiers = 5;
    // Left edge going up with notches, then right edge going down.
    let left = `M${r2(x - w / 2)} ${r2(baseY)}`;
    for (let i = 1; i <= tiers; i++) {
      const f = i / tiers;
      const yy = baseY - h * f;
      const ww = (w / 2) * (1 - f * 0.92);
      left += `L${r2(x - ww - w * 0.04)} ${r2(yy + h * 0.06)}L${r2(x - ww * 0.7)} ${r2(yy)}`;
    }
    left += `L${r2(x)} ${r2(baseY - h * 1.04)}`;
    for (let i = tiers; i >= 1; i--) {
      const f = i / tiers;
      const yy = baseY - h * f;
      const ww = (w / 2) * (1 - f * 0.92);
      left += `L${r2(x + ww * 0.7)} ${r2(yy)}L${r2(x + ww + w * 0.04)} ${r2(yy + h * 0.06)}`;
    }
    d += left + `L${r2(x + w / 2)} ${r2(baseY)}Z`;
    x += range(rand, 8, 26) / density;
  }
  return d;
}

const farRidge = ridge(11, 380, 90, 2.2, 6);
const midRidge = ridge(23, 470, 70, 3.1, 8);
const nearRidge = ridge(37, 560, 46, 4.4, 10);
const frontRidge = ridge(41, 640, 26, 6.5, 6);

export const MOUNTAINS = {
  far: toPath(farRidge),
  mid: toPath(midRidge),
  near: toPath(nearRidge),
  front: toPath(frontRidge),
  nearTrees: cedars(5, nearRidge, 0.8),
  frontTrees: cedars(9, frontRidge, 1),
  viewBox: `0 0 ${VW} ${VH}`,
};

/* ── Kasumi — stylised horizontal mist bands from folding screens ───────── */

export function KasumiBand({
  className,
  color = "#b3322a",
  line = "#e0b765",
}: {
  className?: string;
  color?: string;
  line?: string;
}) {
  return (
    <svg viewBox="0 0 900 90" className={className} aria-hidden preserveAspectRatio="none">
      <g fill={color}>
        <rect x="90" y="8" width="520" height="30" rx="15" />
        <rect x="0" y="30" width="760" height="32" rx="16" />
        <rect x="260" y="54" width="640" height="28" rx="14" />
      </g>
      <g fill="none" stroke={line} strokeOpacity="0.55" strokeWidth="1.2">
        <rect x="96" y="13" width="508" height="20" rx="10" />
        <rect x="8" y="36" width="744" height="20" rx="10" />
        <rect x="268" y="59" width="624" height="18" rx="9" />
      </g>
    </svg>
  );
}
