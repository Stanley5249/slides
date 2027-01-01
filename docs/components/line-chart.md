# LineChart

`LineChart` draws how values change along a scale, such as time or load. The labels use the deck's type, and the lines use the same gray and primary color as [BarChart](bar-chart.md).

## Usage

```svelte
<script lang="ts">
  import { LineChart, type LinePanel } from "#lib";

  const panels: LinePanel[] = [
    {
      lines: [
        { label: "Before", points: [[0, 12], [4, 18]] },
        { label: "After", main: true, points: [[0, 12], [4, 13]] },
      ],
    },
  ];
</script>

<LineChart
  {panels}
  xTicks={[[0, "0"], [2, "2"], [4, "4"]]}
  yTicks={[[0, "0"], [10, "10"], [20, "20"]]}
  xLabel="Users, thousands"
  yLabel="Build time, s"
  label="Build time against users. It rises to 18 s before the change and to 13 s after it."
/>
```

To compare two conditions, pass two panels with a `title` each. They share both scales, and only the last one names the lines.

## Properties

The `Props` type in the component and the types in `src/lib/line-chart.ts` carry the signature. What they do not say:

- The ticks set the scale. The chart does not choose round numbers or extend an axis to fit a point.
- For groups such as "Under 1%" and "1 to 2%", number the points from 0 and put the names in `xTicks`.
- The name of a line sits at its end. If two lines end close together, set `legend`. The names then go to the top right corner of the last panel, so check that no line passes there. To make room, add a higher tick to `yTicks`.
- Every line except `main` is gray, so three or four lines are the most that people can tell apart.

## Accessibility

The chart is one image to a screen reader, so `label` has to state what the lines show. A dashed line stays different without color. If people need the exact values, use a table.
