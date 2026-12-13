# Implementation

Follow [Design](design.md) for content, visual choices, and interaction behavior. This document covers implementation rules and runtime limits. For individual component usage, see the [component reference](components/README.md).

## Theme and color roles

Choose the Catppuccin flavor in `src/lib/theme.ts`. The server hook writes the selected flavor class on `<html>`. Catppuccin defines its palette on `:root`. Placing the class lower in the document would leave root-level custom properties on another flavor.

Roles in `src/styles/theme.css` come in two layers. Palette roles select Catppuccin colors. Style roles refer to palette roles. A deck recolors one kind of text by pointing its style at another palette role.

`Mermaid.svelte` maps the semantic color roles onto Pele's `--pele-*` properties. The SVG resolves these at paint time, so a diagram follows the deck flavor without a redraw.

`codeTheme` in `src/lib/theme.ts` derives the Shiki theme from the same flavor constant that selects the deck's palette, so code blocks match the deck.

## Layout and scales

Reveal renders a fixed stage and scales it to the window, so stage pixels remain proportional when projected.

The shared layout classes live in `src/styles/layouts.css`. Gaps belong to `column` and `cols`, not to individual children. A slide without a title row takes an archetype class on its section through `defineProps({ class })`. The archetype classes live in `src/styles/archetypes.css`.

A slide's own `<style>` uses sizes and gaps from the scales in `src/styles/overrides.css` and leaves placement to the layout classes. `just lint` runs stylelint, which flags slide-specific positions, font sizes, gaps, and column widths.

If a slide needs a flagged declaration, such as a marker position along an SVG track, add a `stylelint-disable-next-line` comment. Name the rule and give the reason after `--`. The check rejects comments without a reason or without a violation to suppress.

Borders, strokes, and the size of a drawing are not checked, because they measure the drawing and not the layout.

Import `CodeBlock` from `#lib` for a listing taller than the stage.

Draw a reused SVG component with props that mute its idle parts instead of copying it per slide.

## CSS ownership

Use the shared slide classes when they cover the layout. Add a rule to `src/styles/overrides.css` when Animotion or Reveal already controls the same property. Use a Tailwind utility only when upstream CSS does not compete with it. Don't give slide content a `z-index` it does not need.

Animotion's unlayered stylesheet can outrank layered utilities. Reveal also uses descendant selectors that a single utility class may not override.

Don't reuse a global class name, such as `controls`, `progress`, or `slides`, in a slide component. Reveal and `src/styles/` style every match under `.reveal .slides`.

`tabular-nums` works on a table cell because upstream CSS does not set `font-variant-numeric`. `text-right` does not work there because Reveal sets `text-align` with a stronger selector. The shared `numeric` class provides the required specificity.

## Motion

Reveal owns slide navigation. Animotion owns actions and view transitions. Name a duration when more than one part of an animation uses it, and record why that duration was chosen beside the value.

Reveal shows fragments in document order, and an `Action` is a fragment too. An element that must appear after a later step toggles `invisible` from that step's state instead of taking `fragment`, which would show it before the step.

`Code` ignores `update` until its highlighter has loaded. Opening a stepped slide from a URL or a reload can run its actions before then. The step advances while the code stays on its first state. Pass the current step's source as `code`, which the first render reads after the highlighter loads.

## Accessibility

Use `--deck-focus` and `--deck-focus-ring` for focus indicators. Components that capture navigation keys stop propagation while open. Dialogs keep native Escape behavior.

## Checks

Follow the [review instructions](../AGENTS.md#review) for routine checks.

### Neighboring slides

Reveal keeps nearby slides laid out at zero opacity inside a stage with a 3D perspective. A `z-index` or a large inline SVG with HTML labels in one of them can blur the visible slide in Chromium. Check the neighboring slides with `scripts/screenshot.ts` after adding one. If an inline SVG needs to stay, hide it with `visibility: hidden` under `section:not(.present)`.

### Embedded sites

Many sites refuse to load in a frame, and the browser shows its own error page without telling the deck. Before a talk, run `just ci`. It builds the deck and checks each embedded site's `X-Frame-Options` and `frame-ancestors` headers.

## Ownership

| Template                         | Deck                                    |
| -------------------------------- | --------------------------------------- |
| Color roles and flavor mechanism | Selected flavor                         |
| Type and spacing scales          | Slide copy                              |
| Layout classes                   | Content placed in each layout           |
| Reveal chrome and focus behavior | Tone assignments for deck-specific data |
| Components under `src/lib`       | Slides under `src/slides`               |

Add a pattern to the template when more than one deck needs it. Until then, keep it on the deck branch that introduced it.
