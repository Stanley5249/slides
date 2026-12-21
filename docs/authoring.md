# Authoring

Start with the [quickstart](../README.md#quickstart) to create a deck. See [Design](design.md) for help choosing what to show on each slide.

## Deck structure

Leave the examples in `src/template/` unchanged. The app switches from the examples to your slides when it finds `src/slides/deck.ts`. If you still see the examples, check the file name and location first.

The app uses Animotion's `Presentation` to configure Reveal. The `Slides` component loads the slide files in numerical order.

To place slides below one another, put several `Slide` elements in one file. Put a demo below its introduction or an appendix below the closing slide. The presenter can press Down to show those slides or Right to skip them.

Keep files for one talk on its deck branch. When a second deck needs the same component, move it to the template. See [Adding a component](components/README.md#adding-a-component).

## Layout

Reveal scales the entire slide to fit the browser window. Making the window larger also makes the text larger, so it does not give you room for more words.

Place the heading above one content area. Keep related paragraphs in the same `column`. Otherwise, the slide grid may push the last paragraph to the bottom.

| What you want to show                                          | Layout class                |
| -------------------------------------------------------------- | --------------------------- |
| A wide figure on the left and a short explanation on the right | `cols`                      |
| Two columns of equal width                                     | `cols even`                 |
| A short explanation on the left and a wide figure on the right | `cols narrow-first`         |
| A sequence in a numbered list                                  | `steps` on the `ol` element |
| Labels beside their values                                     | `pairs`                     |

To start a section, follow the [divider example](../src/template/slides/300/slide.svelte). It exports `props` from a module script and puts the section number in a paragraph with the `numeral` class. Use `statement` for a sentence, `metric` for a number and its meaning, or `bleed` for an image that fills the slide. Use the default layout for the title slide.

## Figures and plots

Check the [shared components](components/README.md) first. Use [BarChart](components/bar-chart.md) to compare values on a single horizontal scale. For other charts, try an established plotting library before writing your own HTML or Svelte code. If the data stays the same during the talk, you can export the chart as an image.

Use [Mermaid](components/mermaid.md) when the exact position of each box does not matter. Use SVG when position matters, as in a floor plan. If several slides use the same drawing, reuse one SVG component and pass the current step as a prop. Keep the surrounding text and controls outside the SVG.

## Theme and CSS

Choose the Catppuccin theme in `src/lib/theme.ts`. This keeps diagrams and code colors consistent with the slides. Keep the theme class on `<html>` because the palette variables on `:root` need that class. Use the color variables in `src/styles/theme.css` so you can change a color once for all components that use it.

Use the shared layouts to position content on the slide. Some drawings need their own positions. For example, a data point's value determines its position on an axis. If stylelint flags that calculation, disable the rule for that line only. Explain why after `--` in the `stylelint-disable-next-line` comment.

If a Tailwind class has no effect, check which CSS rule the browser uses. Animotion and Reveal styles can override Tailwind. For example, Reveal overrides `text-right` on table cells. Use the shared `numeric` class to align numbers on the right.

Put shared CSS overrides in `src/styles/overrides.css`. Avoid class names such as `controls`, `progress`, and `slides`. Reveal already uses these names and can apply its own styles to your elements.

## Presenter actions

Use the `caption` class for the line that explains each code change. Use `Action` to move forward or undo a step. Use `Transition` to animate a change in layout.

By default, Reveal shows fragments in document order. Each `Action` counts as a fragment. If a caption above an action has the `fragment` class, the caption appears too early. To reveal the caption when the action runs, leave out `fragment` and use the action's state to toggle `invisible`.

Opening a slide from a link or reloading it can run an action before the `Code` component finishes loading its highlighter. `Code` ignores calls to `update` during that time. The caption can then advance while the code still shows the first step. Pass the current step's source to the `code` prop so the first render shows the right code.

Use `CodeBlock` from `#lib` for code that needs a scrollbar.

When a viewer handles an arrow key, stop the event from reaching Reveal. Otherwise, moving around the figure can also change slides. Let Escape close dialogs and keep the keyboard focus ring visible.

See [Animotion](https://animotion.pages.dev/llms.txt) for slide behavior, [Svelte](https://svelte.dev/llms-small.txt) for components, and [SvelteKit](https://svelte.dev/docs/kit/llms.txt) for routing and server behavior.

## Checks

Follow the [review instructions](../AGENTS.md#review). Inspect the [screenshots](../README.md#check-and-export-the-rendered-deck) even if the overflow check passes. Labels can overlap, an SVG can cut off an axis, and a preview can be too small to read.

### Slides with several steps

The screenshot shows only the last step. Open the slide from a direct link. Step forward and backward. Check that each caption matches the drawing or code. If you plan to share a PDF, check the exported page too. Printing skips Animotion actions.

### Blurry slides

After adding a large inline SVG with HTML labels or changing `z-index`, check the slides before and after the one you edited. Reveal keeps nearby slides in the same 3D scene even when they are invisible. This can make the current slide look blurry in Chromium.

Remove unnecessary `z-index` values first. If the SVG causes the blur, hide it with `visibility: hidden` under `section:not(.present)`.

### Embedded sites

`just ci` checks whether a site's HTTP headers allow the browser to load it inside a slide. The browser can still show an error without telling the deck. Test both the embedded site and the link that opens it in a separate tab.
