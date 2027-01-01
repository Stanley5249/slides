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

The app shows the examples in `src/template/slides/`, also published as a [demo](https://stanley5249.github.io/slides/), until it finds `src/slides/deck.ts`.

On a [deck branch](#deck-branches), start with a [short outline](docs/design.md#outline) in `src/slides/outline.md`. Export `title` and `lang` from `src/slides/deck.ts` and add `src/slides/<number>/slide.svelte` files. The numbers set the order, so count in hundreds to leave room for new slides. Keep the examples intact. Run `just ci` before sharing a deck.

## Deck branches

Use `deck/<subject>/YYYY-MM-DD-<topic>` for new presentations. Group talks by subject, even when the audience changes. For example, a database talk at a lab meeting could use `deck/databases/2026-09-02-query-planning`.

Use the presentation date. If you do not know it yet, use the date you start the draft and update the name before publishing if the schedule changes.

## Check and export the rendered deck

The screenshot and PDF scripts build the deck and start a local server. They open the deck in Chromium with [Playwright](https://playwright.dev/). Install the browser once per machine:

```sh
bun run playwright install chromium-headless-shell
```

The screenshot script captures each slide at 1280x720 after the last step. It saves [the text for review](docs/authoring.md#review-the-argument) in `text.md` beside the screenshots. Pass `--steps` to capture every step. Use the numbers shown on the slides, such as `3` or `3.2`, not the folder names. Leave out the numbers to capture all slides. The script exits with code 1 if content extends beyond a slide. Its layout warnings do not change the exit code.

```sh
bun run scripts/screenshot.ts [slide ...] [--steps] [--out <dir>]
```

Export a PDF named after the current commit, one page per slide:

```sh
bun run scripts/export-pdf.ts [--out <file>]
```

The PDF differs from the live deck:

- Each slide prints once with every fragment shown, so the PDF loses the order in which points appear.
- Reveal prints without running Animotion actions. A slide driven by `Action`, such as stepped code, prints its first step.
- Code in `CodeBlock` prints without scrolling, and the page cuts off lines that do not fit. Split a long listing across slides before you export it.
- Content in `Zoom`, including Mermaid diagrams, prints at its preview size. Crop or split a figure whose labels need the zoom viewer.

Both scripts save files in `build/` by default. The next build clears this directory. Pass `--no-build` to reuse the current build. With this option, the PDF file name omits the commit ID.

## Export Markdown

Run `bun run scripts/export-md.ts` to build the deck and save slide text, speaker notes, and TeX as Markdown. Pass `--no-build` to reuse the current build.

The export path follows the branch name. For example, `deck/databases/2026-09-02-query-planning` produces `exports/databases/2026-09-02-query-planning.md`. For branches outside `deck/<subject>/<name>`, the command writes `exports/template.md`. Each run replaces the previous file.

Review the speaker notes before sharing. The export omits layouts, diagrams, and animation steps.

## Reference

- [Design guidance](docs/design.md)
- [Building and checking slides](docs/authoring.md)
- [Component reference](docs/components/README.md)
