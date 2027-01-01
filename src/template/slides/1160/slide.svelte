<script lang="ts">
  import { binX, rectY, ruleY, type RectYOptions } from "@observablehq/plot";
  import { PlotFigure } from "#lib";

  // 400 made-up searches around a middle time, with a long tail of slow ones.
  const searches = (name: string, middle: number) =>
    Array.from({ length: 400 }, (_, i) => ({
      name,
      time: middle * ((i + 0.5) / (399.5 - i)) ** 0.13,
    }));
  const data = [...searches("No change", 1200), ...searches("Database index", 620)];
</script>

<h2>Distribution</h2>

<div class="column">
  <p>Bars count the searches that took each time, so slow ones stay visible.</p>

  <PlotFigure
    label="Two histograms of search time. Without a change most searches take 900 to 1,600 ms, and a few take longer than 2,000 ms. With a database index most take 460 to 830 ms."
    main="Database index"
    options={{
      marginTop: 0,
      marginLeft: 168,
      x: { label: "Search time, ms", domain: [0, 3000], ticks: 3 },
      y: { axis: null },
      fy: { label: null, axis: "left", domain: ["No change", "Database index"] },
      marks: [
        rectY(
          data,
          binX<RectYOptions>(
            { y: "count" },
            { x: "time", fy: "name", fill: "name", interval: 50 },
          ),
        ),
        ruleY([0]),
      ],
    }}
  />
</div>
