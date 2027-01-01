# Authoring

Start with the [quickstart](../README.md#quickstart) to create a deck. See [Design](design.md) for help choosing what to show on each slide.

## Deck structure

Put speaker notes in the `Notes` component from `@animotion/core`, as on the [title slide](../src/template/slides/100/slide.svelte). They appear only in the speaker view.

To place slides below one another, put several `Slide` elements in one file. Use this only for an optional demo below its introduction. Give appendix slides their own files.

Keep files for one talk on its deck branch. When a second deck needs the same component, move it to the template. See [Adding a component](components/README.md#adding-a-component).

## Layout

Reveal scales the entire slide to fit the browser window. Making the window larger also makes the text larger, so it does not give you room for more words.

Each slide in `src/template/slides/` shows one layout. Copy the closest one and replace its content.

| What you want to show            | Example                                                       |
| -------------------------------- | ------------------------------------------------------------- |
| The start of a section           | [Divider](../src/template/slides/200/slide.svelte)            |
| Short facts                      | [List](../src/template/slides/400/slide.svelte)               |
| Facts, one at a time             | [List steps](../src/template/slides/500/slide.svelte)         |
| Names and what each one means    | [Definitions](../src/template/slides/550/slide.svelte)        |
| Two things side by side          | [Comparison](../src/template/slides/600/slide.svelte)         |
| Exact values                     | [Table](../src/template/slides/900/slide.svelte)              |
| Rows, one at a time              | [Table steps](../src/template/slides/950/slide.svelte)        |
| How far apart values are         | [Bar chart](../src/template/slides/1000/slide.svelte)         |
| Values in groups, or an estimate | [Grouped bar chart](../src/template/slides/1100/slide.svelte) |
| How a value changes              | [Line chart](../src/template/slides/1150/slide.svelte)        |
| How values spread                | [Distribution](../src/template/slides/1160/slide.svelte)      |
| A formula                        | [Math](../src/template/slides/1200/slide.svelte)              |
| How parts connect                | [Diagram](../src/template/slides/1400/slide.svelte)           |
| When each step runs              | [Timeline](../src/template/slides/1500/slide.svelte)          |
| Marks at exact positions         | [Drawing](../src/template/slides/1550/slide.svelte)           |
| What people see on a screen      | [Screenshot](../src/template/slides/1800/slide.svelte)        |
| Source code, all at once         | [Code](../src/template/slides/2100/slide.svelte)              |
| Source code that scrolls         | [Long code](../src/template/slides/2200/slide.svelte)         |
| Source code, one step at a time  | [Code steps](../src/template/slides/2300/slide.svelte)        |
| A change in order                | [Reordering](../src/template/slides/2400/slide.svelte)        |
| The end of the talk              | [Closing slide](../src/template/slides/2500/slide.svelte)     |
| The start of the appendix        | [Appendix](../src/template/slides/2600/slide.svelte)          |

Put the content in one `column` below the heading. Without it, the slide grid may push the last block to the bottom.

If no example fits, write a layout in the deck. Use the spacing, type, and color variables in `src/styles/` so the slide still matches the others. Stylelint reports lengths and colors that skip them.

## Figures and plots

Follow the [figure guidance](design.md#figures) to choose between Mermaid and SVG. Put the SVG in a `figure` with the `drawing` class, which sets its text, colors, and lines. It overrides `fill` and `stroke` attributes, so use these classes instead:

- `box`: a `<g>` with a shape and its name inside. Put the other classes on the same `<g>`.
- `main`: the part the slide is about
- `dashed`: waiting, missing, or planned
- `strong`: bold text

If several slides use the same drawing, reuse one SVG component and pass the current step as a prop. Keep the surrounding text and controls outside the SVG.

Use [BarChart](components/bar-chart.md) to compare values on a single horizontal scale, and [PlotFigure](components/plot-figure.md) for every other chart. It uses Observable Plot, so do not write your own HTML or SVG for a chart. If the data stays the same during the talk, you can export the chart as an image.

## Theme and CSS

Choose the Catppuccin theme in `src/lib/theme.ts`. Diagrams and code follow it. Use the color variables in `src/styles/theme.css`.

If a drawing needs a position that stylelint flags, disable the rule for that line only. Explain why after `--` in the `stylelint-disable-next-line` comment.

Tailwind utilities are turned off. Use the shared classes, or write CSS in the deck. `just check` reports a class that has no CSS. It cannot see a class name that the code builds from parts. Use the shared `numeric` class to align numbers on the right.

Put shared CSS overrides in `src/styles/overrides.css`. Avoid class names such as `controls`, `progress`, and `slides`. Reveal already uses these names and can apply its own styles to your elements.

## Presenter actions

To add one part at a time, put `fragment` on each part. To show every part first and then talk about one at a time, also put `focus-steps` on their parent.

Use the `caption` class for the line that explains each code change. Use `Action` to move forward or undo a step. Use `Transition` to animate a change in layout.

By default, Reveal shows fragments in document order. Each `Action` counts as a fragment. If a caption above an action has the `fragment` class, the caption appears too early. To reveal the caption when the action runs, leave out `fragment` and set `style:visibility` from a `$state` variable that the action updates.

`Code` ignores `update` until its highlighter loads, so a reload in the middle of the steps can show the wrong code. Pass the current step's source to the `code` prop.

Use `CodeBlock` from `#lib` for code that needs a scrollbar.

See [Animotion](https://animotion.pages.dev/llms.txt) for slide behavior, [Svelte](https://svelte.dev/llms-small.txt) for components, and [SvelteKit](https://svelte.dev/docs/kit/llms.txt) for routing and server behavior.

## Checks

Follow the [review instructions](../AGENTS.md#review). Inspect the [screenshots](../README.md#check-and-export-the-rendered-deck) even if the overflow check passes. Labels can overlap, an SVG can cut off an axis, and a preview can be too small to read.

### Review the argument

**Section review.** Give an independent reviewer the [outline](design.md#outline), slides, notes, relevant discussions, and original sources. Ask them to find the evidence for the section's takeaway and check what the audience already knows. What would the audience lose if you cut each sentence, label, table entry, or code example?

Verify terms against the implementation or reference. Trace numbers to the measurement code or method and repeat the calculation. Check units, baselines, and whether the conditions match. For a claim about cause, identify the test that separates it from other explanations. Try any steps the slides teach.

**For a new deck or a change in direction**, run `bun run scripts/screenshot.ts --steps --out <dir>` in a new directory. Give a first-time reader only the audience description, screenshots, and `text.md` for one version. Ask them to describe the purpose, summarize each section in one line, and point out where they had to guess. For each promise in the opening, ask them to point to the slide and evidence that fulfill it or flag what is missing. Check their citations against the slides, then compare their account with the outline.

**Local edits.** Check a wording change in context. For a new number, recheck its source, calculation, and dependent conclusions. For a new section, review it and the transitions on both sides. Reuse unchanged results.

### Review the wording

Look at the screenshots first. What stands out? Which term or number is unclear? Can you see the difference being compared? What can you cut? Use `text.md` to check quotes. It includes full code listings but skips notes and text inside images.

### Resolve findings

Report gaps in the argument first. Give the slide number, exact words, missing step or conflicting evidence, and smallest fix. For a full review, include the revision, command, audience, reviewer model, and any slides skipped.

The author checks each finding. Mark it fixed after verifying the change, rejected with evidence, or open with the missing evidence or decision. Compare changed screenshots and text. Stop when no actionable issues remain or after three rounds. Tell the presenter what remains open.

### Slides with several steps

Run `bun run scripts/screenshot.ts <slide> --steps` to capture every step. Then open the slide from a direct link. Step forward and backward. Check that each caption matches the drawing or code.

### Blurry slides

If a slide looks blurry in Chromium, check that slide and the ones before and after it for a `z-index` or a large inline SVG with HTML labels. Remove the `z-index`, or hide the SVG with `visibility: hidden` under `section:not(.present)`.

### Embedded sites

`just ci` checks whether a site's HTTP headers allow the browser to load it inside a slide. The browser can still show an error without telling the deck. Test both the embedded site and the link that opens it in a separate tab.
