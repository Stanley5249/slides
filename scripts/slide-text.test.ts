/// <reference types="bun-types" />

import { afterAll, expect, test } from "bun:test";
import { chromium } from "playwright";
import { slideText } from "./slide-text.ts";

// Only machines set up for screenshots have Playwright's Chromium.
const browser = await chromium.launch().catch((error: unknown) => {
  if (error instanceof Error && error.message.includes("Executable doesn't exist")) return;
  throw error;
});
afterAll(async () => {
  await browser?.close();
});

test.skipIf(!browser)(
  "reads the displayed step, including dimmed rows, SVG labels and code",
  async () => {
    if (!browser) throw new Error("Chromium is missing.");
    const page = await browser.newPage();
    await page.setContent(`<section>
        <h2>First <strong>search</strong></h2>
        <aside class="notes">Speaker only</aside>
        <p hidden>Hidden</p>
        <p style="opacity:0">Later</p>
        <table><tr style="opacity:0.55"><td>Cache</td><td>10 ms</td></tr></table>
        <svg><title>Diagram</title><text><tspan y="10">Ring</tspan><tspan y="30">64 records</tspan></text></svg>
        <pre><span>if (hit)</span><br>  return hit;</pre>
        <p style="visibility:hidden">Next step</p>
      </section>`);
    const slide = page.locator("section");
    const first = "First search\nCache\n10 ms\nRing\n64 records\nif (hit)\n  return hit;";
    expect(await slide.evaluate(slideText)).toBe(first);
    await page
      .locator("p")
      .last()
      .evaluate((p) => (p.style.visibility = "visible"));
    expect(await slide.evaluate(slideText)).toBe(first + "\nNext step");
  },
);
