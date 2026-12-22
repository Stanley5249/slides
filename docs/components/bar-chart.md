# BarChart

`BarChart` draws horizontal bars on a grid. Labels and values are text in the deck's type, and only the bar lengths come from the data, so a chart reads like the table it replaces.

## Usage

```svelte
<script lang="ts">
  import { BarChart, type BarEntry } from "#lib";

  const rows: BarEntry[] = [
    {
      label: "Before",
      segments: [{ value: 18, tone: "before" }],
      text: "18 s",
    },
    {
      label: "After",
      segments: [
        { value: 12, tone: "after" },
        { value: 6, tone: "limit" },
      ],
      text: "12 s",
      strong: true,
    },
  ];
</script>

<BarChart {rows} max={20} valueColumn />
```

Each value follows its bar. Set `valueColumn` when a row has a `limit` outline, because the value would otherwise sit at the end of the outline.

To split the rows into groups, add an entry such as `{ section: "Cold cache" }` above each group.

## Properties

The `Props` type in the component and the types in `src/lib/bar-chart.ts` carry the signature and what each tone means. What they do not say:

- Give charts of one quantity the same `max`, so equal lengths mean equal values across slides. A `max` that is not a positive number throws.
- A bar whose segments add up to more than `max` stops at the track's end with a `//` mark. Negative values count as zero, and a zero segment draws nothing.
- Tones are drawn as: `after` solid primary, `before` solid neutral, `limit` a dashed outline, and `estimate` hatched neutral.

## Accessibility

The chart is a `figure`. The optional `caption` becomes its `figcaption`. Every label and value is text that a screen reader reads in row order. The bars and the cut mark carry no text of their own, so the `text` of each row must state its value.
