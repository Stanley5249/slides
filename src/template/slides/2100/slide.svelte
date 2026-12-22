<script lang="ts">
  import { Code } from "@animotion/core";
  import { codeTheme } from "#lib/theme.ts";

  const source = `async function search(query: string) {
  const saved = await cache.get(query);
  if (saved) return saved;

  const products = rank(await db.find(query));
  await cache.set(query, products);
  return products;
}`;
</script>

<h2>Code</h2>

<div class="column">
  <p>Show only the lines you plan to explain.</p>

  <Code
    lang="ts"
    theme={codeTheme}
    code={source}
    autoIndent={false}
    options={{ containerStyle: false }}
  />
</div>
