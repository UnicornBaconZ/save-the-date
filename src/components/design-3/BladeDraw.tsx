"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { formatWeddingDate } from "@/config/wedding";
import { Blade, Saya } from "./Blade";
import { ensoPath } from "./InkDefs";

const RING = [
  { d: ensoPath(200, -58, 310, 0.014), w: 18, o: 0.9 },
  { d: ensoPath(206, -56, 336, 0.02), w: 7, o: 0.7 },
  { d: ensoPath(192, -60, 346, 0.02), w: 2.5, o: 0.5 },
];

const WATER = { deep: "#0f3b6e", mid: "#2f7fc4", light: "#cfe8ff" };
const FLAME = { deep: "#6e130d", mid: "#d8452b", light: "#ffd8bf" };

const CAPTIONS = [
  { range: [0.0, 0.03, 0.1, 0.13], kanji: "壱", text: "A Nichirin blade is forged from ore that has drunk the sun." },
  { range: [0.13, 0.16, 0.38, 0.42], kanji: "弐", text: "Drawn for the first time, it takes on the colour of the one who holds it." },
  { range: [0.42, 0.45, 0.62, 0.66], kanji: "参", text: "Two blades. Two colours." },
  { range: [0.66, 0.69, 0.82, 0.85], kanji: "肆", text: "Crossed, they become a single oath." },
] as const;

function Caption({ p, c }: { p: MotionValue<number>; c: (typeof CAPTIONS)[number] }) {
  const opacity = useTransform(p, [...c.range], [0, 1, 1, 0]);
  const y = useTransform(p, [...c.range], [16, 0, 0, -16]);
  return (
    <motion.div className="absolute inset-x-0 top-0 flex flex-col items-center px-6 text-center" style={{ opacity, y }}>
      <span className="font-[family-name:var(--font-oldmincho)] text-xl text-vermilion">{c.kanji}</span>
      <p className="mt-3 max-w-[30ch] font-[family-name:var(--font-bodoni)] text-[clamp(1.35rem,3vw,2.3rem)] italic leading-snug text-ink">
        {c.text}
      </p>
    </motion.div>
  );
}

function Sword({
  p,
  hue,
  mirror,
  draw,
  flood,
  enter,
  restY,
  crossRotate,
  crossScale,
}: {
  p: MotionValue<number>;
  hue: typeof WATER;
  mirror: boolean;
  draw: [number, number];
  flood: [number, number];
  enter: [number, number];
  restY: string;
  crossRotate: number;
  crossScale: number;
}) {
  // Local coordinates: the mirrored parent flips these visually.
  const sayaX = useTransform(p, draw, ["0%", "72%"]);
  const sayaO = useTransform(p, [draw[0] + (draw[1] - draw[0]) * 0.6, draw[1]], [1, 0]);
  const bladeX = useTransform(p, draw, ["0%", "-6%"]);
  const colour = useTransform(p, flood, [0, 1]);
  const opacity = useTransform(p, enter, [0, 1]);
  const enterX = useTransform(p, enter, [mirror ? "-12%" : "12%", "0%"]);
  const y = useTransform(p, [0.66, 0.82], [restY, "-6svh"]);
  const rotate = useTransform(p, [0.66, 0.82], [0, crossRotate]);
  const scale = useTransform(p, [0.66, 0.82], [1, crossScale]);
  const glow = useTransform(p, [flood[0], flood[1], flood[1] + 0.04], [0, 1, 0.35]);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 w-[min(94vw,1000px)] -translate-x-1/2 -translate-y-1/2"
      style={{ y, rotate, scale, opacity }}
    >
      <motion.div style={{ x: enterX, scaleX: mirror ? -1 : 1 }} className="relative">
        <motion.div
          aria-hidden
          className="absolute inset-x-[25%] top-1/2 h-16 -translate-y-1/2 rounded-full blur-2xl"
          style={{ opacity: glow, background: hue.mid }}
        />
        <motion.div style={{ x: bladeX }}>
          <Blade colour={colour} hue={hue} className="relative block h-auto w-full drop-shadow-[0_14px_18px_rgba(40,30,20,0.25)]" />
        </motion.div>
        <motion.div className="absolute inset-0" style={{ x: sayaX, opacity: sayaO }}>
          <Saya className="block h-auto w-full drop-shadow-[0_14px_18px_rgba(40,30,20,0.3)]" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const WIDE = "(min-width: 768px)";
const subscribeWide = (cb: () => void) => {
  const mql = window.matchMedia(WIDE);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

export function BladeDraw() {
  const ref = useRef<HTMLElement>(null);
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => true);
  const crossScale = wide ? 0.74 : 0.96;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const ringO = useTransform(p, [0.68, 0.72], [0, 1]);
  const ringS = useTransform(p, [0.68, 0.9], [0.92, 1]);
  const ringDraw = useTransform(p, [0.68, 0.86], [0, 1]);
  const dateO = useTransform(p, [0.84, 0.92], [0, 1]);
  const dateY = useTransform(p, [0.84, 0.92], [30, 0]);
  const bar = useTransform(p, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="relative h-[560vh]" aria-label="Two blades are drawn and crossed">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Captions */}
        <div className="absolute inset-x-0 top-[11svh] sm:top-[9svh]">
          {CAPTIONS.map((c) => (
            <Caption key={c.kanji} p={p} c={c} />
          ))}
        </div>

        {/* An ink ensō closes around the crossing */}
        <motion.svg
          viewBox="0 0 500 500"
          aria-hidden
          className="absolute left-1/2 top-[calc(50%-6svh)] w-[min(96vw,58svh)] -translate-x-1/2 -translate-y-1/2 overflow-visible"
          style={{ opacity: ringO, scale: ringS }}
        >
          <g filter="url(#d3-brush)" fill="none" stroke="#121010" strokeLinecap="round">
            {RING.map((r, i) => (
              <motion.path key={i} d={r.d} strokeWidth={r.w} opacity={r.o} style={{ pathLength: ringDraw }} />
            ))}
          </g>
        </motion.svg>

        <Sword p={p} hue={WATER} mirror={false} draw={[0.12, 0.26]} flood={[0.28, 0.4]} enter={[0, 0.05]} restY="-9svh" crossRotate={-32} crossScale={crossScale} />
        <Sword p={p} hue={FLAME} mirror draw={[0.44, 0.52]} flood={[0.53, 0.62]} enter={[0.4, 0.45]} restY="9svh" crossRotate={32} crossScale={crossScale} />

        {/* The date, revealed beneath the oath */}
        <motion.div
          className="absolute inset-x-0 bottom-[10svh] flex flex-col items-center px-6 text-center"
          style={{ opacity: dateO, y: dateY }}
        >
          <p className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.55em] text-vermilion sm:text-xs">
            Save the date
          </p>
          <p className="mt-3 font-[family-name:var(--font-bodoni)] text-[clamp(2.8rem,8vw,6rem)] leading-none text-ink">
            {formatWeddingDate()}
          </p>
        </motion.div>

        {/* Progress thread */}
        <div aria-hidden className="absolute bottom-0 left-0 h-[3px] w-full bg-ink/10">
          <motion.div className="h-full origin-left bg-vermilion" style={{ scaleX: bar }} />
        </div>
      </div>
    </section>
  );
}
