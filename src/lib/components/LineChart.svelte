<script lang="ts">
  import type { Line, LinePanel, Tick } from "#lib/line-chart.ts";

  type Props = {
    /** Says what the chart shows, for people who cannot see it. */
    label: string;
    panels: LinePanel[];
    /** The first and last ticks are the ends of the axis. */
    xTicks: Tick[];
    yTicks: Tick[];
    xLabel: string;
    yLabel: string;
    /** Names the lines in the top right corner, for lines that end close together. */
    legend?: boolean;
  };

  const {
    label,
    panels,
    xTicks,
    yTicks,
    xLabel,
    yLabel,
    legend = false,
  }: Props = $props();

  // The drawing is as wide as the frame, so one unit is one pixel on the stage
  // and the labels keep the size of the type scale.
  const width = 1152;
  const height = 416;
  const top = 64;
  const base = 336;
  const gap = 64;
  const legendRow = 34;

  // SVG cannot measure text before it is drawn. A Latin letter at the label size
  // is about 12 units wide, and a CJK glyph is a full em.
  const textWidth = (text: string) =>
    Array.from(text).reduce(
      (sum, letter) => sum + (letter > "\u2e80" ? 22 : 12),
      0,
    );
  const longest = (texts: string[]) => Math.max(0, ...texts.map(textWidth));

  const names = $derived(
    longest(panels.flatMap((panel) => panel.lines.map((line) => line.label))),
  );
  const left = $derived(longest(yTicks.map(([, text]) => text)) + 16);
  // The last tick label is centered on the end of the axis, so half of it needs room.
  const right = $derived(
    legend ? longest(xTicks.slice(-1).map(([, text]) => text)) / 2 : names + 20,
  );
  const plot = $derived(
    (width - left - right - gap * (panels.length - 1)) / panels.length,
  );

  const ends = (ticks: Tick[]) => {
    const values = ticks.map(([value]) => value);
    if (
      values.length < 2 ||
      values.some((value, i) => i > 0 && value <= values[i - 1])
    ) {
      throw new RangeError(
        "LineChart needs at least two ticks in increasing order.",
      );
    }
    return { first: values[0], span: values[values.length - 1] - values[0] };
  };
  const xEnds = $derived(ends(xTicks));
  const yEnds = $derived(ends(yTicks));

  const start = (index: number) => left + index * (plot + gap);
  const px = (index: number, x: number) =>
    start(index) + ((x - xEnds.first) / xEnds.span) * plot;
  const py = (y: number) =>
    base - ((y - yEnds.first) / yEnds.span) * (base - top);
  const color = (line: Line) =>
    line.main ? "var(--deck-primary)" : "var(--deck-mark)";
</script>

{#snippet sample(line: Line, path: string)}
  <path
    d={path}
    fill="none"
    stroke={color(line)}
    stroke-width={line.main ? 4 : 2.5}
    stroke-dasharray={line.dashed ? "7 5" : undefined}
    stroke-linejoin="round"
  />
{/snippet}

<figure class="line-chart">
  <svg viewBox="0 0 {width} {height}" role="img" aria-label={label}>
    <text x="0" y="22">{yLabel}</text>
    {#each panels as panel, index (index)}
      {#each yTicks as [value, text], row (value)}
        <path
          d="M{start(index)} {py(value)}h{plot}"
          stroke={row === 0 ? "var(--deck-rule-strong)" : "var(--deck-rule)"}
          stroke-width="1.5"
        />
        {#if index === 0}
          <text x={left - 12} y={py(value) + 7} text-anchor="end">{text}</text>
        {/if}
      {/each}
      {#each xTicks as [value, text] (value)}
        <text x={px(index, value)} y={base + 30} text-anchor="middle"
          >{text}</text
        >
      {/each}
      {#if panel.title}
        <text
          class="strong"
          x={start(index) + plot / 2}
          y="50"
          text-anchor="middle">{panel.title}</text
        >
      {/if}
      {#if legend && index === panels.length - 1}
        <!-- Covers the grid behind the names, so no rule runs through them. -->
        <rect
          x={start(index) + plot - names - 76}
          y={top + 4}
          width={names + 76}
          height={panel.lines.length * legendRow + 4}
          fill="var(--deck-canvas)"
        />
      {/if}
      {#each panel.lines as line, row (line.label)}
        {@const [endX, endY] = line.points[line.points.length - 1]}
        {@const keyX = start(index) + plot - names - 64}
        {@const keyY = top + 24 + row * legendRow}
        <g>
          {@render sample(
            line,
            `M${line.points.map(([x, y]) => `${px(index, x)} ${py(y)}`).join("L")}`,
          )}
          {#each line.points as [x, y] (x)}
            <circle
              cx={px(index, x)}
              cy={py(y)}
              r={line.main ? 6 : 4.5}
              fill={color(line)}
            />
          {/each}
          {#if index === panels.length - 1}
            {#if legend}
              {@render sample(line, `M${keyX} ${keyY}h48`)}
            {/if}
            <text
              class:strong={line.main}
              x={legend ? keyX + 60 : px(index, endX) + 16}
              y={(legend ? keyY : py(endY)) + 7}>{line.label}</text
            >
          {/if}
        </g>
      {/each}
    {/each}
    <text x={(left + width - right) / 2} y="406" text-anchor="middle"
      >{xLabel}</text
    >
  </svg>
</figure>

<style>
  .line-chart {
    width: 100%;
  }

  svg {
    display: block;
    width: 100%;
  }

  text {
    font-size: var(--deck-text-label);
    font-variant-numeric: tabular-nums;
    fill: var(--deck-ink);
  }

  .strong {
    font-weight: 700;
  }
</style>
