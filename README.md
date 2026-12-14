# Tetiana & Zarin — Save the Date

Seven independent design directions, built with Next.js (App Router), TypeScript (strict), Tailwind CSS v4 and Motion for React.

| Route | Design |
| --- | --- |
| `/` | **The site** — currently Design 7 (Chapter One — Remastered) |
| `/designs` | Design review: live previews of all seven designs |
| `/design-1` | **結 · Demon Slayer: Creative Vision**: ink, steel and ember |
| `/design-2` | **Wisteria Garden**: a moonlit garden at twilight |
| `/design-3` | **Two Blades**: sumi-e on washi; scroll to draw, colour and cross two Nichirin blades |
| `/design-4` | **Chapter One**: a manga chapter with a volume cover, panels and a 斬 slash reveal |
| `/design-5` | **Tankōbon**: a flippable right-to-left manga volume with 3D page turns |
| `/design-6` | **Shōjo Romance**: pastel shōjo chapter with a petal-burst cut and a heartbeat countdown |
| `/design-7` | **Chapter One — Remastered**: Design 4 with a manga crow and reworked sword swing, draw and cut |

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
- `showDesignSwitcher` toggles the floating 1 / 2 switcher used during review.

## Structure

```
src/
  app/                 routes (/, /design-1, /design-2)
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
All designs respect `prefers-reduced-motion`. Add `?preview=1` to a design URL to skip the intros (Design 1's breathing gate, Design 5's STOP page).
