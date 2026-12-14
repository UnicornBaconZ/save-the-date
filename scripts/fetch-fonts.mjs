#!/usr/bin/env node
/*
 * Self-hosts the site's fonts so `next dev` / `next build` never reach out to
 * Google Fonts (the Japanese families otherwise pull ~2,700 files at startup).
 *
 * For every family it asks Google Fonts for a subset containing only the
 * characters the site uses (all Latin, plus every non-ASCII character found
 * in src/), saves one .woff2 per weight/style into src/fonts/, and generates
 * src/lib/fonts.ts with next/font/local.
 *
 * Re-run after adding new Japanese text:  npm run fonts
 */

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "src");
const OUT = join(SRC, "fonts");
const FONTS_TS = join(SRC, "lib", "fonts.ts");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

/** export name, Google family, weights, italics?, CSS variable, CJK?, serif? */
const FONTS = [
  ["Design 1 · Ink & Steel"],
  { name: "shippori", family: "Shippori Mincho", weights: [400, 500, 700, 800], variable: "--font-shippori", cjk: true, serif: true },
  { name: "yujiBoku", family: "Yuji Boku", weights: [400], variable: "--font-brush", cjk: true, serif: true },
  { name: "zenKaku", family: "Zen Kaku Gothic New", weights: [400, 500, 700], variable: "--font-zen", cjk: true },
  ["Design 2 · Wisteria Garden"],
  { name: "cormorant", family: "Cormorant Garamond", weights: [300, 400, 500, 600], italic: true, variable: "--font-cormorant", serif: true },
  { name: "dmSans", family: "DM Sans", weights: [300, 400, 500], variable: "--font-dmsans" },
  { name: "italiana", family: "Italiana", weights: [400], variable: "--font-italiana", serif: true },
  ["Design 3 · Two Blades (sumi-e on washi)"],
  { name: "bodoni", family: "Bodoni Moda", weights: [400, 500, 600], italic: true, variable: "--font-bodoni", serif: true },
  { name: "zenOldMincho", family: "Zen Old Mincho", weights: [400, 700, 900], variable: "--font-oldmincho", cjk: true, serif: true },
  ["Designs 4 & 7 · Manga chapter"],
  { name: "anton", family: "Anton", weights: [400], variable: "--font-anton" },
  { name: "delaGothic", family: "Dela Gothic One", weights: [400], variable: "--font-dela", cjk: true },
  { name: "zenMaru", family: "Zen Maru Gothic", weights: [500, 700, 900], variable: "--font-maru", cjk: true },
  ["Design 5 · Tankōbon"],
  { name: "bebas", family: "Bebas Neue", weights: [400], variable: "--font-bebas" },
  { name: "rampart", family: "Rampart One", weights: [400], variable: "--font-rampart", cjk: true },
  { name: "mplusRounded", family: "M PLUS Rounded 1c", weights: [500, 700, 800], variable: "--font-mplus", cjk: true },
  ["Design 6 · Shōjo romance"],
  { name: "playfair", family: "Playfair Display", weights: [400, 500, 600], italic: true, variable: "--font-playfair", serif: true },
  { name: "klee", family: "Klee One", weights: [400, 600], variable: "--font-klee", cjk: true },
];

/* ── Characters to keep ──────────────────────────────────────────────── */

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i));
const LATIN = [
  ...range(0x20, 0x7e), // ASCII
  ...range(0xa0, 0xff), // Latin-1 (accents, ©, ×, …)
  ...range(0x100, 0x17f), // Latin Extended-A (ō, ł, š, …)
  ...range(0x2010, 0x2027), // dashes, quotes, bullets, ellipsis
  ...range(0x2030, 0x203a),
  "€", "™", "←", "↑", "→", "↓", "−",
];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (p !== OUT) out.push(...(await walk(p)));
    } else if (/\.(tsx?|css|mjs)$/.test(entry.name) && p !== FONTS_TS) {
      out.push(p);
    }
  }
  return out;
}

async function usedCharacters() {
  const chars = new Set();
  for (const file of await walk(SRC)) {
    for (const ch of await readFile(file, "utf8")) {
      const cp = ch.codePointAt(0);
      if (cp > 0x7f && cp !== 0xfe0f && !(cp >= 0xd800 && cp <= 0xdfff)) chars.add(ch);
    }
  }
  return chars;
}

