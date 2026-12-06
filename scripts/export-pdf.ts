/// <reference types="bun-types" />

// Prints the deck to a PDF, one slide per page, named after the commit it
// came from, so a shared file can be traced back to its source.
//
// Usage: bun run scripts/export-pdf.ts [--out <file>] [--no-build]

import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { parseArgs } from "node:util";
import { build, openDeck, revision, stage, waitForDeck } from "./deck-browser.ts";

const { values } = parseArgs({
  options: {
    out: { type: "string" },
    "no-build": { type: "boolean", default: false },
  },
});

await build(values["no-build"]);
// A reused build may come from another commit, so only a fresh one is named.
const name = values["no-build"] ? "slides" : `slides-${await revision()}`;
const out = values.out ?? `build/export/${name}.pdf`;
await mkdir(dirname(out), { recursive: true });

const deck = await openDeck();
try {
  const { page, origin } = deck;
  // Reveal reads config from the query, so each slide prints once with every
  // fragment shown, the way a handout reads.
  await page.goto(`${origin}/?print-pdf&pdfSeparateFragments=false`, {
    waitUntil: "load",
  });
  await waitForDeck(page);
  await page.waitForSelector(".reveal .slides > .pdf-page", {
    state: "attached",
  });
  const pages = await page.locator(".pdf-page").count();
  await page.pdf({
    path: out,
    width: `${stage.width}px`,
    height: `${stage.height}px`,
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log(`Wrote ${out} with ${pages} pages.`);
} finally {
  await deck.close();
}
