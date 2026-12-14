"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { wedding } from "@/config/wedding";
import { DesignSwitcher } from "@/components/shared/DesignSwitcher";
import { usePreviewMode } from "@/components/shared/usePreviewMode";
import { MangaDefs } from "@/components/manga/Art";
import { Book } from "./Book";
import { PAGE_LABELS, PAGES } from "./Pages";

/** The classic warning printed on the last page of translated manga. */
function StopPage({ onFlip }: { onFlip: () => void }) {
  return (
    <motion.div
      className="@container relative aspect-[0.7] w-[min(92vw,calc(74svh*0.7))] overflow-hidden bg-page text-manga-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ rotateY: -90, transition: { duration: 0.42, ease: [0.55, 0, 1, 0.45] } }}
      style={{ transformPerspective: 1800 }}
    >
      <div className="absolute inset-[6cqw] flex flex-col">
        <p className="font-[family-name:var(--font-rampart)] text-[24cqw] leading-none text-manga-red">STOP!</p>
        <p className="mt-[3cqw] font-[family-name:var(--font-bebas)] text-[8.5cqw] leading-[0.95]">This is the back of the book.</p>
        <p className="mt-[3cqw] font-[family-name:var(--font-mplus)] text-[3.8cqw] font-bold leading-relaxed">
          This save-the-date is printed in the original Japanese format: it reads from <span className="text-manga-red">right to left</span>.
          Start with the top-right panel and work your way across.
        </p>

        {/* Reading-order diagram */}
        <div className="mt-[5cqw] grid flex-1 grid-cols-2 grid-rows-[1fr_1fr] gap-[2cqw]">
          {[2, 1, 4, 3].map((n) => (
            <div key={n} className="relative grid place-items-center border-[0.7cqw] border-manga-ink">
              <span className="font-[family-name:var(--font-bebas)] text-[14cqw] leading-none">{n}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onFlip}
          className="mt-[5cqw] flex items-center justify-center gap-[2cqw] bg-manga-ink py-[3cqw] font-[family-name:var(--font-bebas)] text-[6cqw] tracking-[0.1em] text-white transition hover:bg-manga-red"
        >
          <RotateCcw className="h-[5cqw] w-[5cqw]" aria-hidden /> Flip the book over
        </button>
      </div>
    </motion.div>
  );
}

export function Design5Experience() {
  const preview = usePreviewMode();
  const [flipped, setFlipped] = useState(false);
  const showBook = flipped || preview;
  const [a, b] = wedding.partners;

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-desk px-3 py-16">
        <MangaDefs />
        {/* Desk lamp light */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_45%,rgba(255,236,205,0.16),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(90deg,#fff_0_1px,transparent_1px_7px)]" />

        <header className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-5 font-[family-name:var(--font-mplus)] text-[10px] font-bold uppercase tracking-[0.3em] text-white/45 sm:px-8 sm:text-[11px]">
          <span>
            {a} &amp; {b} · Save the Date
          </span>
          <span className="hidden sm:inline">右から左へ · Read right to left</span>
        </header>

        <AnimatePresence mode="wait">
          {showBook ? (
            <motion.div
              key="book"
              className="w-full"
              initial={preview ? false : { rotateY: 90 }}
              animate={{ rotateY: 0 }}
              transition={{ duration: 0.55, ease: [0, 0.55, 0.45, 1] }}
              style={{ transformPerspective: 1800 }}
            >
              <h1 className="sr-only">
                {a} &amp; {b} — Save the Date, {PAGE_LABELS.length} page manga volume
              </h1>
              <Book pages={PAGES} labels={PAGE_LABELS} />
              <p className="mt-4 text-center font-[family-name:var(--font-mplus)] text-[10px] font-bold tracking-[0.25em] text-white/35">
                TAP THE LEFT PAGE · SWIPE RIGHT · OR PRESS ←
              </p>
            </motion.div>
          ) : (
            <StopPage key="stop" onFlip={() => setFlipped(true)} />
          )}
        </AnimatePresence>
        <DesignSwitcher />
      </main>
    </MotionConfig>
  );
}
