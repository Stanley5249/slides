# Link

Give each `Link` an icon. The label looks like ordinary text, even when the pointer is over it. The colored icon helps people recognize the link.

`Link` opens URLs that start with `http:` or `https:` in a new tab so the presenter can return to the same slide. The deck also opens external links in a new tab for plain anchors and linked images. For those links, an explicit `target` takes priority. Links within the site and page anchors keep their usual behavior.

## Usage

```svelte
<script lang="ts">
  import { GitHubMark, Link } from "#lib";
  import BookOpen from "lucide-svelte/icons/book-open";
</script>

<div class="column">
  <p>Animotion drives the steps.</p>
  <p>
    <Link href="https://animotion.pages.dev/docs" icon={BookOpen}>Animotion docs</Link>
  </p>
</div>

<p>
  <Link href="https://github.com/Stanley5249/slides" icon={GitHubMark}>
    Stanley5249/slides
  </Link>
</p>
```

## Writing

Put each link in its own paragraph. Keep it in the same `column` as the text or figure it supports. Otherwise, the slide grid may push the link to the bottom. Name the destination in the label.

## Properties

See `Props` in `Link.svelte` for the full list of properties. The `icon` component must accept a `size` prop.

## Icons

Use a brand icon when available. Otherwise, choose a Lucide icon. Lucide does not include brand logos, so the project provides `GitHubMark` and `HuggingFaceMark`. GitHub uses the link color. Hugging Face keeps its original colors because the face is hard to recognize in one color. Add each new logo as a separate component.

## Accessibility

The icon is hidden from screen readers, so the label alone names the link. Keyboard focus draws the deck's focus ring around the whole link.
