"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "motion/react";
import { usePreviewMode } from "@/components/shared/usePreviewMode";
import { MangaDefs } from "@/components/manga/Art";
import { BreathGate } from "./BreathGate";
import { Cover } from "./Cover";
import { Chapter } from "./Chapter";
import { NextChapter, TaishoSecret } from "./Sections";
import { WisteriaBackdrop } from "./WisteriaBackdrop";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const mql = window.matchMedia(REDUCE_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

/**
 * Every load starts at the top behind the breathing gate. Browsers normally
 * restore the old scroll position on refresh, so that is switched off.
 */
function useStartAtTop() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);
}

export function Design7Experience() {
  const preview = usePreviewMode();
  const reduce = useSyncExternalStore(subscribeReduce, () => window.matchMedia(REDUCE_QUERY).matches, () => false);
  const [opened, setOpened] = useState(false);
  const onOpen = useCallback(() => setOpened(true), []);
  useStartAtTop();

  // The breathing gate is skipped for reduced-motion visitors.
  const skipGate = preview || reduce;
  const revealed = opened || skipGate;

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative isolate min-h-screen overflow-x-clip text-manga-ink">
        <MangaDefs />
        <WisteriaBackdrop />
        {!skipGate && <BreathGate onOpen={onOpen} />}
        {/*
         * While the gate is up the pages are clipped away: their in-view
         * animations wait (an observed element inside a fully clipped parent
         * never counts as visible) and play as the gate opens.
         */}
        <div style={revealed ? undefined : { clipPath: "inset(0 0 100% 0)" }}>
          {/* The cover's entrance is timed from mount, so it also waits. */}
          {revealed ? <Cover /> : <div aria-hidden className="h-[100svh] min-h-[640px]" />}
          <Chapter />
          <NextChapter />
          <TaishoSecret />
        </div>
      </main>
    </MotionConfig>
  );
}
