import type { Metadata } from "next";
import { shippori, yujiBoku, zenKaku } from "@/lib/fonts";
import { wedding } from "@/config/wedding";
import { Design1Experience } from "@/components/design-1/Design1Experience";
import "@/styles/design-1.css";

const [a, b] = wedding.partners;

export const metadata: Metadata = {
  title: `${a} & ${b} — 結 · Save the Date`,
};

export default function Design1Page() {
  return (
    <div className={`${shippori.variable} ${yujiBoku.variable} ${zenKaku.variable}`}>
      <Design1Experience />
    </div>
  );
}
