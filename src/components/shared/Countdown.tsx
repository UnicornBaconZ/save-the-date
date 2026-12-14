"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getWeddingTarget } from "@/config/wedding";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export type CountdownState =
  | { status: "pending" } // not yet mounted (SSR) — render nothing to avoid a wrong flash
  | { status: "unconfigured" }
  | { status: "counting"; parts: CountdownParts }
  | { status: "arrived" };

function diff(target: Date, now: number): CountdownParts | null {
  const ms = target.getTime() - now;
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export function useCountdown(): CountdownState {
  const [state, setState] = useState<CountdownState>({ status: "pending" });

  useEffect(() => {
    const target = getWeddingTarget();
    if (!target) {
      setState({ status: "unconfigured" });
      return;
    }
    const tick = () => {
      const parts = diff(target, Date.now());
      setState(parts ? { status: "counting", parts } : { status: "arrived" });
      return parts !== null;
    };
    if (!tick()) return;
    const id = window.setInterval(() => {
      if (!tick()) window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return state;
}

export const COUNTDOWN_UNITS = [
  { key: "days", label: "Days", kanji: "日" },
  { key: "hours", label: "Hours", kanji: "時" },
  { key: "minutes", label: "Minutes", kanji: "分" },
  { key: "seconds", label: "Seconds", kanji: "秒" },
] as const satisfies readonly { key: keyof CountdownParts; label: string; kanji: string }[];

interface CountdownProps {
  /** Design-specific rendering of the live values. */
  children: (parts: CountdownParts) => ReactNode;
  /** Optional rendering once the day has arrived. Omit to hide. */
  arrived?: ReactNode;
}

/**
 * Headless countdown: each design supplies its own visuals. Renders nothing
 * when the wedding year is not configured, so no incorrect countdown appears.
 */
export function Countdown({ children, arrived = null }: CountdownProps) {
  const state = useCountdown();
  if (state.status === "counting") return <>{children(state.parts)}</>;
  if (state.status === "arrived") return <>{arrived}</>;
  return null;
}

export const pad = (n: number, len = 2) => String(n).padStart(len, "0");
