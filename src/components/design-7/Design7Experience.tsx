"use client";

import { MotionConfig } from "motion/react";
import { DesignSwitcher } from "@/components/shared/DesignSwitcher";
import { MangaDefs } from "@/components/manga/Art";
import { Cover } from "./Cover";
import { Chapter } from "./Chapter";
import { NextChapter, TaishoSecret } from "./Sections";
import { WisteriaBackdrop } from "./WisteriaBackdrop";

export function Design7Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative isolate min-h-screen overflow-x-clip text-manga-ink">
        <MangaDefs />
        <WisteriaBackdrop />
        <Cover />
        <Chapter />
        <NextChapter />
        <TaishoSecret />
        <DesignSwitcher />
      </main>
    </MotionConfig>
  );
}
