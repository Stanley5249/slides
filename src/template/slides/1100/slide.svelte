<script lang="ts">
  import { BarChart, type BarEntry } from "#lib";

  const rows: BarEntry[] = [
    { section: "First search" },
    {
      label: "Before",
      segments: [{ value: 1200, tone: "before" }],
      text: "1,200 ms",
    },
    {
      label: "Database index",
      segments: [
        { value: 620, tone: "after" },
        { value: 580, tone: "limit" },
      ],
      text: "620 ms",
      strong: true,
    },
    { section: "Repeated search" },
    {
      label: "Before",
      segments: [{ value: 1200, tone: "before" }],
      text: "1,200 ms",
    },
    {
      label: "Cache",
      segments: [
        { value: 210, tone: "after" },
        { value: 990, tone: "limit" },
      ],
      text: "210 ms",
      strong: true,
    },
    {
      label: "Saved ranking",
      segments: [{ value: 90, tone: "estimate" }],
      text: "90 ms",
    },
  ];
</script>

<h2>Grouped bar chart</h2>

<div class="column">
  <p>A dashed outline is the time saved, and stripes are an estimate.</p>

  <BarChart {rows} max={1200} valueColumn />
</div>
