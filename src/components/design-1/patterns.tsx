/**
 * Traditional Japanese textile patterns as SVG <pattern> defs.
 * Mounted once per page; referenced as url(#d1-…) from any inline SVG.
 */

const H = 41.57; // 24 · √3 — asa-no-ha triangular tile height

export function D1PatternDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        {/* Ichimatsu — checkered */}
        <pattern id="d1-ichimatsu" width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#0d0d0c" />
          <rect width="14" height="14" fill="#1d5e48" />
          <rect x="14" y="14" width="14" height="14" fill="#1d5e48" />
        </pattern>

        {/* Asa-no-ha — hemp leaf */}
        <pattern id="d1-asanoha" width="24" height={H} patternUnits="userSpaceOnUse">
          <rect width="24" height={H} fill="#d98fa6" />
          <g stroke="#f6dde3" strokeWidth="0.9" fill="none">
            <path d={`M0 0H24M0 ${H / 2}H24M0 ${H}H24`} />
            <path d={`M0 0L12 ${H / 2}L24 0M12 ${H / 2}L0 ${H}M12 ${H / 2}L24 ${H}`} />
            <path d={`M-12 ${H / 2}L0 0L12 ${H / 2}M12 ${H / 2}L24 0L36 ${H / 2}`} />
            <path d={`M-12 ${H / 2}L0 ${H}M24 ${H}L36 ${H / 2}`} />
            {/* vertex → centroid spokes */}
            {[
              [12, H / 6, [[0, 0], [24, 0], [12, H / 2]]],
              [0, H / 3, [[0, 0], [12, H / 2], [-12, H / 2]]],
              [24, H / 3, [[24, 0], [36, H / 2], [12, H / 2]]],
              [12, (5 * H) / 6, [[12, H / 2], [0, H], [24, H]]],
              [0, (2 * H) / 3, [[-12, H / 2], [12, H / 2], [0, H]]],
              [24, (2 * H) / 3, [[12, H / 2], [36, H / 2], [24, H]]],
            ].map(([cx, cy, verts], i) => (
              <path
                key={i}
                d={(verts as number[][]).map(([x, y]) => `M${x} ${y}L${cx} ${cy}`).join("")}
              />
            ))}
          </g>
        </pattern>

        {/* Uroko — scales */}
        <pattern id="d1-uroko" width="26" height="22" patternUnits="userSpaceOnUse">
          <rect width="26" height="22" fill="#e9862f" />
          <path d="M0 22L13 0L26 22Z" fill="#f4cf4f" />
          <path d="M0 22L13 0" stroke="#fff3c4" strokeWidth="0.8" />
        </pattern>

        {/* Kikkō — tortoiseshell hexagons */}
        <pattern id="d1-kikko" width="30" height="52" patternUnits="userSpaceOnUse">
          <rect width="30" height="52" fill="#5d7a35" />
          <g fill="#c9b13a" stroke="#2f3d1b" strokeWidth="2">
            <path d="M15 1L28 8.5V23.5L15 31L2 23.5V8.5Z" />
            <path d="M0 27L13 34.5V49.5L0 57L-13 49.5V34.5Z" />
            <path d="M30 27L43 34.5V49.5L30 57L17 49.5V34.5Z" />
          </g>
        </pattern>

        {/* Seigaiha — waves */}
        <pattern id="d1-seigaiha" width="40" height="20" patternUnits="userSpaceOnUse">
          {[
            [0, 0],
            [40, 0],
            [20, 10],
            [0, 20],
            [40, 20],
            [20, 30],
            [0, 40],
            [40, 40],
          ].map(([cx, cy], i) => (
            <g key={i} fill="#09080a" stroke="#4d9be0" strokeWidth="0.7">
              {[20, 15, 10, 5].map((r) => (
                <circle key={r} cx={cx} cy={cy} r={r} />
              ))}
            </g>
          ))}
        </pattern>

        {/* Washi fibre noise */}
        <filter id="d1-washi" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.04" numOctaves="3" seed="7" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.16 0" />
        </filter>

        <linearGradient id="d1-blade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5f7fb" />
          <stop offset="0.35" stopColor="#8f98a8" />
          <stop offset="0.55" stopColor="#1a1d24" />
          <stop offset="1" stopColor="#050506" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Static film grain, baked once as a data URI. */
export const GRAIN_URI =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";
