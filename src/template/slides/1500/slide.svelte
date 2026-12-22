<script lang="ts">
  import { Mermaid } from "#lib";

  const day = `gantt
		dateFormat HH:mm
		axisFormat %H:%M
		section Prices
		Import prices :done, 00:00, 2h
		Clear cache :done, 02:00, 1h
		section Search
		Build index :03:00, 4h
		Fill cache :done, 07:00, 2h`;
</script>

<h2>Timeline</h2>

<div class="column">
  <p>Mermaid also draws a timeline, and color marks the main step.</p>

  <figure>
    <Mermaid code={day} label="Open the timeline" />
  </figure>
</div>
