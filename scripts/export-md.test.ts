/// <reference types="bun-types" />

import { expect, test } from "bun:test";
import { outputPath, toMarkdown } from "./export-md.ts";

test("numbers vertical stacks and keeps notes and TeX", () => {
  const html = `<html lang="en"><head><title>A: B</title></head><body>
    <div class="reveal"><div class="slides">
      <section><h1>One</h1><aside class="notes">Say hi</aside></section>
      <section>
        <section><p>Two</p></section>
        <section><p>Inline <span class="katex"><annotation encoding="application/x-tex">x^2</annotation>x2</span></p>
          <span class="katex-display"><span class="katex"><annotation encoding="application/x-tex">y</annotation>y</span></span></section>
      </section>
    </div></div></body></html>`;

  expect(toMarkdown(html)).toBe(
    '---\ntitle: "A: B"\nlang: "en"\n---\n\n' +
      [
        "<!-- slide 1 -->\n\n# One\n\n> Notes: Say hi",
        "<!-- slide 2.1 -->\n\nTwo",
        "<!-- slide 2.2 -->\n\nInline $x^2$\n\n$$y$$",
      ].join("\n\n---\n\n") +
      "\n",
  );
});

test("names the export after the deck branch", () => {
  expect(outputPath("deck/course/intro")).toBe("exports/course/intro.md");
  expect(outputPath("main")).toBe("exports/template.md");
  expect(outputPath("")).toBe("exports/template.md");
});
