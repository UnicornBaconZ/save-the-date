/**
 * Central wedding configuration.
 *
 * Everything the designs display comes from here. The UI never prints the
 * year — it is only used to drive the countdown. Set `year` to `null` while
 * it is unconfirmed and the countdown hides itself gracefully.
 */

export interface WeddingDate {
  /** 1–12 */
  month: number;
  /** 1–31 */
  day: number;
  /** Used only for the countdown; never rendered. `null` hides the countdown. */
  year: number | null;
  /** Local start time of the celebration ("HH:MM", 24h). Defaults to midnight. */
  time?: string;
}

export interface WeddingConfig {
  partners: readonly [string, string];
  date: WeddingDate;
  subtitle: string;
  /** Shown in the "more details" section. Never invent venue / RSVP here. */
  detailsNote: string;
  /** Optional extra facts to reveal later (venue, city…). Empty = hidden. */
  details: readonly { label: string; value: string }[];
  /** Shows the floating design switcher on the design pages (dev review). */
  showDesignSwitcher: boolean;
}

export const wedding: WeddingConfig = {
  partners: ["Tetiana", "Zarin"],
  date: {
    month: 9,
    day: 25,
    year: 2027,
  },
  subtitle: "Under the wisteria, our forever begins.",
  detailsNote: "More details coming soon.",
  details: [],
  showDesignSwitcher: false,
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** "September 25" — intentionally year-less. */
export function formatWeddingDate(date: WeddingDate = wedding.date): string {
  return `${MONTHS[date.month - 1] ?? ""} ${date.day}`;
}

const KANJI_DIGITS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

/** 1–31 as kanji numerals: 9 → 九, 25 → 二十五, 30 → 三十. */
function kanjiNumber(n: number): string {
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return (tens > 1 ? KANJI_DIGITS[tens] : "") + (tens > 0 ? "十" : "") + KANJI_DIGITS[ones];
}

/** "九月二十五日" — the date in Japanese, also year-less. */
export function formatWeddingDateJa(date: WeddingDate = wedding.date): string {
  return `${kanjiNumber(date.month)}月${kanjiNumber(date.day)}日`;
}

export function monthName(date: WeddingDate = wedding.date): string {
  return MONTHS[date.month - 1] ?? "";
}

/** Countdown target, or `null` when the year is not configured / invalid. */
export function getWeddingTarget(date: WeddingDate = wedding.date): Date | null {
  if (date.year === null) return null;
  const [h = 0, m = 0] = (date.time ?? "00:00").split(":").map(Number);
  const target = new Date(date.year, date.month - 1, date.day, h, m, 0, 0);
  if (Number.isNaN(target.getTime()) || target.getMonth() !== date.month - 1) {
    return null;
  }
  return target;
}
