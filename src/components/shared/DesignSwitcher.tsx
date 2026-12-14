"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { wedding } from "@/config/wedding";
import { usePreviewMode } from "./usePreviewMode";

const ROUTES = [
  { href: "/design-1", label: "1", title: "Demon Slayer: Creative Vision" },
  { href: "/design-2", label: "2", title: "Wisteria Garden" },
  { href: "/design-3", label: "3", title: "Two Blades" },
  { href: "/design-4", label: "4", title: "Chapter One" },
  { href: "/design-5", label: "5", title: "Tankōbon" },
  { href: "/design-6", label: "6", title: "Shōjo Romance" },
  { href: "/design-7", label: "7", title: "Chapter One — Remastered" },
] as const;

/** Floating review control — development comparison only (toggle in config). */
export function DesignSwitcher() {
  const pathname = usePathname();
  const preview = usePreviewMode();
  if (!wedding.showDesignSwitcher || preview) return null;

  return (
    <nav
      aria-label="Design switcher"
      className="fixed bottom-4 left-4 z-[100] flex items-center gap-1 rounded-full border border-white/15 bg-black/55 p-1 text-[11px] tracking-[0.2em] text-white/80 shadow-lg backdrop-blur-md"
      style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}
    >
      <Link
        href="/designs"
        title="All designs"
        className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10"
      >
        <LayoutGrid size={14} aria-hidden />
        <span className="sr-only">All designs</span>
      </Link>
      {ROUTES.map((r) => {
        // The home page shows Design 7.
        const active = pathname === r.href || (pathname === "/" && r.href === "/design-7");
        return (
          <Link
            key={r.href}
            href={r.href}
            title={r.title}
            aria-current={active ? "page" : undefined}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
              active ? "bg-white text-black" : "hover:bg-white/10"
            }`}
          >
            {r.label}
          </Link>
        );
      })}
    </nav>
  );
}
