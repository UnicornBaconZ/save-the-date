import type { Metadata, Viewport } from "next";
import { bodoni, zenOldMincho, zenKaku } from "@/lib/fonts";
import { wedding } from "@/config/wedding";
import { Design3Experience } from "@/components/design-3/Design3Experience";
import "@/styles/design-3.css";

const [a, b] = wedding.partners;

export const metadata: Metadata = {
  title: `${a} & ${b} — Two Blades, One Oath`,
};

export const viewport: Viewport = { themeColor: "#f3ede1" };

export default function Design3Page() {
  return (
    <div className={`${bodoni.variable} ${zenOldMincho.variable} ${zenKaku.variable}`}>
      <Design3Experience />
    </div>
  );
}
