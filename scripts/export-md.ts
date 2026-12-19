/// <reference types="bun-types" />

// Exports the built deck as Markdown, losing layout, graphics, and animation.
//
// The page is prerendered, so the build already holds the markup of every
// slide. This reads that markup and converts each Reveal section to Markdown,
// with its speaker notes as a quote and its KaTeX as TeX source.

// Usage: bun run scripts/export-md.ts [--no-build]

import { parseArgs } from "node:util";
import { parseHTML } from "linkedom";
import TurndownService from "turndown";
import { buildDeck } from "./build-deck.ts";

// `adapter-static` writes the page to the build root, and `adapter-bun` writes
// it under `prerendered/`.
const pages = ["build/index.html", "build/prerendered/index.html"];

// A detached HEAD has no branch name, so it uses the default filename.
export function outputPath(branch: string) {
  const name = /^deck\/(?<path>.+)$/.exec(branch)?.groups?.path ?? "template";
  return `exports/${name}.md`;
}

async function currentBranch() {
  const git = Bun.spawn(["git", "branch", "--show-current"]);
  const branch = (await new Response(git.stdout).text()).trim();
  if ((await git.exited) !== 0) throw new Error("git branch failed.");
  return branch;
}

function converter() {
  const service = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
  });
  // The tag map in the Turndown types lacks SVG, so a predicate drops it.
  service.remove((node) => ["SCRIPT", "STYLE", "SVG"].includes(node.nodeName.toUpperCase()));
  // KaTeX keeps its TeX source in an annotation beside the rendered glyphs,
  // and wraps display math in `.katex-display`, which this rule meets first.
  service.addRule("katex", {
    filter: (node) => node.classList.contains("katex") || node.classList.contains("katex-display"),
    replacement: (content, node) => {
      const tex = node.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
      if (!tex) return content;
      return node.classList.contains("katex-display") ? `\n\n$$${tex}$$\n\n` : `$${tex}$`;
    },
  });
  service.addRule("notes", {
    filter: (node) => node.nodeName === "ASIDE" && node.classList.contains("notes"),
    replacement: (content) => `\n\n> Notes: ${content.trim().replaceAll("\n", "\n> ")}\n\n`,
  });
  return service;
}

export function toMarkdown(html: string) {
  const { document } = parseHTML(html);
  const service = converter();
  const title = document.querySelector("title")?.textContent ?? "";
  const lang = document.documentElement.getAttribute("lang") ?? "";
  // JSON strings are valid YAML scalars, so a colon in the title stays safe.
  const front = `---\ntitle: ${JSON.stringify(title)}\nlang: ${JSON.stringify(lang)}\n---`;
  const parts: string[] = [];

  // A section that holds sections is a vertical stack, numbered `h.v` the way
  // the deck's slide counter shows it.
  const stacks = document.querySelectorAll(".slides > section");
  stacks.forEach((stack, h) => {
    const slides = stack.querySelectorAll(":scope > section");
    const entries = slides.length
      ? Array.from(slides, (slide, v) => [`${h + 1}.${v + 1}`, slide] as const)
      : [[`${h + 1}`, stack] as const];
    for (const [number, slide] of entries) {
      const body = service.turndown(slide.innerHTML).trim();
      parts.push(`<!-- slide ${number} -->\n\n${body}`);
    }
  });

  return `${front}\n\n${parts.join("\n\n---\n\n")}\n`;
}

if (import.meta.main) {
  const { values } = parseArgs({
    options: { "no-build": { type: "boolean" } },
  });
  if (!values["no-build"]) await buildDeck();

  let page: string | undefined;
  for (const path of pages) {
    if (await Bun.file(path).exists()) {
      page = path;
      break;
    }
  }
  if (!page) {
    console.error(`No prerendered page in ${pages.join(" or ")}.`);
    if (values["no-build"]) console.error("Run without --no-build.");
    process.exit(1);
  }
  const output = outputPath(await currentBranch());
  await Bun.write(output, toMarkdown(await Bun.file(page).text()));
  console.log(`Wrote ${output} from ${page}.`);
}
