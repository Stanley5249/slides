# Slides

A template for building [Reveal.js](https://revealjs.com/) presentations with [Animotion](https://animotion.pages.dev/) and [Svelte 5](https://svelte.dev/).

## Prerequisites

- [Bun](https://bun.sh/docs/installation)
- [Just](https://github.com/casey/just)

## Quickstart

```sh
# Install dependencies.
bun install

# Start the development server.
just dev
```

See the [`justfile`](justfile) for more commands.

The app shows the examples in `src/template/slides/` until it finds `src/slides/deck.ts`. To create a presentation, export `title` and `lang` from that file and add numbered `src/slides/<number>/slide.svelte` files. Keep the examples intact. Run `just ci` before sharing a deck.

## Deck branches

Use `deck/<subject>/YYYY-MM-DD-<topic>` for new presentations. Group talks by subject, even when the audience changes. For example, a database talk at a lab meeting could use `deck/databases/2026-09-02-query-planning`.

Use the presentation date. If you do not know it yet, use the date you start the draft and update the name before publishing if the schedule changes.

## Check and export the rendered deck

Both scripts build the deck, serve it, and drive headless Chromium through [Playwright](https://playwright.dev/). Install the browser once per machine:

```sh
bun run playwright install chromium-headless-shell
```

Capture slides at 1280x720 at their last fragment, and list any slide whose content runs past the stage. The script exits with 1 when one does. Name slides as the counter shows them, such as `3` or `3.2`, or omit them to capture all.

```sh
bun run scripts/screenshot.ts [slide ...] [--out <dir>]
```

Export a PDF named after the current commit, one page per slide:

```sh
bun run scripts/export-pdf.ts [--out <file>]
```

The PDF differs from the live deck:

- Each slide prints once with every fragment shown, so the PDF loses the order in which points appear.
- Reveal prints without running Animotion actions. A slide driven by `Action`, such as stepped code, prints its first step.
- Content in `Zoom`, including Mermaid diagrams, prints at its preview size. Crop or split a figure whose labels need the zoom viewer.

Both write under `build/` by default, which the next build clears. Pass `--no-build` to reuse the current build, which leaves the commit out of the PDF's name.

## Export Markdown

Run `bun run scripts/export-md.ts` to build the deck and save slide text, speaker notes, and TeX as Markdown. Pass `--no-build` to reuse the current build.

The export path follows the branch name. For example, `deck/databases/2026-09-02-query-planning` produces `exports/databases/2026-09-02-query-planning.md`. For branches outside `deck/<subject>/<name>`, the command writes `exports/template.md`. Each run replaces the previous file.

Review the speaker notes before sharing. The export omits layouts, diagrams, and animation steps.

## Reference

- [Design guidance](docs/design.md)
- [Component reference](docs/components/README.md)
