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

<BarChart {rows} max={20} valueColumn caption="Build time, lower is better." />
```

The template slide `src/template/slides/1750` shows sections and a cut bar.

## Properties

The `Props` type in the component and the types in `src/lib/bar-chart.ts` carry the signature. What they do not say:

- `max` is the value the full track stands for. Give charts of one quantity the same `max`, so equal lengths mean equal values across slides. A `max` that is not a positive number throws.
- Segments run end to end in their order. A bar whose segments add up to more than `max` stops at the track's end with a `//` mark. Negative values count as zero, and a zero segment draws nothing.
- `text` is what the room reads, so write the real value with its unit, even for a cut bar.
- Use `valueColumn` when an outline extends past the solid bar, so the value does not sit at the end of the outline and read as the outline's own value.
- Define the row types in TypeScript with `BarEntry` from `#lib`. Types exported from a `.svelte` file lose their information under type-aware ESLint when a slide computes its rows.

## Tones

| Tone       | Drawn as        | Use for                                       |
| ---------- | --------------- | --------------------------------------------- |
| `after`    | Solid primary   | The result, or the value the slide is about   |
| `before`   | Solid neutral   | The value a change started from               |
| `limit`    | Dashed outline  | A capacity, or the part a change took away    |
| `estimate` | Hatched neutral | A value that was derived rather than measured |

## Accessibility

The chart is a `figure`, and `caption` becomes its `figcaption`. Every label and value is text that a screen reader reads in row order. The bars and the cut mark carry no text of their own, so the `text` of each row must state its value.
