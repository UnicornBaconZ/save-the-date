import type { Metadata, Viewport } from "next";
import { klee, playfair } from "@/lib/fonts";
import { wedding } from "@/config/wedding";
import { Design6Experience } from "@/components/design-6/Design6Experience";
import "@/styles/manga.css";

const [a, b] = wedding.partners;

export const metadata: Metadata = {
  title: `${a} & ${b} — A Promise Beneath the Moon`,
};

export const viewport: Viewport = { themeColor: "#fdf8f6" };

export default function Design6Page() {
  return (
    <div className={`${playfair.variable} ${klee.variable}`}>
      <Design6Experience />
    </div>
  );
}
