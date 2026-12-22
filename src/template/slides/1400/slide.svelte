<script lang="ts">
  import { Mermaid } from "#lib";

  const path = `flowchart LR
		Browser --> API[Search API]
		API --> Cache[(Cache)]
		API --> DB[(Database)]
		DB --> Rank[Ranking]`;
</script>

<h2>Diagram</h2>

<div class="column">
  <p>Mermaid draws the diagram and places the boxes.</p>

  <figure>
    <Mermaid code={path} label="Open the search diagram" />
  </figure>
</div>
