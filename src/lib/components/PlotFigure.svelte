<script lang="ts">
  import { plot, type PlotOptions } from "@observablehq/plot";

  type Props = {
    /** Says what the plot shows, for people who cannot see it. */
    label: string;
    /** The series the slide is about, in the primary color. The others are gray. */
    main?: string;
    /** What Observable Plot draws. The deck sets the colors and the type. */
    options: Omit<PlotOptions, "color" | "style">;
  };

  const { label, main, options }: Props = $props();

  // The plot is as wide as the frame, so one unit is one pixel on the stage
  // and the labels keep the size of the type scale.
  const draw = (figure: HTMLElement) => {
    figure.replaceChildren(
      plot({
        width: 1152,
        height: 416,
        marginTop: 56,
        marginRight: 40,
        marginBottom: 76,
        marginLeft: 72,
        ...options,
        x: { labelAnchor: "center", labelArrow: "none", ...options.x },
        y: { labelArrow: "none", ...options.y },
        color: {
          type: "ordinal",
          domain: [main],
          range: ["var(--deck-primary)"],
          unknown: "var(--deck-mark)",
        },
      }),
    );
  };
</script>

<figure class="plot" role="img" aria-label={label} {@attach draw}></figure>

<style>
  .plot {
    width: 100%;
  }

  /* Plot writes its colors and sizes as attributes, so these rules win. */
  .plot > :global(svg) {
    --plot-background: var(--deck-canvas);
    display: block;
    overflow: visible;
    color: var(--deck-ink);
    font-size: var(--deck-text-label);
    font-family: inherit;
    font-variant-numeric: tabular-nums;
  }

  /* In panels, Plot sets the attributes on a group inside the labeled one. */
  .plot :global(:is([aria-label$="grid"], [aria-label$="grid"] > g)) {
    stroke: var(--deck-rule);
    stroke-opacity: 1;
    stroke-width: 1.5;
  }

  .plot :global([aria-label$="axis tick"]) {
    display: none;
  }

  .plot :global(:is([aria-label="rule"], [aria-label="rule"] > g)) {
    stroke: var(--deck-rule-strong);
    stroke-width: 1.5;
  }

  .plot :global([aria-label="line"] path) {
    stroke-width: 2.5;
  }

  .plot :global([aria-label="line"] path[stroke*="primary"]) {
    stroke-width: 4;
  }
</style>
