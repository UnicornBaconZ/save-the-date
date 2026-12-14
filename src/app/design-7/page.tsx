import type { Metadata, Viewport } from "next";
import { anton, delaGothic, zenMaru } from "@/lib/fonts";
import { wedding } from "@/config/wedding";
import { Design7Experience } from "@/components/design-7/Design7Experience";
import "@/styles/manga.css";
import "@/styles/design-7.css";

const [a, b] = wedding.partners;

export const metadata: Metadata = {
  title: `${a} & ${b} — Chapter 1: Save the Date (Remastered)`,
};

export const viewport: Viewport = { themeColor: "#fbfaf6" };

export default function Design7Page() {
  return (
    <div className={`${anton.variable} ${delaGothic.variable} ${zenMaru.variable}`}>
      <Design7Experience />
    </div>
  );
}
