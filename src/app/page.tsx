import type { Metadata, Viewport } from "next";
import { anton, delaGothic, zenMaru, shippori, yujiBoku, zenKaku } from "@/lib/fonts";
import { wedding } from "@/config/wedding";
import { Design7Experience } from "@/components/design-7/Design7Experience";
import "@/styles/manga.css";
import "@/styles/design-7.css";

const [a, b] = wedding.partners;

// The chosen design is the home page; every design stays reviewable at /designs.
export const metadata: Metadata = {
  title: `${a} & ${b} — Save the Date`,
};

export const viewport: Viewport = { themeColor: "#fbfaf6" };

export default function HomePage() {
  return (
    <div
      className={`${anton.variable} ${delaGothic.variable} ${zenMaru.variable} ${shippori.variable} ${yujiBoku.variable} ${zenKaku.variable}`}
    >
      <Design7Experience />
    </div>
  );
}
