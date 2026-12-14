import type { Metadata, Viewport } from "next";
import { anton, delaGothic, zenMaru } from "@/lib/fonts";
import { wedding } from "@/config/wedding";
import { Design4Experience } from "@/components/design-4/Design4Experience";
import "@/styles/manga.css";

const [a, b] = wedding.partners;

export const metadata: Metadata = {
  title: `${a} & ${b} — Chapter 1: Save the Date`,
};

export const viewport: Viewport = { themeColor: "#fbfaf6" };

export default function Design4Page() {
  return (
    <div className={`${anton.variable} ${delaGothic.variable} ${zenMaru.variable}`}>
      <Design4Experience />
    </div>
  );
}
