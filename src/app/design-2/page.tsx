import type { Metadata } from "next";
import { cormorant, dmSans, italiana } from "@/lib/fonts";
import { wedding } from "@/config/wedding";
import { Design2Experience } from "@/components/design-2/Design2Experience";
import "@/styles/design-2.css";

const [a, b] = wedding.partners;

export const metadata: Metadata = {
  title: `${a} & ${b} — Under the Wisteria`,
};

export default function Design2Page() {
  return (
    <div className={`${cormorant.variable} ${dmSans.variable} ${italiana.variable}`}>
      <Design2Experience />
    </div>
  );
}
