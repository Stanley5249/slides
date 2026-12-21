<script lang="ts">
  import { Notes, Slide } from "@animotion/core";
</script>

<Slide>
  <h2>Start a deck from here</h2>

  <div class="column">
    <ul>
      <li><code>docs/design.md</code> helps you plan what to show.</li>
      <li><code>docs/authoring.md</code> explains how to build slides.</li>
      <li><code>docs/components/</code> shows how to use shared components.</li>
      <li><code>just ci</code> checks the deck before a talk.</li>
    </ul>

    <p>Press the down arrow for a backup slide.</p>
  </div>
</Slide>

<Slide>
  <h2>Keep backup slides below the closing slide</h2>

  <p>
    A vertical stack holds answers to likely questions. The main path skips it,
    and the down arrow reaches it when someone asks.
  </p>

  <Notes>
    Backup slides are part of the deck but not the talk. Stack them under the
    last slide so the right arrow never lands on one by accident.
  </Notes>
</Slide>
