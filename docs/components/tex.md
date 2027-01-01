# Tex

`Tex` shows a TeX formula with KaTeX.

## Usage

```svelte
<script lang="ts">
  import { Tex } from "#lib";
</script>

<Tex display tex={String.raw`e^{i\pi} + 1 = 0`} />

<p>The ratio <Tex tex="W / H" /> sets the aspect.</p>
```

Use `String.raw`, because a plain string drops single backslashes. Without `display`, the formula stays in the line of text.

A formula with an error shows its source in red, so look at the slide after you change one.
