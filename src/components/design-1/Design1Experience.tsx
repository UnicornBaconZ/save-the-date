"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "motion/react";
import { usePreviewMode } from "@/components/shared/usePreviewMode";
import { DesignSwitcher } from "@/components/shared/DesignSwitcher";
import { D1PatternDefs, GRAIN_URI } from "./patterns";
import { EmberField } from "./EmberField";
import { IntroGate } from "./IntroGate";
import { Hero } from "./Hero";
import { CrowScroll } from "./CrowScroll";
import { MusubiKnot } from "./MusubiKnot";
import { HanafudaCountdown } from "./HanafudaCountdown";
import { HaoriStrip } from "./HaoriStrip";
import { FinalSeal } from "./FinalSeal";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const mql = window.matchMedia(REDUCE_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

export function Design1Experience() {
  const preview = usePreviewMode();
  const reduce = useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false,
  );
  const [opened, setOpened] = useState(false);
  const onOpen = useCallback(() => setOpened(true), []);

  // The breathing gate is skipped for thumbnails and for reduced-motion visitors.
  const skipGate = preview || reduce;
  const revealed = opened || skipGate;

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-x-clip bg-sumi text-washi">
        <D1PatternDefs />
        {!skipGate && <IntroGate onOpen={onOpen} />}
        <EmberField />
        <Hero revealed={revealed} />
        <CrowScroll />
        <MusubiKnot />
        <HanafudaCountdown />
        <HaoriStrip />
        <FinalSeal />

        {/* Film grain & vignette */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-40 opacity-[0.07] mix-blend-overlay"
          style={{ backgroundImage: GRAIN_URI }}
        />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-40 shadow-[inset_0_0_180px_60px_rgba(0,0,0,0.75)]"
        />
        <DesignSwitcher />
      </main>
    </MotionConfig>
  );
}
