# Design

This template is for technical talks presented in a room. The audience reads from a distance and cannot scroll back. Each slide should make one claim and show only the information needed to support it.

This document covers content, visual choices, and interaction behavior. See [Implementation](implementation.md) for runtime details, CSS ownership, and checks.

## Theme

Choose one Catppuccin flavor and commit that choice with the deck. Do not add a runtime theme switch or follow `prefers-color-scheme`.

The presenter knows the room lighting before the talk. A runtime preference cannot account for the projector or the room.

## Color roles

Components use semantic roles from `src/styles/theme.css`. They do not use Catppuccin palette tokens directly.

| Role                                     | Use                                       |
| ---------------------------------------- | ----------------------------------------- |
| `--deck-canvas`                          | Slide background                          |
| `--deck-panel`                           | Dialogs and error reports                 |
| `--deck-veil`                            | Modal backdrop                            |
| `--deck-hover`                           | Interactive hover state                   |
| `--deck-scrim`                           | Words set over a full-bleed picture       |
| `--deck-ink`                             | Body text and table values                |
| `--deck-ink-quiet`                       | Captions, list markers, slide counter     |
| `--deck-mark`                            | Bullets, chevrons, and diagram lines      |
| `--deck-rule`, `--deck-rule-strong`      | Separators and table structure            |
| `--deck-primary`, `--deck-secondary`     | Primary and secondary accents             |
| `--deck-heading`                         | Slide titles                              |
| `--deck-icon`                            | Icons beside words                        |
| `--deck-link`                            | Links and the current state               |
| `--deck-strong`, `--deck-em`             | Emphasis in prose                         |
| `--deck-code`, `--deck-code-ground`      | Inline and block code, and its background |
| `--deck-focus`                           | Focus ring                                |
| `--deck-ok`, `--deck-warn`, `--deck-bad` | Meaning attached to the underlying data   |

A palette color changes meaning between light and dark flavors. A semantic role keeps the component's intent stable. Color should support information already present in text or structure instead of carrying meaning alone.

Limit text to two accent colors. Use mauve as the primary and peach as the secondary. The purple and orange accents distinguish the two levels of emphasis; additional accents weaken that hierarchy. Dark flavors use lavender as the primary because it makes titles more legible on a dark background than mauve.

Use Latte's shipped colors. Against its base, mauve has a contrast ratio of 4.79:1 and peach 2.64:1. Peach falls below WCAG's 3:1 requirement for large text, so use it only on words also emphasized by font weight. Keep text, marks, and rules legible in every flavor. Check a Latte deck on the projector before a talk and choose a dark flavor if the contrast is insufficient.

## Typography

Use Fredoka for titles, Atkinson Hyperlegible Next for prose, and Atkinson Hyperlegible Mono for code and inline identifiers. Choose sizes and spacing from the scales in `src/styles/overrides.css`.

Atkinson was drawn for low vision readers, and its monospace shares the prose face's proportions, so identifiers match the height of the surrounding prose. A short type and spacing scale keeps slides consistent. Local adjustments can create separate sizing and spacing conventions.

Titles and prose use limited line widths to reduce eye movement across a wide screen. Inline identifiers and code blocks use the same `--deck-code-ground` background. The related monospace can resemble italic prose. The background distinguishes inline identifiers and keeps code blocks visually separate from prose.

## Layout

A slide has a title followed by one content area. Use `column` for stacked content, a `cols` variant for two columns, and an `ol` with `steps` for a process whose order matters. Use `pairs` for names beside what they name. Split a four-cell comparison across slides when the cells do not have an obvious reading order.

Title a deck slide with a noun phrase that names its topic, and state the claim as a sentence in the content. The template's titles are imperatives instead, because each of its slides teaches a technique.

When content does not fit, trim words and blank lines first, then move the rest to a vertical child slide. Never shrink the type to make room.

```text
+----------------------------------------------------+
| Title                                              |
|                                                    |
| +------------------------------------------------+ |
| | One content area                               | |
| +------------------------------------------------+ |
+----------------------------------------------------+
```

A stable frame reduces layout decisions and gives the audience a predictable reading order. Fractional columns adapt to the stage without fixed component widths.

Use the wide gap below the title so content starts at the same height on every slide. Keep this top alignment on sparse slides. Leave empty space below short content instead of stretching tables or diagrams.

Use the `caption` class for the one-line description of what a step changed. Its styling matches a left-aligned figure caption.

A listing taller than the stage uses `CodeBlock`, which wraps long lines and scrolls inside its own area, so the listing stays on one slide.

## Slide text

