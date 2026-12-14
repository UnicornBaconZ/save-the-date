"use client";

import { MotionConfig } from "motion/react";
import { DesignSwitcher } from "@/components/shared/DesignSwitcher";
import { ShojoDefs } from "./Art";
import { BlossomCut, HeartbeatCountdown, Letter, MonologuePages, TitlePage } from "./Sections";

export function Design6Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-x-clip bg-sj-paper text-sj-ink">
        <ShojoDefs />
        <TitlePage />
        <MonologuePages />
        <BlossomCut />
        <HeartbeatCountdown />
        <Letter />
        <DesignSwitcher />
      </main>
    </MotionConfig>
  );
}
