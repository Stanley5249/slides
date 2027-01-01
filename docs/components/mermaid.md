# Mermaid

`Mermaid` draws a diagram from Mermaid source and opens it in [Zoom](zoom.md). If the source has an error, the slide shows the message instead.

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

## Timelines

A `gantt` source draws a timeline. Start from the [timeline example](../../src/template/slides/1500/slide.svelte), because the source has to set the date format. The bars use the primary color. Mark the steps around the main one with `done`, such as `Clear cache :done, 02:00, 1h`, to draw them as outlines. Start a task's ID with `wait`, such as `Wait :wait1, 03:00, 1h`, to draw time when nothing runs as an empty dashed box.

## Size

The preview grows to fill the slide below the title and one sentence, up to 1.5 times its natural size. It shrinks when the diagram is wider than the slide. The screenshot script warns when labels get too small. Split the diagram, or draw it from top to bottom with `flowchart TB`.
