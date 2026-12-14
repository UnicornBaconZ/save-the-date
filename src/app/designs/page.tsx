import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { wedding, formatWeddingDate } from "@/config/wedding";
import { LivePreview } from "@/components/shared/LivePreview";
import { cormorant, dmSans } from "@/lib/fonts";

const DESIGNS = [
  {
    href: "/design-1",
    number: "01",
    title: "Demon Slayer: Creative Vision",
    kanji: "結",
    blurb:
      "A cinematic ink-and-steel opening: breathe to draw the blade, the Corps' 滅 rewritten as 結 — to bind. Kasugai-crow mission scroll, a water-and-flame awaji knot tied as you scroll, and a hanafuda countdown.",
    accent: "#c7362b",
  },
  {
    href: "/design-2",
    number: "02",
    title: "Wisteria Garden",
    kanji: "藤",
    blurb:
      "A secret garden at twilight: thousands of procedurally grown wisteria florets swaying in layered depth, moonbeams, stone lanterns and falling petals — with the countdown held inside a round moon-gate window.",
    accent: "#9b72cf",
  },
  {
    href: "/design-3",
    number: "03",
    title: "Two Blades",
    kanji: "刃",
    blurb:
      "Sumi-e on washi: a single-breath ensō, then a scroll-driven sequence that draws a katana from its saya. Its steel floods blue as a Nichirin blade takes its wielder's colour, a second blooms crimson, and the two cross into an oath over the date.",
    accent: "#2f7fc4",
  },
  {
    href: "/design-4",
    number: "04",
    title: "Chapter One",
    kanji: "斬",
    blurb:
      "The announcement as a manga chapter: a volume-one cover, screentone and speed lines, a crow with urgent news, a blade drawn with a チャキッ — then a full-page 斬 slash that cuts the panel in two to reveal the date. Ends with a next-chapter countdown and a Taisho Secret.",
    accent: "#d7261e",
  },
  {
    href: "/design-5",
    number: "05",
    title: "Tankōbon",
    kanji: "巻",
    blurb:
      "A real manga volume to flip through, right to left with 3D page turns. It opens on the classic “STOP! This is the back of the book” page, then the cover and obi band, a contents page, the crow, a sword drawn with a チャキッ and a double-page 斬 spread that cuts open to the date. Ends with a next-volume countdown and the authors' afterword.",
    accent: "#d7261e",
  },
  {
    href: "/design-6",
    number: "06",
    title: "Shōjo Romance",
    kanji: "恋",
    blurb:
      "The soft side of manga: pastel wisteria and sakura line art, sparkles, bubbles of light and fluttering butterflies. Inner-monologue panels lead to a katana cut that bursts into petals, a countdown that beats like a heart (ドキッ), and a handwritten letter signed “fin.”",
    accent: "#e48aa6",
  },
  {
    href: "/design-7",
    number: "07",
    title: "Chapter One — Remastered",
    kanji: "鴉",
    blurb:
      "Design 04 redrawn and re-timed: a proper manga crow (glossy black, crested, flapping in two drawings), a cover sword that swings through the moon with arc speed-lines, an iaido draw (チャキッ… シャキーン), and a 斬 strike with a time-freeze crack before the page slides apart — with a replay button.",
    accent: "#d7261e",
  },
] as const;

export default function SelectionPage() {
  const [a, b] = wedding.partners;
  return (
    <main className={`${cormorant.variable} ${dmSans.variable} min-h-screen bg-[#0c0b0d] px-5 py-12 text-[#ece6dc] sm:px-10 sm:py-16`}>
      <header className="mx-auto flex max-w-7xl flex-col gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-[family-name:var(--font-dmsans)] text-[11px] uppercase tracking-[0.45em] text-white/45">
            Save the Date · Design review
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-cormorant)] text-5xl font-light italic leading-none sm:text-7xl">
            {a} <span className="text-[#d8be88]">&amp;</span> {b}
          </h1>
        </div>
        <p className="max-w-xs font-[family-name:var(--font-dmsans)] text-sm font-light leading-relaxed text-white/55">
          Seven directions for {formatWeddingDate()}. Previews are live — open either one full-screen, and use the
          switcher in the corner to jump between them.
        </p>
      </header>

      <div className="mx-auto mt-12 grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-10">
        {DESIGNS.map((d) => (
          <article key={d.href} className="group">
            <Link href={d.href} className="block outline-none" aria-label={`Open design ${d.number}: ${d.title}`}>
              <div className="relative overflow-hidden ring-1 ring-white/10 transition duration-500 group-hover:ring-white/30">
                <LivePreview src={d.href} title={d.title} />
                <span
                  aria-hidden
                  className="absolute right-4 top-3 font-[family-name:var(--font-cormorant)] text-5xl text-white/80 mix-blend-difference"
                >
                  {d.kanji}
                </span>
              </div>
            </Link>
            <div className="mt-6 flex items-start justify-between gap-6">
              <div>
                <p className="font-[family-name:var(--font-dmsans)] text-[11px] tracking-[0.4em]" style={{ color: d.accent }}>
                  DESIGN {d.number}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-cormorant)] text-3xl font-normal sm:text-4xl">{d.title}</h2>
                <p className="mt-3 max-w-xl font-[family-name:var(--font-dmsans)] text-sm font-light leading-relaxed text-white/55">
                  {d.blurb}
                </p>
              </div>
              <Link
                href={d.href}
                className="mt-6 flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-[family-name:var(--font-dmsans)] text-xs uppercase tracking-[0.25em] transition hover:border-white hover:bg-white hover:text-black"
              >
                Open <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
