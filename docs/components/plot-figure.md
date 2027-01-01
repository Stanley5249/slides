# PlotFigure

`PlotFigure` draws a chart with [Observable Plot](https://observablehq.com/plot/) in the deck's type and colors. Use it for lines, points, distributions, and ranges. Use [BarChart](bar-chart.md) for a few values with names.

## Usage

```svelte
<script lang="ts">
  import { dot, lineY, ruleY } from "@observablehq/plot";
  import { PlotFigure } from "#lib";

  const data = [
    { name: "Before", users: 0, time: 12 },
    { name: "Before", users: 4, time: 18 },
    { name: "After", users: 0, time: 12 },
    { name: "After", users: 4, time: 13 },
  ];
  const at = { x: "users", y: "time" };
</script>

<PlotFigure
  label="Build time against users. It rises to 18 s before the change and to 13 s after it."
  main="After"
  options={{
    x: { label: "Users, thousands" },
    y: { label: "Build time, s", domain: [0, 20], grid: true },
    marks: [
      ruleY([0]),
      lineY(data, { ...at, stroke: "name" }),
      dot(data, { ...at, fill: "name" }),
    ],
  }}
/>
```

See the [line chart](../../src/template/slides/1150/slide.svelte) for names at the ends of lines, and the [distribution](../../src/template/slides/1160/slide.svelte) for a histogram.

## Properties

- Set `stroke` or `fill` to the column with the series names. The series in `main` gets the primary color, and the others are gray, so name each one on the plot.
- Plot does not make room for long labels. If one is cut off, raise `marginLeft` or `marginRight`.
- To compare conditions, give their column to `fx` or `fy`. The plots then share their scales.

## Accessibility

The plot is one image to a screen reader, so `label` has to state what it shows. If people need the exact values, use a table.
