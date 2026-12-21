# Slides

## Documents

- For slide content, layout, or visual changes, read [Design](docs/design.md).
- For code, styles, or presentation mechanics, also read [Implementation](docs/implementation.md).
- When using or changing a shared component, read its page in the [component reference](docs/components/README.md).

## Commands

- Use Bun exclusively for package commands, project commands, and package management.
- Manage dependencies with `bun add` and `bun remove`. Keep `package.json` free of `scripts`.
- Define common development recipes in the root `justfile`.
- Run other tools and scripts with `bun run <name>` instead of wrapping them in new recipes.

## Decks

- Keep `main` template-only. It tracks the public `slides` repository, so keep private names, links, notes, and assets out of its commits.
- Work on `main` for shared documentation, tooling, and template changes.
- Switch to a deck branch only when working on that presentation.
- Start each presentation from `main`. Follow the [deck branch naming guide](README.md#deck-branches).
- Do not create new merge commits. Leave published merges in place. Rebase active decks onto `main` when it changes. Never merge a deck into `main`. Leave finished decks unchanged.
- Push deck branches only to a private remote. Check the remote's visibility before pushing. If there is no private remote, keep the branch local.
- After rebasing a pushed deck, get approval and push with `--force-with-lease`.

## Dependencies

- Use Animotion and Reveal.js for navigation, presenter controls, animation, and the slide runtime.
- Use Svelte 5 components and runes for reactive and interactive content.
- Use Tailwind and Catppuccin tokens for styling.
- Use `@sveltejs/adapter-bun` for the standalone Bun server.
- Use Bits UI for accessible interactive primitives.
- Use `lucide-svelte` for icons.

## Convention

- Write documentation, comments, and UI copy in American English.
- Omit default values from tool manifests and configs.

## Review

After changes or during review:

- Check the change against these instructions and the documents relevant to the task.
- Run `just check` for code or style changes. For documentation-only changes, run `bun run oxfmt --check` with the changed file paths.
- For visual changes, run `bun run scripts/screenshot.ts` with the affected slide numbers, and read its overflow report and PNGs. See [implementation checks](docs/implementation.md#checks) for neighboring slides and embedded sites.
- Apply the `unslop` skill to documentation and deck text when it is available.
