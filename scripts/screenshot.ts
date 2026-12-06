/// <reference types="bun-types" />

// Captures slides at the stage size with every fragment shown, and lists the
// slides whose content runs past the stage. Source checks pass a slide whose
// table pushes its caption off the bottom, so this is the check that sees it.
//
// Usage: bun run scripts/screenshot.ts [slide ...] [--out <dir>] [--no-build]
//
// A slide is named as the counter shows it: `3` is the third slide, or every
// slide in the third stack, and `3.2` is the second slide in that stack. With
// no slides named, it captures them all. It exits with 1 when a slide
// overflows.

import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { build, openDeck, waitForDeck } from "./deck-browser.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: "string", default: "build/screenshots" },
    "no-build": { type: "boolean", default: false },
  },
});

await build(values["no-build"]);
await mkdir(values.out, { recursive: true });

const deck = await openDeck();
const overflowing: string[] = [];
try {
  const { page, origin } = deck;
  await page.goto(origin, { waitUntil: "load" });
  await waitForDeck(page);

  // Name each slide as the counter shows it and tag the section with that
  // name, so the loop below can wait for Reveal to present it.
  const slides = await page.evaluate(() =>
    [...document.querySelectorAll(".reveal .slides > section")].flatMap(
      (section, h) => {
        const children = [...section.querySelectorAll(":scope > section")];
        const named = children.length > 0 ? children : [section];
        return named.map((slide, v) => {
          const name = children.length > 0 ? `${h + 1}.${v + 1}` : `${h + 1}`;
          slide.setAttribute("data-screenshot", name);
          return { name, stack: `${h + 1}`, hash: `#/${h}/${v}` };
        });
      },
    ),
  );

  for (const { name, stack, hash } of slides) {
    if (
      positionals.length > 0 &&
      !positionals.some((wanted) => wanted === name || wanted === stack)
    ) {
      continue;
    }

    await page.evaluate((hash) => {
      location.hash = hash;
    }, hash);
    await page.waitForSelector(`[data-screenshot="${name}"].present`, {
      state: "attached",
    });

    const outside = await page.evaluate(() => {
      const slide = document.querySelector(
        ".reveal .slides section.present:not(.stack)",
      );
      if (!slide) return [];
      for (const fragment of slide.querySelectorAll(".fragment")) {
        fragment.classList.add("visible");
      }
      // Reveal sizes `.slides` to the stage and scales it to the window, so a
      // rendered box past its edges is content the room cannot see.
      const stage = slide.closest(".slides")?.getBoundingClientRect();
      if (!stage) return [];
      const past = (element: Element) => {
        const box = element.getBoundingClientRect();
        return (
          box.width > 0 &&
          box.height > 0 &&
          (box.top < stage.top - 1 ||
            box.left < stage.left - 1 ||
            box.bottom > stage.bottom + 1 ||
            box.right > stage.right + 1)
        );
      };
      // Report the outermost element past the edge, not each of its children.
      const found = [...slide.querySelectorAll("*")].filter(
        (element) =>
          past(element) &&
          !(
            element.parentElement &&
            element.parentElement !== slide &&
            past(element.parentElement)
          ),
      );
      return found.map((element) => {
        const text = element.textContent.trim().slice(0, 40);
        return `<${element.localName}> ${text}`.trim();
      });
    });

    // Reveal loads a slide's images only when the slide comes near.
    await page.waitForFunction(() =>
      [
        ...document.querySelectorAll<HTMLImageElement>(
          ".reveal .slides section.present img",
        ),
      ].every((image) => image.complete),
    );
    const file = join(values.out, `${name}.png`);
    await page.screenshot({ path: file });

    if (outside.length > 0) {
      overflowing.push(name);
      console.log(`${name}: overflows the stage`);
      for (const element of outside) console.log(`  ${element}`);
    }
  }
  console.log(`Wrote screenshots to ${values.out}.`);
} finally {
  await deck.close();
}

if (overflowing.length > 0) process.exitCode = 1;
