<script lang="ts">
  import { flip } from "svelte/animate";
  import { prefersReducedMotion } from "svelte/motion";
  import { Action } from "@animotion/core";
  import { restart } from "#lib/restart.ts";

  // Each step is the whole order it shows, so any step can be shown from any
  // other, in either direction.
  const steps = [
    ["Desk lamp", "Floor lamp", "Lamp shade", "Light bulb"],
    ["Light bulb", "Desk lamp", "Floor lamp", "Lamp shade"],
  ];

  let items = $state(steps[0]);

  // FLIP measures each item where it is drawn right now, so a step taken
  // mid-move turns the items in flight rather than snapping them to the end.
  const duration = $derived(prefersReducedMotion.current ? 0 : 600);

  function show(step: number) {
    items = steps[step];
  }
</script>

<h2>Reordering</h2>

<div class="column" {@attach restart(() => show(0))}>
  <p>Items slide to their new places, so people can follow each one.</p>

  <ol>
    {#each items as item (item)}
      <li animate:flip={{ duration }}>{item}</li>
    {/each}
  </ol>
</div>

<Action undo={() => show(0)} actions={[() => show(1)]} />
