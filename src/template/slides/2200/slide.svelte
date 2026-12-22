<script lang="ts">
  import { CodeBlock } from "#lib";

  const source = `type Product = { id: string; name: string; price: number };

async function search(query: string): Promise<Product[]> {
  const key = query.trim().toLowerCase();
  const saved = await cache.get(key);
  if (saved) return saved;

  const found = await db.find(key);
  const products = rank(found);
  await cache.set(key, products, { expires: "1h" });
  return products;
}

function rank(products: Product[]): Product[] {
  return products
    .filter((product) => product.price > 0)
    .sort((a, b) => a.price - b.price)
    .slice(0, 20);
}`;
</script>

<h2>Long code</h2>

<div class="column">
  <p>A long listing scrolls, for when you walk through a whole file.</p>

  <CodeBlock lang="ts" code={source} />
</div>
