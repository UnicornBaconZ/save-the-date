"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { wedding, formatWeddingDate, formatWeddingDateJa } from "@/config/wedding";
import { useFinePointer } from "@/components/shared/useFinePointer";
import { KasumiBand, MOUNTAINS } from "./Landscape";
import { Katana } from "./Katana";

const EASE = [0.22, 1, 0.36, 1] as const;

function usePointerParallax(enabled: boolean) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, mx, my]);
  return { sx, sy };
}

function useDepth(sx: MotionValue<number>, sy: MotionValue<number>, depth: number) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth * 0.6);
  return { x, y };
}

function MaskedLine({
  children,
  delay,
  revealed,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  revealed: boolean;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ""}`}>
      <motion.span
        className="block"
        variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
        initial="hidden"
        animate={revealed ? "shown" : "hidden"}
        transition={{ duration: 1.2, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero({ revealed }: { revealed: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const { sx, sy } = usePointerParallax(fine && !reduce);
  const [a, b] = wedding.partners;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const moonY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const kanjiY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const moonP = useDepth(sx, sy, -10);
  const cloudP = useDepth(sx, sy, -22);
  const kanjiP = useDepth(sx, sy, 14);
  const farP = useDepth(sx, sy, -6);
  const nearP = useDepth(sx, sy, 8);

  const show = (delay: number, extra?: object) => ({
    initial: { opacity: 0, ...extra },
    animate: revealed ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined,
    transition: { duration: 1.6, ease: EASE, delay },
  });

  return (
    <section
      ref={ref}
      className="relative isolate h-[100svh] min-h-[640px] w-full overflow-hidden bg-sumi"
      aria-label="Save the date"
    >
      {/* Sky */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(120% 80% at 72% 18%, #2a1f22 0%, #120e10 45%, #09080a 75%), linear-gradient(#09080a, #160f10)",
        }}
      />

      {/* Moon */}
      <motion.div aria-hidden className="absolute -z-10" style={{ y: moonY, x: moonP.x, top: 0, left: 0, right: 0, bottom: 0 }}>
        <motion.div style={{ y: moonP.y }} className="absolute inset-0">
          <motion.div
            {...show(0.1, { scale: 1.08 })}
            className="d1-moon absolute aspect-square rounded-full"
            style={{
              background:
                "radial-gradient(circle at 38% 36%, #fbf4e6 0%, #ecdfc4 42%, #cdb994 78%, #a8946f 100%)",
              boxShadow:
                "0 0 80px 10px rgba(239,230,211,0.18), 0 0 240px 60px rgba(199,54,43,0.10), inset -30px -40px 80px rgba(80,60,40,0.35)",
            }}
          >
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full rounded-full opacity-40 mix-blend-multiply">
              <filter id="d1-moon-noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="3" />
                <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0 0.32  0 0 0 0.9 -0.25" />
              </filter>
              <circle cx="100" cy="100" r="100" filter="url(#d1-moon-noise)" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Kasumi bands crossing the moon */}
      <motion.div aria-hidden className="absolute inset-0 -z-10" style={{ x: cloudP.x, y: cloudP.y }}>
        <motion.div {...show(0.6, { x: -80 })} className="absolute left-[-12vw] top-[27svh] w-[92vw] md:left-[-6vw] md:top-[52svh] md:w-[50vw]">
          <div className="animate-[d1-drift_26s_ease-in-out_infinite_alternate]">
            <KasumiBand className="h-auto w-full opacity-90" />
          </div>
        </motion.div>
        <motion.div {...show(0.85, { x: 60 })} className="absolute left-[14vw] top-[21svh] hidden w-[28vw] md:block">
          <div className="animate-[d1-drift_32s_ease-in-out_infinite_alternate-reverse]">
            <KasumiBand className="h-auto w-full opacity-60" color="#c9a45c" line="#fff3d6" />
          </div>
        </motion.div>
      </motion.div>

      {/* Mountains */}
      <motion.div aria-hidden className="absolute inset-x-[-4%] bottom-0 -z-10 h-[62svh]" style={{ y: farY, x: farP.x }}>
        <motion.svg {...show(0.2, { y: 40 })} viewBox={MOUNTAINS.viewBox} preserveAspectRatio="xMidYMax slice" className="h-full w-full">
          <defs>
            <linearGradient id="d1-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4a4045" />
              <stop offset="1" stopColor="#141012" />
            </linearGradient>
            <linearGradient id="d1-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2d2629" />
              <stop offset="1" stopColor="#0e0b0c" />
            </linearGradient>
            <linearGradient id="d1-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c9b9a6" stopOpacity="0" />
              <stop offset="0.6" stopColor="#c9b9a6" stopOpacity="0.16" />
              <stop offset="1" stopColor="#c9b9a6" stopOpacity="0" />
            </linearGradient>
            <filter id="d1-soft"><feGaussianBlur stdDeviation="2.2" /></filter>
          </defs>
          <path d={MOUNTAINS.far} fill="url(#d1-far)" filter="url(#d1-soft)" opacity="0.85" />
          <rect x="0" y="330" width="1600" height="160" fill="url(#d1-mist)" />
          <path d={MOUNTAINS.mid} fill="url(#d1-mid)" />
          <rect x="0" y="430" width="1600" height="140" fill="url(#d1-mist)" />
        </motion.svg>
      </motion.div>
      <motion.div aria-hidden className="absolute inset-x-[-4%] bottom-0 -z-10 h-[62svh]" style={{ y: nearY, x: nearP.x }}>
        <motion.svg {...show(0.35, { y: 60 })} viewBox={MOUNTAINS.viewBox} preserveAspectRatio="xMidYMax slice" className="h-full w-full">
          <path d={MOUNTAINS.near} fill="#100d0e" />
          <path d={MOUNTAINS.nearTrees} fill="#100d0e" />
          <path d={MOUNTAINS.front} fill="#070607" />
          <path d={MOUNTAINS.frontTrees} fill="#070607" />
        </motion.svg>
      </motion.div>

      {/* Bottom fade into next section */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-sumi" />

      {/* Top credits bar */}
      <motion.header
        {...show(1.4)}
        className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pt-5 sm:px-10 sm:pt-8"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center bg-shu font-[family-name:var(--font-brush)] text-lg leading-none text-washi shadow-[0_0_20px_rgba(199,54,43,0.4)]">
            結
          </span>
          <span className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.45em] text-washi-dim">
            {a[0]} &amp; {b[0]}
          </span>
        </div>
        <span className="font-[family-name:var(--font-zen)] text-[10px] uppercase tracking-[0.45em] text-washi-dim">
          {formatWeddingDateJa()}
        </span>
      </motion.header>

      {/* Content grid */}
      <div className="relative mx-auto grid h-full max-w-[1500px] grid-cols-12 px-5 sm:px-10">
        {/* 結 — the Corps' 滅, rewritten */}
        <motion.div
          className="pointer-events-none col-span-12 row-start-1 flex items-start pt-[14svh] md:col-span-5 md:items-center md:pb-[12svh] md:pt-0"
          style={{ y: kanjiY, opacity: fadeOut }}
        >
          <motion.div style={{ x: kanjiP.x, y: kanjiP.y }} className="relative">
            <motion.span
              aria-hidden
              className="block select-none font-[family-name:var(--font-brush)] text-[min(56vw,38svh)] leading-[0.85] text-sumi [-webkit-text-stroke:1px_rgba(239,230,211,0.18)] [text-shadow:0_0_60px_rgba(239,230,211,0.12)] md:text-[clamp(9rem,min(62svh,38vw),34rem)]"
              initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.4 }}
              animate={revealed ? { clipPath: "inset(0 0 0% 0)", opacity: 1 } : undefined}
              transition={{ duration: 1.9, ease: [0.65, 0, 0.35, 1], delay: 0.25 }}
            >
              結
            </motion.span>
            <motion.span
              {...show(1.6)}
              className="absolute -right-6 top-2 font-[family-name:var(--font-shippori)] text-xs leading-[1.9] tracking-[0.3em] text-shu [writing-mode:vertical-rl] sm:-right-10 sm:text-sm"
            >
              滅にあらず、結なり
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Announcement */}
        <motion.div
          className="col-span-12 row-start-1 flex flex-col justify-end pb-[15svh] md:col-span-7 md:col-start-6 md:justify-center md:pb-0 md:pl-[4vw]"
          style={{ y: textY, opacity: fadeOut }}
        >
          <motion.p {...show(0.9, { x: -20 })} className="mb-5 flex items-center gap-4 font-[family-name:var(--font-zen)] text-[10px] font-medium uppercase tracking-[0.6em] text-shu sm:mb-7 sm:text-xs">
            <span className="h-px w-10 bg-shu sm:w-16" />
            Save the Date
          </motion.p>

          <h1 className="font-[family-name:var(--font-shippori)] font-extrabold leading-[0.92] tracking-[-0.02em] text-washi" style={{ fontSize: "clamp(3.6rem, 10.5vw, 9.5rem)" }}>
            <MaskedLine revealed={revealed} delay={0.75}>{a}</MaskedLine>
            <span className="sr-only"> and </span>
            <span aria-hidden className="relative my-[0.06em] block h-[0.5em]">
              <motion.span
                className="absolute left-[-0.1em] top-1/2 z-10 -translate-y-1/2 font-[family-name:var(--font-brush)] font-normal text-shu"
                style={{ fontSize: "0.62em" }}
                initial={{ opacity: 0, scale: 1.6, rotate: -18 }}
                animate={revealed ? { opacity: 1, scale: 1, rotate: -8 } : undefined}
                transition={{ duration: 0.9, ease: EASE, delay: 1.55 }}
              >
                &amp;
              </motion.span>
              <motion.span
                className="absolute left-[0.45em] top-1/2 block w-[min(80vw,7.2em)] -translate-y-1/2 -rotate-[4deg]"
                initial={{ opacity: 0, x: "-30%" }}
                animate={revealed ? { opacity: 1, x: "0%" } : undefined}
                transition={{ duration: 1.3, ease: EASE, delay: 1.25 }}
              >
                <Katana className="h-auto w-full drop-shadow-[0_6px_20px_rgba(0,0,0,0.8)]" active={revealed} />
              </motion.span>
            </span>
            <MaskedLine revealed={revealed} delay={0.95} className="pl-[1.1em]">
              {b}
            </MaskedLine>
          </h1>

          <motion.div {...show(1.8, { y: 16 })} className="mt-7 flex flex-wrap items-end gap-x-5 gap-y-3 sm:mt-10 sm:gap-7">
            <p className="whitespace-nowrap font-[family-name:var(--font-shippori)] text-[1.7rem] font-medium leading-none text-washi sm:text-[2.6rem]">
              {formatWeddingDate()}
            </p>
            <span className="mb-1 hidden h-8 w-px bg-washi/25 sm:block sm:h-11" />
            <p className="max-w-[16rem] font-[family-name:var(--font-shippori)] text-sm leading-snug text-washi-dim sm:text-base">
              Two souls, tied by one red thread.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        {...show(2.4)}
        aria-hidden
        className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-8"
      >
        <span className="font-[family-name:var(--font-zen)] text-[9px] uppercase tracking-[0.5em] text-washi-dim">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-washi/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[d1-cue_2.4s_ease-in-out_infinite] bg-shu" />
        </span>
      </motion.div>
    </section>
  );
}
