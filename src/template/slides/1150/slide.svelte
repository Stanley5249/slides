<script lang="ts">
  import { LineChart, type LinePanel } from "#lib";

  const panels: LinePanel[] = [
    {
      lines: [
        {
          label: "No change",
          points: [
            [100, 1200],
            [200, 1500],
            [300, 2300],
          ],
        },
        {
          label: "Cache",
          main: true,
          points: [
            [100, 210],
            [200, 240],
            [300, 390],
          ],
        },
      ],
    },
  ];
</script>

<h2>Line chart</h2>

<div class="column">
  <p>Lines show how a value changes, and color marks the main one.</p>

  <LineChart
    {panels}
    xTicks={[
      [0, "0"],
      [100, "100"],
      [200, "200"],
      [300, "300"],
    ]}
    yTicks={[
      [0, "0"],
      [1000, "1,000"],
      [2000, "2,000"],
      [3000, "3,000"],
    ]}
    xLabel="Repeated searches per second"
    yLabel="Search time, ms"
    label="Search time against load. Without a cache it rises from 1,200 to 2,300 ms. With a cache it stays under 400 ms."
  />
</div>
