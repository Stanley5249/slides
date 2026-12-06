# Presentation template instructions

## Commands

- Use Bun exclusively for package commands, project commands, and package management.
- Manage dependencies with `bun add` and `bun remove`. Keep `package.json` free of `scripts`.
- Define common development recipes in the root `justfile`.
- Run other tools and scripts with `bun run <name>` instead of wrapping them in new recipes.
- For a static visual check, prefer `scripts/screenshot.ts` with the affected slide numbers, and read its overflow report and PNGs.

## Decks

- Keep `main` template-only.
- Keep each presentation on a local `deck/<group>/<name>` branch.

## Dependencies

- Use Animotion and Reveal.js presentation mechanics for navigation, presenter, animation, and slide-runtime.
- Use Svelte 5 components and runes for reactive and interactive content.
- Use Tailwind and Catppuccin tokens for styling.
- Use `@sveltejs/adapter-bun` for the standalone Bun server.
- Use Bits UI for accessible interactive primitives.
- Use `lucide-svelte` for icons.

## Convention

- Write documentation, comments, and UI copy in American English.
- Follow the [design system](docs/design.md).
- Omit default values from tool manifests and configs.
- Don't reuse a global class name, such as `controls`, `progress`, or `slides`, in a slide component. Reveal and `src/styles/` style every match under `.reveal .slides`.

## Review

After changes, or at review rounds:

- Check the change against each convention above.
- Apply the `unslop` skill from Cursor pstack to documentation and deck text when it is available.
