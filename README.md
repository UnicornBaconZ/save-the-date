# Tetiana & Zarin — Save the Date

Built with Next.js (App Router), TypeScript (strict), Tailwind CSS v4 and Motion for React.

The site has a single route, `/`, which serves **Chapter One — Remastered** (Design 7): a Demon Slayer–style manga chapter behind a press-and-hold breathing gate, on a wisteria colour spread. Every visit, including a refresh, starts at the top with the gate.

Six earlier design directions are kept in `src/components/design-1` … `design-6` (and in git history) but are no longer routed. To bring one back, add an `src/app/<name>/page.tsx` that renders its `Design*Experience`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Checks:

```bash
npm run typecheck
npm run lint
npm run build && npm start
```

## Fonts

All fonts are self-hosted in `src/fonts/`, so `npm run dev` and `npm run build` work offline and never wait on Google Fonts. Each file is a subset holding only the characters the site uses (full Latin plus every Japanese character in `src/`). `src/lib/fonts.ts` is generated.

After adding new Japanese text, refresh the subsets (this step needs internet):

```bash
npm run fonts
```

## Configuration

Everything shown on the site comes from [`src/config/wedding.ts`](src/config/wedding.ts):

- `partners`, `subtitle` and `detailsNote` set the copy.
- `date.month` / `date.day` are what the pages show ("September 25", and 九月二十五日 in Japanese). The year is never printed.
- `date.year` drives the countdown only. Set it to `null` to hide every countdown.
- `date.time` (optional, `"HH:MM"`) is the countdown target in the visitor's local time. It defaults to midnight.
- `details` holds label/value pairs (venue, city…) to reveal later. It is empty by default.
- `showDesignSwitcher` toggles the floating design switcher (off; the design routes are removed).

## Structure

```
src/
  app/                 the single route: / (Design 7)
  config/wedding.ts    central wedding data
  components/shared/   headless Countdown, design switcher, live preview
  components/design-1/ intro gate, hero, crow scroll, musubi knot, hanafuda countdown, haori strip, finale
  components/design-2/ procedural wisteria, garden art, petal canvas, hero and sections
  components/design-3/ ensō hero, scroll-driven blade draw & crossing, ink countdown, brush-band closing
  components/design-4/ manga cover, chapter panels (crow, draw, slash), next-chapter countdown, Taisho Secret
  components/design-5/ right-to-left book engine (Book.tsx) and its ten pages
  components/design-6/ shōjo art (sakura, sparkles, butterflies) and sections
  components/design-7/ manga crow, katana, sword scenes (draw + cut), cover, chapter and sections
  components/manga/    ink kit shared by designs 4–6: screentones, speed lines, crow, line-art katana
  styles/              per-design keyframes (prefixed d1- … d3-; manga.css is shared by designs 4–6)
```

All artwork is original and generated in code (SVG and canvas). It uses no external images and no anime screenshots.
All designs respect `prefers-reduced-motion`; visitors who prefer reduced motion skip the breathing gate.
