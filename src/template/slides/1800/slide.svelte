<script lang="ts">
  import { asset } from "$app/paths";
  import { Shot } from "#lib";
</script>

<h2>Screenshot</h2>

<div class="column">
  <p>A screenshot keeps its own colors and has no border.</p>

  <Shot
    src={asset("placeholder-window.svg")}
    alt="An empty application window standing in for a screenshot"
    height="26rem"
  />
</div>