/* ── Google Fonts ────────────────────────────────────────────────────── */

function cssUrl(font, text) {
  const fam = font.family.replace(/ /g, "+");
  let axes = "";
  if (font.italic) {
    const tuples = [0, 1].flatMap((i) => font.weights.map((w) => `${i},${w}`));
    axes = `:ital,wght@${tuples.join(";")}`;
  } else if (font.weights.length > 1 || font.weights[0] !== 400) {
    axes = `:wght@${font.weights.join(";")}`;
  }
  return `https://fonts.googleapis.com/css2?family=${fam}${axes}&text=${encodeURIComponent(text)}`;
}

async function fetchWithRetry(url, as) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return as === "text" ? await res.text() : Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt >= 4) throw new Error(`${url.slice(0, 120)}… failed: ${err.message}`);
      await new Promise((r) => setTimeout(r, 600 * attempt));
    }
  }
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

async function main() {
  const used = await usedCharacters();
  const latinText = [...new Set([...LATIN, ...[...used].filter((c) => c.codePointAt(0) < 0x2e80)])].join("");
  const cjkText = [...new Set([...LATIN, ...used])].join("");
  console.log(`Keeping ${latinText.length} Latin and ${cjkText.length - latinText.length} extra characters for Japanese families.`);

  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  const generated = [];
  let bytes = 0;
  for (const font of FONTS) {
    if (Array.isArray(font)) {
      generated.push(font);
      continue;
    }
    const css = await fetchWithRetry(cssUrl(font, font.cjk ? cjkText : latinText), "text");
    const faces = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map(([, body]) => ({
      style: /font-style:\s*(\w+)/.exec(body)?.[1] ?? "normal",
      weight: /font-weight:\s*(\d+)/.exec(body)?.[1] ?? "400",
      url: /src:\s*url\(([^)]+)\)/.exec(body)?.[1],
    }));
    if (!faces.length || faces.some((f) => !f.url)) throw new Error(`Unexpected CSS for ${font.family}:\n${css.slice(0, 400)}`);

    const files = [];
    for (const face of faces) {
      const file = `${slug(font.family)}-${face.weight}${face.style === "italic" ? "-italic" : ""}.woff2`;
      const data = await fetchWithRetry(face.url, "buffer");
      await writeFile(join(OUT, file), data);
      bytes += data.length;
      files.push({ ...face, file });
    }
    console.log(`  ${font.family.padEnd(22)} ${files.length} file(s)`);
    generated.push({ ...font, files });
  }

  // Emit fonts.ts — next/font/local needs literal arguments, so it is generated.
  const rel = relative(join(SRC, "lib"), OUT).split(sep).join("/");
  let ts =
    "/*\n * Generated by scripts/fetch-fonts.mjs — do not edit by hand.\n" +
    " * Fonts are self-hosted subsets in src/fonts/, so dev and build never\n" +
    " * download from Google Fonts. Re-run `npm run fonts` after adding new\n" +
    " * Japanese text so its glyphs are included.\n */\n\n" +
    'import localFont from "next/font/local";\n';
  for (const font of generated) {
    if (Array.isArray(font)) {
      ts += `\n/* ── ${font[0]} ${"─".repeat(Math.max(4, 66 - font[0].length))} */\n`;
      continue;
    }
    const src = font.files
      .map((f) => `    { path: "${rel}/${f.file}", weight: "${f.weight}", style: "${f.style}" },`)
      .join("\n");
    ts +=
      `export const ${font.name} = localFont({\n  src: [\n${src}\n  ],\n` +
      `  variable: "${font.variable}",\n  display: "swap",\n  preload: false,\n` +
      `  adjustFontFallback: "${font.serif ? "Times New Roman" : "Arial"}",\n});\n\n`;
  }
  await writeFile(FONTS_TS, ts.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n");
  console.log(`Saved ${(bytes / 1024 / 1024).toFixed(2)} MB of fonts to src/fonts and regenerated src/lib/fonts.ts.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
