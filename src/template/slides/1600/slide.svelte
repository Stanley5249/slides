<script lang="ts">
  import { Mermaid } from "#lib";

  const path = `flowchart LR
		Browser --> Balancer[Load balancer]
		Balancer --> API[Search API]
		API --> Cache[(Cache)]
		API --> Queue[Query queue]
		Queue --> East[(Database east)]
		Queue --> West[(Database west)]
		East --> Rank[Ranking]
		West --> Rank
		Rank --> Page[Results page]`;
</script>

<h2>Wide diagram</h2>

<div class="column">
  <p>Select a diagram or a screenshot to zoom in and drag it around.</p>

  <figure>
    <Mermaid code={path} label="Open the wide diagram" />
  </figure>
</div>
