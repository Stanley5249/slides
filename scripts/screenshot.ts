/// <reference types="bun-types" />

// Captures slides at the stage size at their last fragment, and lists the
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
    [...document.querySelectorAll(".reveal .slides > section")].flatMap((section, h) => {
      const children = [...section.querySelectorAll(":scope > section")];
      const named = children.length > 0 ? children : [section];
      return named.map((slide, v) => {
        const name = children.length > 0 ? `${h + 1}.${v + 1}` : `${h + 1}`;
        slide.setAttribute("data-screenshot", name);
        // Going to the last fragment through Reveal fires the fragment
        // events, so Animotion's actions reach their final state too.
        const last = Math.max(
          -1,
          ...[...slide.querySelectorAll<HTMLElement>(".fragment")].map((fragment) =>
            Number(fragment.dataset.fragmentIndex),
          ),
        );
        const hash = last < 0 ? `#/${h}/${v}` : `#/${h}/${v}/${last}`;
        return { name, stack: `${h + 1}`, hash };
      });
    }),
  );

  const unknown = positionals.filter(
    (wanted) => !slides.some(({ name, stack }) => wanted === name || wanted === stack),
  );
  if (unknown.length > 0) throw new Error(`No slide named ${unknown.join(", ")}.`);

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

    // Reveal loads a slide's images only when the slide comes near, and the
    // actions run as transitions, so measure once both have settled.
    await page.waitForFunction(() => {
      const slide = document.querySelector(".reveal .slides section.present:not(.stack)");
      if (!slide) return false;
      const images = [...slide.querySelectorAll("img")];
      // A looping animation never finishes, so only the finite ones count.
      const moving = slide
        .getAnimations({ subtree: true })
        .filter((animation) => animation.effect?.getTiming().iterations !== Infinity);
      return (
        images.every((image) => image.complete) &&
        moving.every((animation) => animation.playState !== "running")
      );
    });

    const outside = await page.evaluate(() => {
      const slide = document.querySelector(".reveal .slides section.present:not(.stack)");
      if (!slide) return [];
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
      // Content inside a scrolling box is clipped by it, so only the box counts.
      const clipped = (element: Element) => {
        for (let up = element.parentElement; up && up !== slide; up = up.parentElement) {
          if (getComputedStyle(up).overflow !== "visible") return true;
        }
        return false;
      };
      // Report the outermost element past the edge, not each of its children.
      const found = [...slide.querySelectorAll("*")].filter(
        (element) =>
          past(element) &&
          !clipped(element) &&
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
