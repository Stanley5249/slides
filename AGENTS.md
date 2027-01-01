# Slides

## Documents

- For slide content, layout, or visual changes, read [Design](docs/design.md). Start a new slide from the closest [example](docs/authoring.md#layout).
- For code, styles, or slide navigation, also read [Authoring](docs/authoring.md).
- When using or changing a shared component, read its page in the [component reference](docs/components/README.md).

## Commands

- Keep `package.json` free of `scripts`, and define shared development recipes in the root `justfile`.
- Run one-off tools and scripts with `bun run <name>` instead of wrapping them in new recipes.

## Decks

- Keep `main` template-only. It tracks the public `slides` repository, so keep private names, links, notes, and assets out of its commits.
- Start each presentation from `main` on its own [deck branch](README.md#deck-branches). Never merge a deck into `main`.
- Track a short [outline](docs/design.md#outline) in `src/slides/outline.md` on each deck branch. Review it before drafting or changing the talk's direction.
- Rebase an active deck onto `main` only when it needs a template change. Leave finished decks unchanged, and do not create merge commits.
- Push deck branches only to a private remote, and check its visibility first. If there is none, keep the branch local.
- After an approved push to the public `main`, fast-forward `main` on the private remote to the same commit. Keep GitHub Pages disabled there.
- After rebasing a pushed deck, get approval and push with `--force-with-lease`.

## Convention

- Write documentation, comments, and UI copy in American English.
- Omit default values from tool manifests and configs.

## Review

- For deck content, [review the argument](docs/authoring.md#review-the-argument) before polishing the wording.
- Run `just check` for code or style changes. For documentation-only changes, run `bun run oxfmt --check` with the changed file paths.
- After a visual change, run `bun run scripts/screenshot.ts` with the slide numbers you changed. Read its report and look at the screenshots. Fix layout warnings, or tell the presenter why a slide needs the exception. See [additional checks](docs/authoring.md#checks) for steps, neighboring slides, and embedded sites.
