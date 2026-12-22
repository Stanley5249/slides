<script lang="ts">
  import { Tex } from "#lib";
</script>

<h2>Math</h2>

<div class="column">
  <p>
    The mean search time depends on <Tex tex="r" />, the share of repeated
    searches.
  </p>

  <Tex
    display
    tex={String.raw`t = r\,t_{\text{repeated}} + (1 - r)\,t_{\text{first}}`}
  />
</div>
