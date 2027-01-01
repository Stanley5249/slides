<script lang="ts">
  import { BarChart, type BarEntry } from "#lib";

  const rows: BarEntry[] = [
    {
      label: "No change",
      segments: [{ value: 1200, tone: "before" }],
      text: "1,200 ms",
    },
    {
      label: "Faster server",
      segments: [{ value: 780, tone: "before" }],
      text: "780 ms",
    },
    {
      label: "Database index",
      segments: [{ value: 620, tone: "before" }],
      text: "620 ms",
    },
    {
      label: "Cache",
      segments: [{ value: 210, tone: "after" }],
      text: "210 ms",
      strong: true,
    },
  ];
</script>

<h2>Bar chart</h2>

<div class="column">
  <p>Bars compare the time of a repeated search, and color marks the main one.</p>

  <BarChart {rows} max={1200} />
</div>
