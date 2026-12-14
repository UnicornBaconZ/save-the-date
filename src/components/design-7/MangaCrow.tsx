/*
 * Design 7's Kasugai crow, drawn the way manga inks a crow: a solid black
 * mass with a few white gloss strokes, a ruffled crest, a big determined eye
 * and a thick beak. Faces left. viewBox -24 0 224 150.
 *
 * Flight uses two alternating drawings (wings up / wings down), the way
 * limited animation flaps a bird, instead of squashing one wing shape.
 */

export type CrowPose = "fly" | "caw" | "perch";

const INK = "#0d0d0d";
const FAR = "#3b3b3b";
const GLOSS = { stroke: "#fff", fill: "none", strokeLinecap: "round" as const };

const WING_UP = "M92 74 C92 52 102 32 122 18 L128 4 L134 19 L146 8 L148 24 L162 17 L158 33 L174 30 L162 46 C146 58 124 68 110 76 Z";
const WING_UP_LINES = "M134 19 L114 50 M148 24 L120 56 M158 33 L126 62";
const WING_DOWN = "M92 72 C104 70 120 72 132 78 C130 94 132 112 140 128 L128 122 L126 136 L116 124 L110 136 L104 120 L96 128 C92 110 90 90 92 72 Z";
const WING_DOWN_LINES = "M126 124 L120 90 M114 126 L112 92 M104 120 L103 92";
const WING_FOLDED = "M78 74 C94 62 122 62 146 74 L174 90 L156 90 L168 101 L146 98 L154 107 C126 106 98 98 78 74 Z";

/** Frame A is the rest drawing; frame B only shows while the flap cycles. */
const frame = (which: "a" | "b", on: boolean) =>
  on
    ? { opacity: which === "a" ? 1 : 0, animation: `d7-frame-${which} 0.34s linear infinite` }
    : { opacity: which === "a" ? 1 : 0 };

export function MangaCrow({
  pose = "fly",
  flap = true,
  letter = false,
  className,
}: {
  pose?: CrowPose;
  flap?: boolean;
  letter?: boolean;
  className?: string;
}) {
  const flying = pose !== "perch";
  const flapping = flying && flap;
  const open = pose === "caw";

  return (
    <svg viewBox="-24 0 224 150" className={className} aria-hidden overflow="visible">
      <g style={flapping ? { animation: "d7-bob 0.34s linear infinite" } : undefined}>
        {/* Far wing */}
        {flying && (
          <>
            <path d={WING_UP} fill={FAR} transform="translate(15 -5)" style={frame("a", flapping)} />
            <path d={WING_DOWN} fill={FAR} transform="translate(16 -2)" style={frame("b", flapping)} />
          </>
        )}

        {/* Perch */}
        {!flying && (
          <>
            <path d="M-4 128 C60 123 130 127 196 122 L196 131 C130 136 60 132 -4 137 Z" fill={INK} />
            <path d="M100 100 L95 124 M113 101 L113 124" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
            <path d="M86 126 L104 125 M104 126 L122 126" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          </>
        )}

        {/* Tail */}
        <path d="M146 78 L184 68 L178 79 L196 82 L178 88 L188 100 L146 92 Z" fill={INK} />
        <path d="M152 84 L180 80 M152 88 L178 91" {...GLOSS} strokeWidth="1.3" />

        {/* Body */}
        <path d="M62 80 C62 62 84 54 108 57 C130 60 146 70 154 82 C146 96 128 104 106 104 C82 104 62 96 62 80 Z" fill={INK} />
        <path d="M86 66 C100 61 118 62 134 70" {...GLOSS} strokeWidth="1.7" />
        <path d="M94 76 C106 73 116 74 126 78" {...GLOSS} strokeWidth="1" opacity="0.6" />
        {flying && <path d="M100 101 L109 110 M110 102 L119 109" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />}
        {!flying && (
          <>
            <path d={WING_FOLDED} fill={INK} />
            <path d="M150 80 L128 79 M152 94 L128 90" {...GLOSS} strokeWidth="1.3" />
            <path d="M88 74 C104 67 122 67 138 73" {...GLOSS} strokeWidth="1.2" opacity="0.8" />
          </>
        )}

        {/* Head: crest, ruff, beak, eye */}
        <g style={!flying ? { transformOrigin: "62px 86px", animation: "d7-tilt 4.5s ease-in-out infinite" } : undefined}>
          <path d="M50 86 L56 95 L60 87 L66 96 L71 86 Z" fill={INK} />
          <path d="M36 68 C34 50 46 40 60 40 L64 31 L69 41 L78 35 L76 46 C84 52 86 66 80 78 C72 90 46 90 36 68 Z" fill={INK} />
          <path d="M64 44 C72 46 78 54 79 62" {...GLOSS} strokeWidth="1.4" opacity="0.85" />

          {open && <path d="M41 69 L12 69 L30 80 Z" fill="#fff" />}
          <path d="M40 57 C30 55 16 59 4 67 C16 68 28 69 41 69 Z" fill={INK} />
          <g style={{ transformOrigin: "41px 69px", transform: open ? "rotate(-28deg)" : undefined, transition: "transform 0.12s ease-out" }}>
            <path d="M41 69 C28 69 16 69 8 69 C18 74 30 76 42 75 Z" fill={INK} />
          </g>
          <path d="M10 64 C20 60 30 59 39 60" {...GLOSS} strokeWidth="1.6" opacity="0.9" />

          <path d="M45 57 C48 51 57 50 62 55 C58 60 51 61 45 57 Z" fill="#fff" />
          <circle cx="54" cy="56" r="2.7" fill={INK} />
          <circle cx="53" cy="54.9" r="0.95" fill="#fff" />
          <path d="M44 51.5 L61 46.5" {...GLOSS} strokeWidth="1.8" />

          {letter && (
            <g transform="translate(-20 62) rotate(-12)">
              <rect width="30" height="20" fill="#fff" stroke={INK} strokeWidth="2" />
              <path d="M0 0 L15 11 L30 0" fill="none" stroke={INK} strokeWidth="1.6" />
              <circle cx="15" cy="12" r="4.2" fill="#d7261e" />
            </g>
          )}
        </g>

        {/* Shout lines while cawing */}
        {open && <path d="M-2 50 L-16 43 M-5 63 L-21 63 M-2 76 L-16 83" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />}

        {/* Near wing */}
        {flying && (
          <>
            <g style={frame("a", flapping)}>
              <path d={WING_UP} fill={INK} />
              <path d={WING_UP_LINES} {...GLOSS} strokeWidth="1.4" />
              <path d="M98 62 C102 46 110 34 120 26" {...GLOSS} strokeWidth="1.2" opacity="0.8" />
            </g>
            <g style={frame("b", flapping)}>
              <path d={WING_DOWN} fill={INK} />
              <path d={WING_DOWN_LINES} {...GLOSS} strokeWidth="1.4" />
              <path d="M98 80 C98 94 100 106 104 116" {...GLOSS} strokeWidth="1.2" opacity="0.8" />
              {/* flap marks where the wing just was */}
              <path d="M138 26 C150 30 158 38 162 48 M150 16 C162 22 170 30 174 40" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}
