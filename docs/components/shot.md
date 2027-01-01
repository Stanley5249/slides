# Shot

`Shot` puts a picture on a slide and opens it in [Zoom](zoom.md). If the file is missing, a dashed box shows the alt text and the path in its place.

## Usage

```svelte
<script lang="ts">
  import { Shot } from "#lib";
</script>

<Shot src="/profiler.png" alt="The profiler with the hot path selected" />
```

Keep the files in `static/`. A picture keeps its natural size, up to the width of its column. Set `height` to change its size:

```svelte
<Shot src="/latency.png" alt="Latency over time" height="18rem" />
```

Write what the picture shows in `alt`. The missing picture's box is 16:9, or as tall as `height`, so the layout stays close to the final one.