- Nothing sits between the title and the content area. A subtitle, a source path, or an API version goes in the notes or in a code comment.
- Label each element once, where it is drawn. Leave out sublabels that restate a label, role suffixes on headers, and a legend for marks that can be labeled in place.
- Caveats go in the notes: what an excerpt leaves out, a version difference, or that a diagram or timeline is illustrative rather than measured. Mark an omission inside code with `// ...`.
- Break a long call between its arguments by hand, so a listing never wraps inside an identifier.
- Show a piece of information in one form. Don't put a diagram and a table of the same steps on one slide. Mixing forms is fine when each form adds something the other can't.
- Put each link in its own paragraph right under the content it supports. Wrap the content and the link in one `column`, because the slide grid pushes a trailing paragraph to the bottom. Use body ink with no underline for the label. Apply color to the leading icon.

The audience reads every word on the slide. Caveat footers and duplicate labels take reading time away from the claim. The presenter can explain caveats when they matter.

The style requirements in a deck's brief take precedence over the template examples. Review each text run outside the title, body, and code. Each needs a reason that the visual alone cannot provide.

## Authoring order

Write the content before choosing its presentation:

1. Write the claim, and decide what the audience must see to believe it. Supporting detail goes in the notes.
2. Pick the frame or archetype, then a layout class for the content area.
3. Write plain elements inside it: headings, paragraphs, lists, tables, code, and figures.
4. For an interactive slide, define its states and transitions before drawing it. Show only the current state.
5. Draw SVG only for real geometry, such as a chip floor plan or a timeline. Layout classes place everything else, labels and controls included.

The layout classes and scales keep layout decisions consistent across slides, including slides written by different people or agents. Each slide-specific value can disagree with neighboring slides.

## Archetypes

A slide without a title row uses an archetype. Use `divider` to open a section, `statement` for one claim, `metric` for one figure, and `bleed` for a picture that fills the stage. The title slide keeps the plain frame and takes one paragraph with a link to the talk under the speaker's handle. The template deck shows every archetype and layout in the order a talk tends to use them.

```text
divider                 statement               metric
+-------------------+   +-------------------+   +-------------------+
|  ##               |   |                   |   |                   |
|   #  Section name |   |  One claim, set   |   |  1280 x 720       |
|   #  One line     |   |  large.           |   |  What it means    |
|  ###              |   |  Support          |   |                   |
+-------------------+   +-------------------+   +-------------------+
```

Pacing slides do not show evidence and do not need a separate heading above their content. The template uses oversized marks only for section numbers, which show the talk's sequence.

Each archetype centers its content on the stage and styles the first paragraph as the subject.

## Content and interfaces

Show screenshots and diagrams without decorative cards. Give interactive viewers and error reports a consistent panel, border, and shadow.

A screenshot or diagram is evidence. A viewer is an interface. Their visual treatment should make that difference clear.

Tables use horizontal rules only. Sequence markers and labels appear only when they communicate order or hierarchy. Rendering failures display a visible panel and the complete error message instead of leaving an empty area.

An interactive viewer shows its state through its pressed control and its drawing. Omit a separate title row or instruction line. Use at most one caption line to describe what the last step changed.

## Diagrams

A component that recurs across slides keeps one drawing, one tool, and one scale. Mute or leave out the parts that play no role in the slide's operation. Show an official figure only at a size where its text is legible, or crop it to the part the slide discusses.

The audience recognizes a component by its shape. Changing the drawing tool or scale forces the audience to identify it again. A figure must be legible to support the slide's claim.

Choose Mermaid or a Svelte SVG component for a concept once per deck. Reuse that drawing across slides.

## Motion

Start motion with a presenter action and explain one state change. Use an immediate undo when replaying the change backward adds no information. Respect `prefers-reduced-motion`. Reserve space for hidden step content so revealing it does not move surrounding content. Give each stepped listing a one-line caption that names what the step changes.

The presenter controls the speaking pace. Replaying an explanation while moving back delays navigation without adding information. The caption tells the audience what changed before they read the code.

## Accessibility

- Keep keyboard focus visible.
- Make every pointer action available from the keyboard.
- State pan and zoom controls in accessible text.
- Stop keyboard events inside a viewer before Reveal handles them.
- Describe what an image shows instead of stating that it is an image.

The presentation runtime and interactive viewers share the same keyboard. Without explicit event and focus handling, an action inside a viewer can also navigate the deck.

## Rendered content

### Code

Code blocks match the deck's flavor. Trim excerpts from real files when needed for readability. Record omissions in the slide's notes so the presenter can explain the full source.

### Screenshots

Screenshots keep the colors produced by the source application. Capture them at the contrast needed for projection instead of recoloring them in the deck.

### Embedded sites

Place a live site one slide below an intro slide that links to it. The intro prepares the audience for the site. Use its link to open the site separately if it fails to load in a frame or on the venue's network.
