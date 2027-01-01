/// <reference types="bun-types" />

// Captures slides at the stage size at their last fragment, and lists the
// slides whose content runs past the stage. Source checks pass a slide whose
// table pushes its caption off the bottom, so this is the check that sees it.
//
// Usage: bun run scripts/screenshot.ts [slide ...] [--steps] [--out <dir>] [--no-build]
//
// A slide is named as the counter shows it: `3` is the third slide, or every
// slide in the third stack, and `3.2` is the second slide in that stack. With
// no slides named, it captures them all. It exits with 1 when a slide
// overflows. It only warns when a slide leaves the shared layout, because some
// slides have a reason to.
//
// With `--steps` it captures every step, as `3-0.png`, `3-1.png`, and so on.
// `3-0` is the slide before the first key press.

import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { build, openDeck, waitForDeck } from "./deck-browser.ts";
import { slideText } from "./slide-text.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: "string", default: "build/screenshots" },
    steps: { type: "boolean", default: false },
    "no-build": { type: "boolean", default: false },
  },
});

await build(values["no-build"]);
await mkdir(values.out, { recursive: true });

const deck = await openDeck();
const overflowing: string[] = [];
const transcript: string[] = [];
let warnings = 0;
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
        return { slide: name, stack: `${h + 1}`, path: `#/${h}/${v}`, last };
      });
    }),
  );

  const unknown = positionals.filter(
    (wanted) => !slides.some(({ slide, stack }) => wanted === slide || wanted === stack),
  );
  if (unknown.length > 0) throw new Error(`No slide named ${unknown.join(", ")}.`);

  const shots = slides
    .filter(
      ({ slide, stack }) =>
        positionals.length === 0 ||
        positionals.some((wanted) => wanted === slide || wanted === stack),
    )
    .flatMap(({ slide, path, last }) => {
      if (!values.steps || last < 0) return [{ slide, name: slide, path, step: last }];
      // Reveal counts fragments from 0, and -1 is the slide before any of them.
      return Array.from({ length: last + 2 }, (_, index) => ({
        slide,
        name: `${slide}-${index}`,
        path,
        step: index - 1,
      }));
    });

  for (const { slide, name, path, step } of shots) {
    await page.evaluate((hash) => {
      location.hash = hash;
    }, `${path}/${step}`);
    // Two steps share a slide, so wait for the step as well as the slide.
    await page.waitForFunction(
      ({ slide, step }) => {
        const section = document.querySelector(`[data-screenshot="${slide}"].present`);
        if (!section) return false;
        const current = section.querySelector<HTMLElement>(".current-fragment");
        return Number(current?.dataset.fragmentIndex ?? -1) === step;
      },
      { slide, step },
    );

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

    const issues = await page.evaluate(() => {
      const slide = document.querySelector(".reveal .slides section.present:not(.stack, .divider)");
      const title = slide?.querySelector<HTMLElement>(":scope > h2");
      if (!slide || !title) return [];
      const found: string[] = [];
      const lineHeight = Number.parseFloat(getComputedStyle(title).lineHeight);
      if (title.offsetHeight > lineHeight * 1.5) found.push("The title takes more than one line.");

      const column = slide.querySelector(":scope > .column");
      const blocks = [...(column ?? slide).children].filter(
        (element) =>
          element !== title &&
          !element.matches(".notes, .fragment:empty") &&
          element.getBoundingClientRect().height > 0,
      );
      // The size a diagram's label has on the stage, after the drawing is scaled
      // to fit. The type scale has no smaller step than this one.
      const smallest = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--deck-text-label"),
      );
      const scale = title.getBoundingClientRect().height / title.offsetHeight;
      const small = [...slide.querySelectorAll<SVGTextElement>("svg text")].find((label) => {
        const size = Number.parseFloat(getComputedStyle(label).fontSize);
        const drawn = (size * (label.getScreenCTM()?.a ?? 1)) / scale;
        return label.textContent.trim() !== "" && Math.round(drawn) < smallest;
      });
      if (small) {
        found.push(`The label "${small.textContent.trim()}" is smaller than ${smallest}px.`);
      }

      const counter = document.querySelector(".reveal .slide-number");
      const floor = counter?.getBoundingClientRect().top ?? Infinity;
      if (blocks.some((block) => block.getBoundingClientRect().bottom > floor)) {
        found.push("The content reaches the slide number.");
      }
      // The `caption` class is left out, because stepped code explains each step there.
      const caption = slide.querySelector("figcaption, caption")?.textContent.trim();
      if (caption) found.push(`The caption "${caption.slice(0, 40)}" may belong in the notes.`);

      const tables = [...slide.querySelectorAll("table")];
      const lists = slide.querySelectorAll(":is(ul, ol, dl):not(table *, .notes *)");
      if (tables.length > 0 && lists.length > 0) found.push("A table and a list share the slide.");
      for (const table of tables) {
        const cells = [...table.querySelectorAll<HTMLTableCellElement>("tbody :is(th, td)")];
        // Two Han characters take about the room and the time of one word.
        const long = cells
          .map((cell) => cell.textContent.trim())
          .find(
            (text) => (text.match(/\p{Script=Han}{1,2}|[^\s\p{Script=Han}]+/gu) ?? []).length > 6,
          );
        if (long) found.push(`The cell "${long.slice(0, 40)}" is too long to scan.`);
        const marked = cells.filter((cell) => cell.querySelector("strong"));
        if (new Set(marked.map((cell) => cell.cellIndex)).size > 1) {
          found.push("The table highlights more than one column.");
        }
      }

      const edge = title.getBoundingClientRect().left;
      for (const block of blocks) {
        if (Math.abs(block.getBoundingClientRect().left - edge) > 1) {
          found.push(`<${block.localName}> does not start at the title's left edge.`);
        }
      }
      return found;
    });
    warnings += issues.length;
    for (const warning of issues) console.log(`${name}: warning: ${warning}`);

    const text = await page.locator(`[data-screenshot="${slide}"].present`).evaluate(slideText);
    transcript.push(`## ${name}.png\n\n${text.replace(/^/gm, "    ")}`);

    const file = join(values.out, `${name}.png`);
    await page.screenshot({ path: file });

    if (outside.length > 0) {
      overflowing.push(name);
      console.log(`${name}: overflows the stage`);
      for (const element of outside) console.log(`  ${element}`);
    }
  }
  await Bun.write(join(values.out, "text.md"), transcript.join("\n\n") + "\n");
  console.log(`Wrote screenshots and text.md to ${values.out}.`);
  console.log(
    warnings > 0
      ? `${warnings} layout ${warnings === 1 ? "warning" : "warnings"}. See docs/authoring.md#checks.`
      : "No layout warnings.",
  );
} finally {
  await deck.close();
}

if (overflowing.length > 0) process.exitCode = 1;
