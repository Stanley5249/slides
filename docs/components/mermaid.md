# Mermaid

`Mermaid` renders Mermaid source as a diagram. A diagram that renders is zoomable through [Zoom](zoom.md). A diagram that does not render shows the Mermaid message in place, in a monospace panel with a copy button.

## Usage

```svelte
<script lang="ts">
  import { Mermaid } from "#lib";

  const diagram = `flowchart LR
		Idea --> Build
		Build --> Present`;
</script>

<Mermaid code={diagram} label="Presentation workflow" />
```

The source is an ordinary `const`: nothing in the deck edits a diagram at runtime.

## Properties

The `Props` type in the component carries the signature. `class` lands on the outer box, which is the zoom preview when the diagram renders and the error panel when it does not.

## Timelines

A `gantt` source draws a timeline. Its bars use the primary color. Mark the steps around the main one with `done`, such as `Clear cache :done, 02:00, 1h`, to draw them as outlines. Start a task's ID with `wait`, such as `Wait :wait1, 03:00, 1h`, to draw time when nothing runs as an empty dashed box.

## Size

The preview grows to fill the space under one sentence, up to 1.5 times its natural size. It shrinks when the diagram is wider than the slide. The screenshot script warns when labels get too small. Split the diagram, or draw it from top to bottom with `flowchart TB`.

## Notes

Diagrams are drawn by [Pele](https://pele.run), loaded only in the browser after the deck's fonts, because it measures labels to size nodes. Pele escapes label text, and its colors come from the deck's role tokens through CSS properties.

One render feeds both the preview and the enlarged copy.
