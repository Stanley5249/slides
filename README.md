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

Template examples live in `src/template/slides/`. On a local `deck/<group>/<name>` branch, add numbered `src/slides/<number>/slide.svelte` files, export `title` and `lang` from `src/slides/deck.ts`, and set `source` to `"deck"` in `src/lib/deck.ts`. Keep the examples intact; `"template"` selects them. Keep shared components, styles, and routes on `main`. To update a deck, rebase its branch on `main`, then run `just ci`.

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

## Reference

- [Design guidance](docs/design.md)
- [Component reference](docs/components/README.md)
