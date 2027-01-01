# BarChart

`BarChart` compares values as horizontal bars on one scale.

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

- `after` is the primary color, `before` is gray, `limit` is a dashed outline, and `estimate` has gray stripes.
- Give charts of the same quantity the same `max`, so people can compare the bars across slides.
- A bar longer than `max` stops at the end with a `//` mark. A negative value counts as zero.
- Put the value and its unit in `text`, because a screen reader cannot read the bars.
