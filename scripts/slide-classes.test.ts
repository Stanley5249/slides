/// <reference types="bun-types" />

// A class with no CSS behind it does nothing and says nothing: a typo, a
// Tailwind utility, or a shared class that was renamed. This finds the classes
// written in slides and looks for each one in the styles a slide can use.

import { expect, test } from "bun:test";
import { parse } from "svelte/compiler";

const classesIn = (css: string) =>
  [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\.([a-z_-][\w-]*)/gi)].map(([, name]) => name);

type Node = Record<string, unknown>;
type Found = { name: string; at: number };

const isNode = (value: unknown): value is Node => typeof value === "object" && value !== null;

/** Names in the value of a class attribute. A string that is only compared with is not a class. */
function names(node: unknown): Found[] {
  if (Array.isArray(node)) return node.flatMap(names);
  if (!isNode(node) || node.type === "BinaryExpression") return [];
  const text = node.type === "Text" ? node.data : node.type === "Literal" ? node.value : undefined;
  if (typeof text === "string") {
    return text.split(/\s+/).flatMap((name) => (name ? [{ name, at: Number(node.start) }] : []));
  }
  if (node.type === "ConditionalExpression") return names([node.consequent, node.alternate]);
  return Object.values(node).flatMap(names);
}

function used(node: unknown): Found[] {
  if (Array.isArray(node)) return node.flatMap(used);
  if (!isNode(node)) return [];
  if (node.type === "ClassDirective") return [{ name: String(node.name), at: Number(node.start) }];
  if (node.type === "Attribute" && node.name === "class") return names(node.value);
  // `defineProps({ class: "divider" })` sets the class of the slide itself.
  if (node.type === "Property" && isNode(node.key) && node.key.name === "class") {
    return names(node.value);
  }
  return Object.values(node).flatMap(used);
}

/** The classes in a slide that no style defines, as `line: name`. */
function unknownClasses(source: string, shared: Iterable<string>) {
  const ast = parse(source, { modern: true });
  const known = new Set([...shared, ...classesIn(ast.css?.content.styles ?? "")]);
  return used([ast.fragment, ast.module, ast.instance])
    .filter(({ name }) => !known.has(name))
    .map(({ name, at }) => `${source.slice(0, at).split("\n").length}: ${name}`);
}

test("finds classes without CSS", () => {
  const source = `<script module>
  export const props = defineProps({ class: "divider" });
</script>
<p class="column w-full">A</p>
<p class={kind === "wait" ? "own" : "typo"} class:gone={true}>B</p>
<style>.own { color: inherit; }</style>`;

  expect(unknownClasses(source, ["column", "divider"])).toEqual([
    "4: w-full",
    "5: typo",
    "5: gone",
  ]);
});

test("every class in a slide has CSS", async () => {
  const read = (path: string) => Bun.file(path).text();
  const styles = [
    ...new Bun.Glob("src/**/*.css").scanSync(),
    "node_modules/reveal.js/dist/reveal.css",
    "node_modules/@animotion/core/dist/styles/theme.css",
  ];
  const shared = (await Promise.all(styles.map(read))).flatMap(classesIn);

  const problems: string[] = [];
  for (const path of new Bun.Glob("src/{slides,template}/**/*.svelte").scanSync()) {
    for (const problem of unknownClasses(await read(path), shared))
      problems.push(`${path}:${problem}`);
  }
  expect(problems.sort()).toEqual([]);
});
