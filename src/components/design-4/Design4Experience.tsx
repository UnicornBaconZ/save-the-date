"use client";

import { MotionConfig } from "motion/react";
import { DesignSwitcher } from "@/components/shared/DesignSwitcher";
import { MangaDefs } from "@/components/manga/Art";
import { Cover } from "./Cover";
import { Chapter } from "./Chapter";
import { NextChapter, TaishoSecret } from "./Sections";

export function Design4Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-x-clip bg-manga-paper text-manga-ink">
        <MangaDefs />
        <Cover />
        <Chapter />
        <NextChapter />
        <TaishoSecret />
        <DesignSwitcher />
      </main>
    </MotionConfig>
  );
}
