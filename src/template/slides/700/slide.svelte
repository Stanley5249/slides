<script lang="ts">
  import BookOpen from "lucide-svelte/icons/book-open";
  import { GitHubMark, HuggingFaceMark, Link } from "#lib";
</script>

<h2>Links</h2>

<div class="column">
  <p>An icon marks each link, and the label says where it goes.</p>
  <p>
    <Link
      href="https://github.com/Stanley5249/slides/blob/main/docs/design.md"
      icon={BookOpen}
    >
      Design guide
    </Link>
  </p>
  <p>
    <Link href="https://github.com/Stanley5249/slides" icon={GitHubMark}>
      Stanley5249/slides
    </Link>
  </p>
  <p>
    <Link href="https://huggingface.co/datasets" icon={HuggingFaceMark}>
      Hugging Face datasets
    </Link>
  </p>
</div>
