"use client";

import { MotionConfig } from "motion/react";
import { DesignSwitcher } from "@/components/shared/DesignSwitcher";
import { InkDefs, WashiBackdrop } from "./InkDefs";
import { Hero } from "./Hero";
import { BladeDraw } from "./BladeDraw";
import { Closing, InkCountdown } from "./Sections";

export function Design3Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative isolate min-h-screen overflow-x-clip text-ink">
        <InkDefs />
        <WashiBackdrop />
        <Hero />
        <BladeDraw />
        <InkCountdown />
        <Closing />
        <DesignSwitcher />
      </main>
    </MotionConfig>
  );
}
