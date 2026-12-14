"use client";

import { motion } from "motion/react";

/** Six woven panels — the haori of those who stand guard over the day. */
const PANELS: { fill: string; extra?: React.ReactNode }[] = [
  { fill: "url(#d1-ichimatsu)" },
  { fill: "url(#d1-asanoha)" },
  { fill: "url(#d1-uroko)" },
  {
    fill: "#6b1f2a",
    extra: <rect x="50%" width="50%" height="100%" fill="url(#d1-kikko)" />,
  },
  {
    fill: "url(#d1-butterfly)",
    extra: (
      <g stroke="#0b0b10" strokeOpacity="0.5" strokeWidth="1.2" fill="none">
        <path d="M0 100 Q60 40 200 20" />
        <path d="M0 100 Q80 60 200 70" />
        <path d="M0 100 Q90 90 200 120" />
      </g>
    ),
  },
  {
    fill: "#efe6d3",
    extra: (
      <path
        d="M0 160 V110 Q12 78 22 104 Q30 64 44 98 Q54 58 66 100 Q78 66 88 104 Q100 54 112 100 Q124 70 134 104 Q146 60 158 98 Q170 72 180 106 Q192 66 200 96 V160 Z"
        fill="url(#d1-flame)"
      />
    ),
  },
];

export function HaoriStrip() {
  return (
    <section aria-label="Patterns of the guardians" className="relative bg-sumi py-6">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <linearGradient id="d1-butterfly" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0f0f14" />
            <stop offset="0.45" stopColor="#5b3a8c" />
            <stop offset="0.8" stopColor="#3bb5a6" />
            <stop offset="1" stopColor="#d9f1ea" />
          </linearGradient>
          <linearGradient id="d1-flame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffcf4a" />
            <stop offset="0.45" stopColor="#ff7a2f" />
            <stop offset="1" stopColor="#b5221a" />
          </linearGradient>
        </defs>
      </svg>
      <motion.div
        className="flex h-20 w-full overflow-hidden sm:h-32"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.5 }}
      >
        {PANELS.map((p, i) => (
          <motion.div
            key={i}
            className="relative -mx-[1.5vw] flex-1 first:ml-[-4vw] last:mr-[-4vw]"
            style={{ clipPath: "polygon(12% 0, 100% 0, 88% 100%, 0 100%)" }}
            variants={{ hidden: { y: i % 2 ? "-105%" : "105%" }, shown: { y: "0%" } }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.76, 0, 0.18, 1] }}
          >
            <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 200 160" aria-hidden>
              <rect width="200" height="160" fill={p.fill} />
              {p.extra}
              <rect width="200" height="160" fill="url(#d1-sheen)" />
            </svg>
          </motion.div>
        ))}
        <svg width="0" height="0" className="absolute" aria-hidden>
          <linearGradient id="d1-sheen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
            <stop offset="0.5" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.45" />
          </linearGradient>
        </svg>
      </motion.div>
      <p className="mt-6 text-center font-[family-name:var(--font-shippori)] text-sm italic text-washi-dim">
        Woven from the colours of those who keep watch.
      </p>
    </section>
  );
}
