<script lang="ts">
  import { dot, lineY, ruleY, selectLast, text } from "@observablehq/plot";
  import { PlotFigure } from "#lib";

  const data = [
    { name: "No change", load: 100, time: 1200 },
    { name: "No change", load: 200, time: 1500 },
    { name: "No change", load: 300, time: 2300 },
    { name: "Cache", load: 100, time: 210 },
    { name: "Cache", load: 200, time: 240 },
    { name: "Cache", load: 300, time: 390 },
  ];
  const at = { x: "load", y: "time" };
</script>

<h2>Line chart</h2>

<div class="column">
  <p>Lines show how a value changes, and color marks the main one.</p>

  <PlotFigure
    label="Search time against load. Without a cache it rises from 1,200 to 2,300 ms. With a cache it stays under 400 ms."
    main="Cache"
    options={{
      marginRight: 128,
      x: {
        label: "Repeated searches per second",
        domain: [0, 300],
        ticks: 3,
      },
      y: {
        label: "Search time, ms",
        domain: [0, 3000],
        ticks: 3,
        grid: true,
      },
      marks: [
        ruleY([0]),
        lineY(data, { ...at, stroke: "name" }),
        dot(data, { ...at, fill: "name", r: 6 }),
        text(
          data,
          selectLast({
            ...at,
            z: "name",
            text: "name",
            textAnchor: "start",
            dx: 16,
          }),
        ),
      ],
    }}
  />
</div>
