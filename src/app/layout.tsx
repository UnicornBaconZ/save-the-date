import type { Metadata, Viewport } from "next";
import { wedding, formatWeddingDate } from "@/config/wedding";
import "./globals.css";

const [a, b] = wedding.partners;

export const metadata: Metadata = {
  title: `${a} & ${b} — Save the Date`,
  description: `${a} & ${b} are getting married. Save the date: ${formatWeddingDate()}.`,
};

export const viewport: Viewport = {
  themeColor: "#09080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
