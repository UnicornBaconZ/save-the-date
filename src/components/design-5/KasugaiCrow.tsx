import { r2 } from "@/lib/random";

/*
 * Design 5's Kasugai crow, inked the way manga draws it: fingered primaries
 * separated by white gaps, a fanned tail, a heavy hooked beak and a message
 * scroll tied to its leg. Faces left. viewBox 0 0 260 170.
 */

type Pt = [number, number];

function finger(base: Pt, angleDeg: number, length: number, half: number) {
  const a = (angleDeg * Math.PI) / 180;
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  const nx = -dy * half;
  const ny = dx * half;
  const tip: Pt = [base[0] + dx * length, base[1] + dy * length];
  const neck: Pt = [base[0] + dx * (length - half * 1.6), base[1] + dy * (length - half * 1.6)];
  return (
    `M${r2(base[0] - nx)} ${r2(base[1] - ny)}` +
    `L${r2(neck[0] - nx * 0.8)} ${r2(neck[1] - ny * 0.8)}` +
    `Q${r2(tip[0] - nx * 0.4)} ${r2(tip[1] - ny * 0.4)} ${r2(tip[0])} ${r2(tip[1])}` +
    `Q${r2(tip[0] + nx * 0.6)} ${r2(tip[1] + ny * 0.6)} ${r2(neck[0] + nx)} ${r2(neck[1] + ny)}` +
    `L${r2(base[0] + nx)} ${r2(base[1] + ny)}Z`
  );
}

/** A raised wing: coverts plus seven fingered primaries and three secondaries. */
function wingPaths() {
  const coverts = "M98 82 C101 58 114 39 133 27 L152 33 L163 49 L160 66 L148 82 Z";
  const primaries = Array.from({ length: 7 }, (_, k) => {
    const t = k / 6;
    const base: Pt = [133 + t * 27, 29 + t * 30];
    return finger(base, -98 + k * 13, 62 - k * 4.5, 5.2);
  });
  const secondaries = Array.from({ length: 3 }, (_, k) => {
    const base: Pt = [156 - k * 4, 62 + k * 7];
    return finger(base, 8 + k * 14, 26 - k * 3, 6);
  });
  return { coverts, feathers: [...secondaries, ...primaries] };
}

const WING = wingPaths();

const TAIL = Array.from({ length: 5 }, (_, j) => finger([176, 88 + j * 1.5], -10 + j * 7, 60 - j * 3, 6.5));

function Wing({ fill, animate, delay }: { fill: string; animate: boolean; delay: number }) {
  return (
    <g
      style={{
        transformOrigin: "110px 80px",
        animation: animate ? `d5-wing 0.72s cubic-bezier(.45,0,.35,1) ${delay}s infinite` : undefined,
      }}
    >
      <path d={WING.coverts} fill={fill} />
      {WING.feathers.map((d, i) => (
        <path key={i} d={d} fill={fill} stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
      ))}
      <path d="M110 74 C116 58 126 44 138 36" stroke="#fff" strokeWidth="1.1" fill="none" opacity="0.7" />
      <path d="M118 78 C126 64 136 54 148 46" stroke="#fff" strokeWidth="1" fill="none" opacity="0.5" />
    </g>
  );
}

export function KasugaiCrow({
  className,
  flap = true,
  halo = false,
  scroll = true,
}: {
  className?: string;
  flap?: boolean;
  halo?: boolean;
  scroll?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 260 170"
      className={className}
      aria-hidden
      overflow="visible"
      style={halo ? { filter: "drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 1px #fff)" } : undefined}
    >
      <g style={{ animation: flap ? "d5-bob 0.72s cubic-bezier(.45,0,.35,1) infinite" : undefined }}>
        {/* Far wing, a step behind and in tone */}
        <g transform="translate(16 -8) scale(0.92)">
          <Wing fill="#4a4a4a" animate={flap} delay={0.05} />
        </g>

        {/* Tail fan */}
        {TAIL.map((d, i) => (
          <path key={i} d={d} fill="#0d0d0d" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
        ))}

        {/* Body */}
        <path d="M56 88 C64 72 96 65 128 69 C152 72 170 79 186 88 C171 101 141 109 108 107 C83 105 64 100 56 88 Z" fill="#0d0d0d" />
        <path d="M78 82 C98 77 122 77 146 82" stroke="#fff" strokeWidth="1.2" fill="none" opacity="0.6" />
        <path d="M92 93 C112 91 132 93 156 98" stroke="#fff" strokeWidth="1" fill="none" opacity="0.4" />

        {/* Legs tucked, carrying the message */}
        <path d="M108 104 L102 117 M118 104 L115 118" stroke="#0d0d0d" strokeWidth="3.4" strokeLinecap="round" />
        {scroll && (
          <g>
            <rect x="96" y="111" width="26" height="10" rx="5" fill="#fff" stroke="#0d0d0d" strokeWidth="2" />
            <rect x="106" y="111" width="5" height="10" fill="#d7261e" />
          </g>
        )}

        {/* Head, throat ruff, beak */}
        <path d="M33 82 C32 65 48 56 63 62 C74 66 79 80 73 91 C65 102 44 101 36 93 Z" fill="#0d0d0d" />
        <path d="M42 94 L47 103 L52 95 L58 104 L62 95 L68 101 L70 92 Z" fill="#0d0d0d" />
        <path d="M38 75 C26 72 13 76 2 86 C13 89 26 91 41 90 Z" fill="#0d0d0d" />
        <path d="M8 84.5 C17 80.5 27 78.5 37 79" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.85" />
        <path d="M6 87 L38 86.5" stroke="#fff" strokeWidth="0.9" opacity="0.6" />
        <path d="M40 76 L46 73 M41 79 L47 77" stroke="#fff" strokeWidth="0.8" opacity="0.6" />

        {/* Eye with glint */}
        <circle cx="52" cy="75" r="4.4" fill="#fff" />
        <circle cx="51.2" cy="75.4" r="2.6" fill="#0d0d0d" />
        <circle cx="50.2" cy="74.2" r="1" fill="#fff" />

        {/* Near wing */}
        <Wing fill="#0d0d0d" animate={flap} delay={0} />
      </g>
    </svg>
  );
}
