// The chart's types live in a plain module rather than in the component, so
// slides that compute rows keep their type information under ESLint.

/**
 * How a bar segment reads. `before` is the value a change started from,
 * `after` the value it reached or the one the slide is about, `estimate` a
 * value that was derived rather than measured, and `limit` an outline: a
 * capacity, or the part a change took away.
 */
export type BarTone = "before" | "after" | "estimate" | "limit";

export type BarSegment = { value: number; tone: BarTone };

export type BarRow = {
  label: string;
  /** Drawn end to end along the track, in order. */
  segments: BarSegment[];
  /** The value as the room reads it, units included. */
  text: string;
  /** Bold label and value, for the rows the speaker points at. */
  strong?: boolean;
};

/** A rule across the chart that names the condition of the rows below it. */
export type BarSection = { section: string };

export type BarEntry = BarRow | BarSection;
