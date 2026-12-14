"use client";

import { MotionConfig } from "motion/react";
import { DesignSwitcher } from "@/components/shared/DesignSwitcher";
import { Hero } from "./Hero";
import { PetalField } from "./PetalField";
import { Beneath, Closing, MoonGate } from "./Sections";

export function Design2Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-x-clip bg-plum text-ivory">
        <Hero />
        <Beneath />
        <MoonGate />
        <Closing />
        <PetalField />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-40 shadow-[inset_0_0_200px_40px_rgba(16,8,22,0.7)]"
        />
        <DesignSwitcher />
      </main>
    </MotionConfig>
  );
}
