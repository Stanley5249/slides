# Link

`Link` sets a link with an optional icon before its label. The label stays in ink and the icon carries the link color, so the link reads as text first. The icon is the only mark a link gets: no underline, also on hover, so give every link an icon. `Link` opens HTTP(S) addresses in another tab. The shared presentation layer also opens external HTTP(S) links in another tab, including plain anchors and linked images. Same-origin links and page anchors keep their normal behavior; an explicit `target` overrides the shared default.

## Usage

```svelte
<script lang="ts">
  import { GitHubMark, Link } from "#lib";
  import BookOpen from "lucide-svelte/icons/book-open";
</script>

<p class="source">
  <Link href="https://github.com/Stanley5249/slides" icon={GitHubMark}>
    Stanley5249/slides
  </Link>
</p>

<p class="source">
  <Link href="https://animotion.pages.dev/docs" icon={BookOpen}>Docs</Link>
</p>
```

## Writing

Put each link on its own line in a `source` paragraph, right under the content it supports, and keep it in the same block as that content so the slide grid does not push it to the bottom. Label it with the destination's name, such as a repository path or a post title. Do not introduce it with a colon or a label such as "Link:", because the icon already says it is a link.

## Properties

The `Props` type in the component carries the signature. `icon` takes any component with a `size` prop, which covers every Lucide icon and `GitHubMark`.

## Icons

Lucide has no brand icons, so `GitHubMark` and `HuggingFaceMark` draw those marks from simple-icons, which is public domain. Use a brand mark when the destination has one there, and a Lucide icon otherwise. Add another brand the same way: one component holding one path.

## Accessibility

The icon is hidden from screen readers, so the label alone names the link. Keyboard focus draws the deck's focus ring around the whole link.
