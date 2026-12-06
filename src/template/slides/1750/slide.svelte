<script lang="ts">
  import { BarChart, type BarEntry } from "#lib";

  // Solid is the result, the dashed outline the time the change removed, and
  // the first bar runs past the scale, so the chart cuts it.
  const rows: BarEntry[] = [
    { section: "Cold cache" },
    {
      label: "Before",
      segments: [{ value: 96, tone: "before" }],
      text: "96 s",
    },
    {
      label: "After",
      segments: [
        { value: 31, tone: "after" },
        { value: 65, tone: "limit" },
      ],
      text: "31 s",
      strong: true,
    },
    { section: "Warm cache" },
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

<h2>Compare measurements on one scale</h2>

<div class="cols narrow-first">
  <p>
    <code>BarChart</code> sets labels and values as text and draws only the
    bars. Give charts of one quantity the same <code>max</code>, and the chart
    cuts any bar that runs past it.
  </p>

  <BarChart
    {rows}
    max={60}
    valueColumn
    caption="Build time, lower is better."
  />
</div>
