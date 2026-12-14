"use client";

import { motion } from "motion/react";
import { wedding, formatWeddingDate, formatWeddingDateJa } from "@/config/wedding";

function Lantern({ delay, scale = 1 }: { delay: number; scale?: number }) {
  return (
    <div className="origin-top" style={{ transform: `scale(${scale})` }}>
    <div className="relative origin-top" style={{ animation: `d1-sway ${5 + delay}s ease-in-out ${-delay}s infinite` }}>
      <div className="mx-auto h-8 w-px bg-washi/30" />
      <div className="mx-auto h-2 w-6 rounded-sm bg-sumi-2 ring-1 ring-kin/40" />
      <div
        className="relative mx-auto h-[4.5rem] w-12 rounded-[45%] sm:h-24 sm:w-16"
        style={{
          background: "radial-gradient(circle at 50% 45%, #ffcc8a 0%, #e2452f 38%, #8c1a14 85%)",
          boxShadow: "0 0 50px 10px rgba(226,69,47,0.35), 0 0 120px 30px rgba(255,138,61,0.12)",
          animation: `d1-flicker ${2.6 + delay}s ease-in-out infinite`,
        }}
      >
        {[22, 40, 58, 76].map((t) => (
          <span key={t} className="absolute inset-x-0 h-px bg-black/25" style={{ top: `${t}%` }} />
        ))}
        <span className="absolute inset-0 grid place-items-center font-[family-name:var(--font-brush)] text-lg text-sumi/80 sm:text-2xl">
          祝
        </span>
      </div>
      <div className="mx-auto h-2 w-6 rounded-sm bg-sumi-2 ring-1 ring-kin/40" />
      <div className="mx-auto h-5 w-3 bg-gradient-to-b from-shu to-transparent opacity-70" />
    </div>
    </div>
  );
}

export function FinalSeal() {
  const [a, b] = wedding.partners;
  return (
    <section className="relative overflow-hidden bg-sumi pb-16" aria-labelledby="d1-details">
      {/* Festival string of chōchin */}
      <div aria-hidden className="relative mx-auto -mt-2 flex max-w-6xl justify-between px-4 sm:px-16">
        <svg className="absolute inset-x-0 top-0 h-10 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M0 0 Q50 10 100 0" stroke="rgba(239,230,211,0.25)" strokeWidth="0.25" fill="none" vectorEffect="non-scaling-stroke" />
        </svg>
        {[0, 1.3, 0.6, 1.9, 0.9].map((d, i) => (
          <div key={i} className={i === 1 || i === 3 ? "mt-6" : i === 2 ? "mt-9" : ""}>
            <Lantern delay={d} scale={i === 2 ? 1.1 : 1} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto mt-24 grid max-w-5xl gap-12 px-6 sm:mt-32 sm:px-10 md:grid-cols-[auto_1fr] md:items-center md:gap-20">
        <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }} className="justify-self-center">
          <motion.p
            aria-hidden
            className="font-[family-name:var(--font-brush)] text-[7rem] leading-none text-washi [writing-mode:vertical-rl] sm:text-[10rem]"
            variants={{
              hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
              shown: { opacity: 1, clipPath: "inset(0 0 0% 0)" },
            }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          >
            つづく
          </motion.p>
        </motion.div>
        <div className="text-center md:text-left">
          <p className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.55em] text-shu sm:text-[11px]">To be continued</p>
          <h2 id="d1-details" className="mt-5 font-[family-name:var(--font-shippori)] text-4xl font-bold leading-tight text-washi sm:text-6xl">
            {wedding.detailsNote}
          </h2>
          <p className="mt-6 font-[family-name:var(--font-shippori)] text-lg text-washi-dim">
            The full mission will follow — watch the skies for the crow.
          </p>
          {wedding.details.length > 0 && (
            <dl className="mt-8 grid gap-3">
              {wedding.details.map((d) => (
                <div key={d.label} className="flex gap-4 font-[family-name:var(--font-shippori)] text-washi">
                  <dt className="text-washi-dim">{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <footer className="relative mx-auto mt-28 flex max-w-6xl flex-col items-center gap-5 border-t border-washi/10 px-6 pt-10 text-center sm:mt-36 sm:flex-row sm:justify-between sm:text-left">
        <p className="font-[family-name:var(--font-shippori)] text-2xl text-washi">
          {a} <span className="font-[family-name:var(--font-brush)] text-shu">&amp;</span> {b}
        </p>
        <p className="font-[family-name:var(--font-shippori)] text-sm italic text-washi-dim">Keep your heart ablaze.</p>
        <p className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.45em] text-washi-dim">
          {formatWeddingDate()} · {formatWeddingDateJa()}
        </p>
      </footer>
    </section>
  );
}
