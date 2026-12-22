<script lang="ts">
  import { Mermaid } from "#lib";

  const broken = `flowchart LR
		Browser --> --> API
		API -->[[[ Cache`;
</script>

<h2>Diagram error</h2>

<div class="column">
  <p>A diagram that cannot be drawn shows the reason in its place.</p>

  <Mermaid code={broken} />
</div>
