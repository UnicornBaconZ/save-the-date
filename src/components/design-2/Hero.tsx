"use client";

import { useMemo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { wedding, formatWeddingDate } from "@/config/wedding";
import { useFinePointer } from "@/components/shared/useFinePointer";
import { layoutRacemes } from "./wisteria";
import { WisteriaLayer } from "./WisteriaLayer";
import { Canopy, GardenBackdrop, StoneLantern } from "./Garden";
import { useParallax, usePointer, useWide } from "./useGardenMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

function fade(delay: number, y = 24) {
  return {
    initial: { opacity: 0, y, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 2, ease: EASE, delay },
  };
}

function GoldRule({ className }: { className?: string }) {
  return (
    <span aria-hidden className={`flex items-center gap-2 ${className ?? ""}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70" />
      <span className="h-1.5 w-1.5 rotate-45 border border-gold/80" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70" />
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const wide = useWide();
  const { sx, sy } = usePointer(fine && !reduce);
  const [a, b] = wedding.partners;

  const layers = useMemo(
    () =>
      wide
        ? {
            back: layoutRacemes(1, 24, { minH: 20, maxH: 40, top: [-6, -1] }),
            mid: layoutRacemes(2, 15, { minH: 34, maxH: 70, clearCenter: 0.62, top: [-8, -2] }),
            front: [
              ...layoutRacemes(3, 2, { minH: 80, maxH: 96, top: [-10, -6] }).map((h, i) => ({ ...h, left: i ? 9 : -1 })),
              ...layoutRacemes(4, 2, { minH: 78, maxH: 92, top: [-10, -6] }).map((h, i) => ({ ...h, left: i ? 101 : 91 })),
            ],
          }
        : {
            back: layoutRacemes(11, 12, { minH: 14, maxH: 26, top: [-4, 0] }),
            mid: layoutRacemes(12, 8, { minH: 20, maxH: 40, clearCenter: 0.55, top: [-5, -1] }),
            front: [
              ...layoutRacemes(13, 1, { minH: 52, maxH: 58, top: [-6, -4] }).map((h) => ({ ...h, left: -4 })),
              ...layoutRacemes(14, 1, { minH: 46, maxH: 54, top: [-6, -4] }).map((h) => ({ ...h, left: 104 })),
            ],
          },
    [wide],
  );

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const backY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const pMoon = useParallax(sx, sy, -6);
  const pBack = useParallax(sx, sy, -10);
  const pMid = useParallax(sx, sy, -20);
  const pFront = useParallax(sx, sy, -42);
  const pText = useParallax(sx, sy, 6);

  return (
    <section ref={ref} className="relative isolate h-[100svh] min-h-[680px] w-full overflow-hidden" aria-label="Save the date">
      {/* Twilight sky */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-30"
        style={{
          y: skyY,
          background:
            "linear-gradient(180deg, #140b1c 0%, #24162f 22%, #3b2553 44%, #5b3e7e 62%, #8a6aa6 76%, #b897c0 84%, #4b306a 94%)",
        }}
      />

      {/* Moon & halo */}
      <motion.div aria-hidden className="absolute inset-0 -z-20" style={{ x: pMoon.x, y: pMoon.y }}>
        <motion.div style={{ y: skyY }} className="absolute inset-0">
          <div className="absolute left-1/2 top-[13%] h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(233,221,245,0.38)_0%,rgba(155,114,207,0.14)_30%,transparent_62%)]" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 3, ease: EASE }}
            className="absolute left-1/2 top-[14%] aspect-square w-[46vw] -translate-x-1/2 -translate-y-1/2 rounded-full md:w-[min(26vw,340px)]"
            style={{
              background: "radial-gradient(circle at 42% 40%, #fffdf8 0%, #fff4e2 40%, #efdfe8 72%, #d6c0dc 100%)",
              boxShadow: "0 0 60px 20px rgba(255,249,240,0.35), 0 0 180px 80px rgba(200,162,200,0.25)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Moonbeams */}
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden mix-blend-screen">
        {[-28, -14, -3, 9, 22].map((deg, i) => (
          <div
            key={deg}
            className="absolute left-1/2 top-[8%] h-[120%] origin-top blur-2xl"
            style={{
              width: `${6 + (i % 2) * 5}vw`,
              transform: `translateX(-50%) rotate(${deg}deg)`,
              background: "linear-gradient(180deg, rgba(255,249,240,0.22), rgba(200,162,200,0.06) 55%, transparent)",
              animation: `d2-beam ${7 + i * 1.3}s ease-in-out ${-i * 1.7}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Distant garden */}
      <motion.div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[58%]" style={{ y: backY }}>
        <GardenBackdrop className="h-full w-full" />
      </motion.div>

      {/* Stone lanterns */}
      <motion.div aria-hidden className="absolute inset-0 -z-10" style={{ x: pBack.x }}>
        <div className="absolute bottom-[6%] left-[4%] h-[22%] md:left-[9%] md:h-[27%]">
          <div className="absolute left-1/2 top-[38%] h-[90%] w-[220%] -translate-x-1/2 -translate-y-1/2 animate-[d2-glow_5s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(216,190,136,0.38),transparent_60%)]" />
          <StoneLantern className="relative h-full w-auto" />
        </div>
        <div className="absolute bottom-[9%] right-[5%] h-[16%] md:right-[12%] md:h-[20%]">
          <div className="absolute left-1/2 top-[38%] h-[90%] w-[220%] -translate-x-1/2 -translate-y-1/2 animate-[d2-glow_6s_ease-in-out_-2s_infinite] rounded-full bg-[radial-gradient(circle,rgba(216,190,136,0.32),transparent_60%)]" />
          <StoneLantern className="relative h-full w-auto" />
        </div>
      </motion.div>

      {/* Ground mist */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[38%] overflow-hidden">
        <div className="absolute -left-1/4 bottom-[8%] h-[60%] w-[80%] animate-[d2-mist_38s_ease-in-out_infinite_alternate] rounded-full bg-lilac/10 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-[70%] w-[90%] animate-[d2-mist_46s_ease-in-out_-12s_infinite_alternate-reverse] rounded-full bg-lavender/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-plum" />
      </div>

      {/* Back wisteria + canopy */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: pBack.x, y: backY }}>
        <WisteriaLayer items={layers.back} kind="soft" className="opacity-60" delay={0.2} />
      </motion.div>
      <motion.div aria-hidden className="absolute inset-x-[-3%] top-0 h-[24%] md:h-[30%]" style={{ x: pMid.x }}>
        <Canopy className="h-full w-full" />
      </motion.div>

      {/* Mid wisteria */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: pMid.x, y: midY }}>
        <WisteriaLayer items={layers.mid} kind="sharp" delay={0.5} />
      </motion.div>

      {/* Announcement */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center px-5 pt-[10svh] md:pt-[14svh]"
        style={{ y: textY, opacity: textFade }}
      >
        <motion.div className="relative w-full max-w-[880px] text-center" style={{ x: pText.x, y: pText.y }}>
          <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[150%] w-[130%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(22,13,30,0.72),rgba(22,13,30,0.35)_60%,transparent)]" />

          <motion.p {...fade(1.2, 10)} className="mx-auto flex max-w-[22rem] items-center gap-4 font-[family-name:var(--font-italiana)] text-[11px] uppercase tracking-[0.6em] text-gold sm:text-sm">
            <GoldRule className="flex-1" />
            <span className="shrink-0 pl-[0.6em]">Save the Date</span>
            <GoldRule className="flex-1" />
          </motion.p>

          <h1 className="relative mt-6 font-[family-name:var(--font-cormorant)] font-light italic leading-[0.86] text-ivory sm:mt-8 [text-shadow:0_0_40px_rgba(155,114,207,0.55),0_2px_24px_rgba(22,13,30,0.8)]">
            <motion.span {...fade(1.6, 30)} className="block pr-[18%] text-[clamp(4.2rem,15vw,9.5rem)] sm:pr-[24%]">
              {a}
            </motion.span>
            <motion.span
              aria-hidden
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2.6, ease: EASE, delay: 2 }}
              className="pointer-events-none absolute left-1/2 top-1/2 -z-[1] -translate-x-1/2 -translate-y-[46%] font-normal text-[clamp(9rem,34vw,20rem)] text-gold/45 [text-shadow:0_0_60px_rgba(216,190,136,0.35)]"
            >
              &amp;
            </motion.span>
            <span className="sr-only"> and </span>
            <motion.span {...fade(2.1, 30)} className="block pl-[22%] text-[clamp(4.2rem,15vw,9.5rem)] sm:pl-[30%]">
              {b}
            </motion.span>
          </h1>

          <motion.div {...fade(2.7, 16)} className="mt-8 flex flex-col items-center gap-4 sm:mt-10">
            <p className="flex items-center gap-4 font-[family-name:var(--font-dmsans)] text-sm font-light uppercase tracking-[0.5em] text-lilac sm:text-base">
              <span aria-hidden className="h-1 w-1 rotate-45 bg-gold" />
              <span className="pl-[0.5em]">{formatWeddingDate()}</span>
              <span aria-hidden className="h-1 w-1 rotate-45 bg-gold" />
            </p>
            <p className="max-w-sm font-[family-name:var(--font-cormorant)] text-xl italic text-lavender sm:text-2xl">
              {wedding.subtitle}
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Foreground: blurred near racemes for depth of field */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: pFront.x, y: frontY }}>
        <WisteriaLayer items={layers.front} kind="dof" delay={0.9} />
      </motion.div>

      {/* Scroll cue */}
      <motion.div {...fade(3.4, 0)} aria-hidden className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="font-[family-name:var(--font-dmsans)] text-[9px] uppercase tracking-[0.5em] text-lilac/70">Enter the garden</span>
        <span className="h-10 w-px animate-[d2-cue_3s_ease-in-out_infinite] bg-gradient-to-b from-gold/80 to-transparent" />
      </motion.div>
    </section>
  );
}
