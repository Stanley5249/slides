// The types live in a plain module for the same reason as those of BarChart.

export type Line = {
  label: string;
  /** Points in the order they are joined. */
  points: [x: number, y: number][];
  /** The line the slide is about, in the primary color. */
  main?: boolean;
  /** A reference, such as a target or a limit. */
  dashed?: boolean;
};

/** One plot. Several plots sit side by side on the same scales. */
export type LinePanel = { title?: string; lines: Line[] };

/** A place on an axis and the text under or beside it. */
export type Tick = [value: number, text: string];
