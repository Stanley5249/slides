<script lang="ts">
  import { Slide } from "@animotion/core";
  import { slides } from "./slides.ts";
</script>

{#each slides as [path, slide] (path)}
  {@const Wrapper = slide.component ?? Slide}
  <Wrapper {...slide.props}>
    <slide.default />
  </Wrapper>
{/each}
