# Zoom

`Zoom` shows content as a preview and opens a larger copy that people can pan and zoom.

## Usage

```svelte
<script lang="ts">
  import { Zoom } from "#lib";
</script>

<Zoom label="Site map">
  <img src="/site-map.png" alt="Site map" />
</Zoom>
```

Pass a `zoomed` snippet when the larger copy should differ from the preview:

```svelte
<Zoom label="Site map">
  <img src="/site-map-small.png" alt="Site map" />
  {#snippet zoomed()}<img src="/site-map-full.png" alt="Site map" />{/snippet}
</Zoom>
```

`class` applies to the preview, not to the viewer.

## Controls

- Click the preview to open the viewer.
- Scroll, pinch, or press `+` and `-` to zoom. Press `0` to reset.
- Drag or press the arrow keys to move.
- Press Escape, or click the close button or the background, to close the viewer.

## Inline SVG

If you draw an SVG with `{@html}`, pass a copy at its natural width as `zoomed`. Both copies are on the page at once, so give the second copy its own IDs and update the references to them.
