<script lang="ts">
  import type { BarEntry, BarSegment } from "#lib/bar-chart.ts";

  type Props = {
    rows: BarEntry[];
    /** The value the full track stands for, so charts of one quantity share a scale. */
    max: number;
    caption?: string;
    /** Values in their own right-aligned column, for a chart whose outlines
     * would otherwise put a value at the end of the wrong length. */
    valueColumn?: boolean;
  };

  let { rows, max, caption, valueColumn = false }: Props = $props();

  // Each bar is cut at `max`. A segment past the cut is dropped, and a
  // segment at nothing draws nothing, so the floor below marks only real values.
  const bars = $derived.by(() => {
    if (!(Number.isFinite(max) && max > 0)) {
      throw new RangeError(`BarChart needs a positive max, got ${max}.`);
    }
    return rows.map((row) => {
      if ("section" in row) return row;
      let room = max;
      const segments: BarSegment[] = [];
      for (const segment of row.segments) {
        const value = Math.min(Math.max(segment.value, 0), room);
        room -= value;
        if (value > 0) segments.push({ value, tone: segment.tone });
      }
      const total = row.segments.reduce(
        (sum, segment) => sum + Math.max(segment.value, 0),
        0,
      );
      return { ...row, segments, cut: total > max };
    });
  });

  // The track keeps room for the value when the value sits at the bar's end.
  // A break mark needs its own room past the longest bar.
  const reserve = $derived(
    valueColumn
      ? bars.some((bar) => "cut" in bar && bar.cut)
        ? "1em"
        : "0em"
      : "7.5em",
  );
</script>

<!-- Horizontal bars set as a grid: the labels and values are text in the
     deck's type, and only the bar lengths come from the data. -->
<figure class="bar-chart">
  <div class="bar-rows" class:value-column={valueColumn}>
    {#each bars as bar, index (index)}
      {#if "section" in bar}
        <span class="bar-section">{bar.section}</span>
      {:else}
        <span class="bar-label" class:bar-strong={bar.strong}>{bar.label}</span>
        <span class="bar-track">
          {#each bar.segments as segment, index (index)}
            <span
              class="bar-segment {segment.tone}"
              style:width="calc((100% - {reserve}) * {segment.value / max})"
            ></span>
          {/each}
          <!-- The value text carries the real number, so the mark stays out
               of the accessibility tree. -->
          {#if bar.cut}
            <span class="bar-break" aria-hidden="true">//</span>
          {/if}
          {#if !valueColumn}
            <span class="bar-value" class:bar-strong={bar.strong}
              >{bar.text}</span
            >
          {/if}
        </span>
        {#if valueColumn}
          <span class="bar-value" class:bar-strong={bar.strong}>{bar.text}</span
          >
        {/if}
      {/if}
    {/each}
  </div>
  {#if caption}
    <figcaption>{caption}</figcaption>
  {/if}
</figure>

<style>
  .bar-chart {
    width: 100%;
    margin: 0;
  }

  .bar-rows {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    gap: var(--deck-gap-snug) var(--deck-gap-tight);
    align-items: center;
  }

  .value-column {
    grid-template-columns: max-content minmax(0, 1fr) max-content;
  }

  .value-column .bar-value {
    padding-left: 0;
    text-align: right;
  }

  .bar-label {
    text-align: right;
  }

  /* The rule sits above its name, so the name reads as the start of a group. */
  .bar-section {
    grid-column: 1 / -1;
    padding-top: var(--deck-gap-snug);
    font-size: var(--deck-text-label);
    color: var(--deck-ink-quiet);
    border-top: 1px solid var(--deck-rule);
  }

  .bar-track {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  /* The floor keeps a value near zero, such as 0.8 on a scale of 400,
     visible as a mark the room can find. */
  .bar-segment {
    flex: none;
    min-width: 2px;
    height: 1.1em;
  }

  .bar-break {
    padding-left: 0.15em;
    font-weight: 600;
    letter-spacing: -0.1em;
  }

  .bar-value {
    padding-left: var(--deck-gap-snug);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .bar-strong {
    font-weight: 600;
  }

  .before {
    background: var(--deck-mark);
  }

  .after {
    background: var(--deck-primary);
  }

  /* Hatching marks a value that is not a plain measurement, so the
     difference survives a grayscale projector. */
  .estimate {
    background: repeating-linear-gradient(
      135deg,
      var(--deck-mark) 0 4px,
      transparent 4px 9px
    );
    box-shadow: inset 0 0 0 1.5px var(--deck-mark);
  }

  .limit {
    border: 2px dashed var(--deck-rule-strong);
  }
</style>
