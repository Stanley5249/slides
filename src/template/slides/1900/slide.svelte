<script lang="ts">
  import { asset } from "$app/paths";
  import { Shot } from "#lib";

  // The file is absent on purpose to show the missing state, and `asset` only
  // accepts files that exist under static/.
  // @ts-expect-error -- deliberately missing asset
  const missing = asset("not-written-yet.png");
</script>

<h2>Missing screenshot</h2>

<div class="column">
  <p>A box holds the place of a file that does not exist yet.</p>

  <Shot src={missing} alt="Results page" height="22rem" />
</div>
