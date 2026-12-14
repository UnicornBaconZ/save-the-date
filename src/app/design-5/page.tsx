import type { Metadata, Viewport } from "next";
import { bebas, mplusRounded, rampart } from "@/lib/fonts";
import { wedding } from "@/config/wedding";
import { Design5Experience } from "@/components/design-5/Design5Experience";
import "@/styles/manga.css";
import "@/styles/design-5.css";

const [a, b] = wedding.partners;

export const metadata: Metadata = {
  title: `${a} & ${b} — Vol. 01: The Promise of Two`,
};

export const viewport: Viewport = { themeColor: "#17181c" };

export default function Design5Page() {
  return (
    <div className={`${bebas.variable} ${rampart.variable} ${mplusRounded.variable}`}>
      <Design5Experience />
    </div>
  );
}
