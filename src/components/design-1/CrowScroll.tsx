"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { wedding, formatWeddingDate } from "@/config/wedding";

const EASE = [0.76, 0, 0.18, 1] as const;

/** Original Kasugai-crow silhouette, facing left, wings flapping. */
function Crow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden>
      <g fill="#050405">
        {/* far wing */}
        <g style={{ transformOrigin: "112px 60px", animation: "d1-flap 0.5s ease-in-out infinite", animationDelay: "0.06s" }}>
          <path d="M104 60 C106 36 124 16 160 6 C150 18 150 24 156 26 C144 32 142 38 146 42 C134 46 124 52 120 60 Z" opacity="0.7" />
        </g>
        {/* body, head, beak, tail */}
        <path d="M58 62 C74 50 112 48 138 57 C152 62 166 67 182 69 L172 76 C152 79 122 81 96 77 C80 75 66 71 58 62 Z" />
        <circle cx="56" cy="59" r="12" />
        <path d="M46 55 L26 60 L46 65 Z" />
        <path d="M172 66 L199 58 L197 70 L199 82 L172 78 Z" />
        <circle cx="52" cy="56" r="1.8" fill="#c7362b" />
        {/* near wing */}
        <g style={{ transformOrigin: "100px 60px", animation: "d1-flap 0.5s ease-in-out infinite" }}>
          <path d="M88 60 C92 30 110 8 150 -4 C140 10 139 17 146 20 C132 26 129 33 134 38 C120 42 110 50 106 60 Z" />
        </g>
      </g>
    </svg>
  );
}

function Hanko({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`grid place-items-center border-[3px] border-shu bg-shu/5 font-[family-name:var(--font-brush)] leading-none text-shu ${className ?? ""}`}
      style={{ boxShadow: "inset 0 0 0 2px rgba(239,230,211,0.6), inset 0 0 0 4px #c7362b" }}
    >
      <span className="[writing-mode:vertical-rl]">結縁</span>
    </div>
  );
}

export function CrowScroll() {
  const section = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const open = useInView(scrollRef, { once: true, amount: 0.35 });
  const [a, b] = wedding.partners;

  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const crowX = useTransform(scrollYProgress, [0.05, 0.55], ["110vw", "-40vw"]);
  const crowY = useTransform(scrollYProgress, [0.05, 0.3, 0.55], ["10vh", "-2vh", "-14vh"]);

  return (
    <section ref={section} className="relative overflow-hidden bg-sumi px-4 py-28 sm:px-10 sm:py-40" aria-labelledby="d1-mission">
      {/* Seigaiha ground */}
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.07]">
        <rect width="100%" height="100%" fill="url(#d1-seigaiha)" />
      </svg>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,transparent,#09080a_85%)]" />

      {/* The crow crosses the night */}
      <motion.div aria-hidden className="pointer-events-none absolute left-0 top-[14%] z-20 w-[34vw] max-w-[240px] min-w-[130px]" style={{ x: crowX, y: crowY }}>
        <Crow className="h-auto w-full drop-shadow-[0_0_18px_rgba(239,230,211,0.15)]" />
      </motion.div>

      <div className="relative mx-auto max-w-5xl">
        <motion.p
          className="mb-10 text-center font-[family-name:var(--font-brush)] text-3xl text-shu sm:mb-14 sm:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8 }}
        >
          カァー！ カァー！
          <span className="mt-3 block font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.55em] text-washi-dim sm:text-xs">
            Caw! Caw! — a new mission has arrived
          </span>
        </motion.p>

        {/* Makimono hand-scroll */}
        <div ref={scrollRef} className="relative mx-auto max-w-4xl">
          {/* rods */}
          {(["left", "right"] as const).map((side) => (
            <motion.div
              key={side}
              aria-hidden
              className="absolute -bottom-3 -top-3 z-10 w-3 rounded-full sm:w-4"
              style={{
                background: "linear-gradient(90deg, #2a1712, #5a3524 45%, #1b0f0b)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.7)",
              }}
              initial={{ [side]: "50%" }}
              animate={open ? { [side]: "0%" } : undefined}
              transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
            >
              <span className="absolute -top-2 left-1/2 h-3 w-5 -translate-x-1/2 rounded-sm bg-kin sm:w-6" />
              <span className="absolute -bottom-2 left-1/2 h-3 w-5 -translate-x-1/2 rounded-sm bg-kin sm:w-6" />
            </motion.div>
          ))}

          <motion.article
            className="relative mx-2 overflow-hidden bg-washi text-sumi sm:mx-3"
            initial={{ clipPath: "inset(0 50% 0 50%)" }}
            animate={open ? { clipPath: "inset(0 0% 0 0%)" } : undefined}
            transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
          >
            <svg aria-hidden className="absolute inset-0 h-full w-full">
              <rect width="100%" height="100%" filter="url(#d1-washi)" />
            </svg>
            <svg aria-hidden className="block h-3 w-full sm:h-4">
              <rect width="100%" height="100%" fill="url(#d1-ichimatsu)" />
            </svg>

            <div className="relative grid gap-10 px-6 py-12 sm:grid-cols-[1fr_auto] sm:px-16 sm:py-16">
              <div>
                <p className="flex items-center gap-3 font-[family-name:var(--font-zen)] text-[10px] font-bold uppercase tracking-[0.5em] text-shu sm:text-[11px]">
                  任務 <span className="h-px w-8 bg-shu/60" /> Mission
                </p>
                <h2 id="d1-mission" className="mt-6 font-[family-name:var(--font-shippori)] text-[13px] uppercase tracking-[0.35em] text-sumi/70">
                  Report on
                </h2>
                <p className="mt-2 font-[family-name:var(--font-shippori)] text-[clamp(2.8rem,9vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.02em]">
                  {formatWeddingDate()}
                </p>
                <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-sumi/40 to-transparent" />
                <p className="max-w-xl font-[family-name:var(--font-shippori)] text-lg leading-relaxed text-sumi/85 sm:text-xl">
                  {a} &amp; {b} are to be wed. Keep this day free and your heart ready — our story continues,
                  and we would love you to be part of it.
                </p>
              </div>

              <div className="flex items-end justify-between gap-6 sm:flex-col sm:items-end">
                <p aria-hidden className="font-[family-name:var(--font-shippori)] text-sm leading-[2] tracking-[0.35em] text-sumi/60 [writing-mode:vertical-rl]">
                  鎹鴉の伝令
                </p>
                <motion.div
                  initial={{ opacity: 0, scale: 1.8, rotate: -20 }}
                  animate={open ? { opacity: 0.92, scale: 1, rotate: -6 } : undefined}
                  transition={{ duration: 0.35, delay: 1.9, ease: [0.5, 0, 0.75, 0] }}
                >
                  <Hanko className="h-20 w-20 text-3xl sm:h-24 sm:w-24 sm:text-4xl" />
                </motion.div>
              </div>
            </div>

            <svg aria-hidden className="block h-3 w-full sm:h-4">
              <rect width="100%" height="100%" fill="url(#d1-ichimatsu)" />
            </svg>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
