# Link

`Link` is a link with an icon. Always set `icon`, because the label looks like ordinary text. External links open in a new tab, so the presenter can return to the same slide.

## Usage

```svelte
<script lang="ts">
  import { GitHubMark, Link } from "#lib";
</script>

<div class="column">
  <p>The template is on GitHub.</p>
  <p>
    <Link href="https://github.com/Stanley5249/slides" icon={GitHubMark}>
      Stanley5249/slides
    </Link>
  </p>
</div>
```

Put each link in its own paragraph, in the same `column` as the text or figure it supports. Name the destination in the label.

## Icons

Use a brand icon when there is one. Otherwise, import a Lucide icon, such as `lucide-svelte/icons/book-open`. Lucide has no brand logos, so the template has `GitHubMark` and `HuggingFaceMark`. Add each new logo as its own component with a `size` prop.
